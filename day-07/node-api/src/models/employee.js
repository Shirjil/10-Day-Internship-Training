import { HttpError } from '../utils/httpError.js';

// The shape and rules of an employee
export function toEmployee(input = {}) {
  const text = (value) => (typeof value === 'string' ? value.trim() : '');
  const employee = { name: text(input.name), department: text(input.department),
    email: text(input.email), salary: Number(input.salary) };
  const errors = [];
  if (!employee.name) errors.push('Name is required');
  if (!employee.department) errors.push('Department is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) errors.push('A valid email is required');
  if (!Number.isFinite(employee.salary) || employee.salary <= 0) errors.push('Salary must be a positive number');
  if (errors.length) throw new HttpError(400, errors.join('. '));
  return employee;
}
