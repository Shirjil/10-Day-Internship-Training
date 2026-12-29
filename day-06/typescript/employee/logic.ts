import type { Employee, EmployeeInput, Query } from './types.ts';

export function validate(input: unknown): { clean: EmployeeInput; errors: string[] } {
  const source = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: string): string => {
    const value = source[key];
    return typeof value === 'string' ? value.trim() : '';
  };
  const clean = { name: text('name'), department: text('department'), email: text('email'),
    salary: Number(source.salary) };
  const errors: string[] = [];
  if (!clean.name) errors.push('Name is required');
  if (!clean.department) errors.push('Department is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) errors.push('A valid email is required');
  if (!Number.isFinite(clean.salary) || clean.salary <= 0) errors.push('Salary must be a positive number');
  return { clean, errors };
}

export function query(list: Employee[], { search, department, sort }: Query): Employee[] {
  const term = search.trim().toLowerCase();
  return list
    .filter((e) => !term || `${e.name} ${e.email}`.toLowerCase().includes(term))
    .filter((e) => !department || e.department === department)
    .sort((a, b) => sort === 'id' || sort === 'salary'
      ? a[sort] - b[sort] : a[sort].localeCompare(b[sort]));
}

export function summarise(list: Employee[]) {
  const total = list.length;
  return {
    total,
    averageSalary: total ? list.reduce((sum, e) => sum + e.salary, 0) / total : 0,
    departments: [...new Set(list.map((e) => e.department))].sort(),
  };
}
