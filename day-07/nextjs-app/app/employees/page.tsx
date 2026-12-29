import EmployeeList from '@/components/EmployeeList';
import { getEmployees } from '@/lib/api';

export const dynamic = 'force-dynamic'; // fetch fresh data on every request

export default async function EmployeesPage() { // server component
  const employees = await getEmployees();
  const average = employees.length ? employees.reduce((s, e) => s + e.salary, 0) / employees.length : 0;
  return (
    <>
      <h1>Employees</h1>
      <p>Total: {employees.length} | Average salary: {average.toFixed(2)} | Departments: {new Set(employees.map((e) => e.department)).size}</p>
      <EmployeeList employees={employees} />
    </>
  );
}
