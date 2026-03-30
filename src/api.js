const BASE = 'https://employee-backend-o21p.onrender.com/employees';export const getEmployees   = ()        => fetch(BASE).then(r => r.json());
export const createEmployee = (emp)     => fetch(BASE, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(emp) }).then(r => r.json());
export const updateEmployee = (id, emp) => fetch(`${BASE}/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(emp) }).then(r => r.json());
export const deleteEmployee = (id)      => fetch(`${BASE}/${id}`, { method:'DELETE' });