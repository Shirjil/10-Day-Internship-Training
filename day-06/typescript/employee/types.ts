export interface Employee { id: number; name: string; department: string; email: string; salary: number }
export type EmployeeInput = Omit<Employee, 'id'>;
export type SortKey = 'id' | 'name' | 'department' | 'salary';
export interface Query { search: string; department: string; sort: SortKey }
