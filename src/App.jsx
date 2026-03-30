import { useEffect, useState } from 'react'
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './api'
const empty = { name:'', email:'', department:'' }
export default function App() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const load = () => getEmployees().then(setEmployees)
  useEffect(() => { load() }, [])
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    editId ? await updateEmployee(editId, form) : await createEmployee(form)
    setForm(empty); setEditId(null); await load(); setLoading(false)
  }
  const handleEdit = (emp) => { setEditId(emp.id); setForm({ name:emp.name, email:emp.email, department:emp.department }) }
  const handleDelete = async (id) => { if(confirm('Delete?')) { await deleteEmployee(id); await load() } }
  return (
    <div className="container py-4">
      <h2 className="mb-4">🧑‍💼 Employee Manager</h2>
      <div className="card mb-4"><div className="card-body">
        <h5>{editId ? 'Edit' : 'Add'} Employee</h5>
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-4"><input className="form-control" placeholder="Name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
          <div className="col-md-4"><input className="form-control" placeholder="Email" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
          <div className="col-md-4"><input className="form-control" placeholder="Department" required value={form.department} onChange={e=>setForm({...form,department:e.target.value})} /></div>
          <div className="col-12">
            <button className="btn btn-primary me-2" type="submit" disabled={loading}>{loading ? 'Saving...' : editId ? 'Update' : 'Add'}</button>
            {editId && <button className="btn btn-secondary" type="button" onClick={()=>{setForm(empty);setEditId(null)}}>Cancel</button>}
          </div>
        </form>
      </div></div>
      <table className="table table-bordered table-hover">
        <thead className="table-dark"><tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Actions</th></tr></thead>
        <tbody>
          {employees.length===0
            ? <tr><td colSpan="5" className="text-center text-muted">No employees yet</td></tr>
            : employees.map(emp=>(
              <tr key={emp.id}>
                <td>{emp.id}</td><td>{emp.name}</td><td>{emp.email}</td><td>{emp.department}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={()=>handleEdit(emp)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}