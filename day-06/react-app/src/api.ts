import type { Employee, EmployeeInput } from '../../typescript/employee/types.ts';

async function request<T>(path: string, method = 'GET', body?: EmployeeInput): Promise<T> {
  const response = await fetch(`/api/employees${path}`, {
    method, body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error ?? `Request failed (${response.status}). Is the API running?`);
  }
  return (response.status === 204 ? undefined : await response.json()) as T;
}

export const api = {
  list: () => request<Employee[]>(''),
  add: (input: EmployeeInput) => request<Employee>('', 'POST', input),
  update: (id: number, input: EmployeeInput) => request<Employee>(`/${id}`, 'PUT', input),
  remove: (id: number) => request<void>(`/${id}`, 'DELETE'),
};
