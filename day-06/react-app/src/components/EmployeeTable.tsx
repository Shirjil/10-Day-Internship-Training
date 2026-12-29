import type { Employee } from '../../../typescript/employee/types.ts';

interface Props {
  rows: Employee[];
  onDetails: (e: Employee) => void;
  onEdit: (e: Employee) => void;
  onDelete: (e: Employee) => void;
}

export function EmployeeTable({ rows, onDetails, onEdit, onDelete }: Props) {
  if (!rows.length) return <p>No employees found.</p>;
  return (
    <div className="scroll">
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Actions</th></tr></thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td><td>{e.name}</td><td>{e.department}</td><td>{e.salary}</td>
              <td>
                <button onClick={() => onDetails(e)}>Details</button>
                <button onClick={() => onEdit(e)}>Edit</button>
                <button onClick={() => onDelete(e)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
