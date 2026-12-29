// Pure functions used by both the browser and the server
export function validate({ name, department, salary, email } = {}) {
  const clean = {
    name: typeof name === 'string' ? name.trim() : '',
    department: typeof department === 'string' ? department.trim() : '',
    email: typeof email === 'string' ? email.trim() : '',
    salary: Number(salary),
  };
  const errors = [];
  if (!clean.name) errors.push('Name is required');
  if (!clean.department) errors.push('Department is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) errors.push('A valid email is required');
  if (!Number.isFinite(clean.salary) || clean.salary <= 0) errors.push('Salary must be a positive number');
  return { clean, errors };
}

export function query(list, { search = '', department = '', sort = 'id' } = {}) {
  const term = search.trim().toLowerCase();
  return list
    .filter((e) => !term || `${e.name} ${e.email}`.toLowerCase().includes(term))
    .filter((e) => !department || e.department === department)
    .sort((a, b) => (typeof a[sort] === 'string' ? a[sort].localeCompare(b[sort]) : a[sort] - b[sort]));
}
