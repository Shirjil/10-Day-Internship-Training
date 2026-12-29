import { notFound } from 'next/navigation';
import DeleteButton from '@/components/DeleteButton';
import EmployeeForm from '@/components/EmployeeForm';
import { getEmployees } from '@/lib/api';

export default async function EmployeePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employee = (await getEmployees()).find((e) => String(e.id) === id);
  if (!employee) notFound();
  return (
    <>
      <h1>{employee.name}</h1>
      <p>#{employee.id} | {employee.email} | {employee.department} | salary {employee.salary}</p>
      <h2>Edit</h2>
      <EmployeeForm employee={employee} />
      <DeleteButton id={employee.id} name={employee.name} />
    </>
  );
}
