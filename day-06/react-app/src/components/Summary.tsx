import { summarise } from '../../../typescript/employee/logic.ts';
import type { Employee } from '../../../typescript/employee/types.ts';

export function Summary({ employees }: { employees: Employee[] }) {
  const { total, averageSalary, departments } = summarise(employees);
  const cards = [['Total employees', total], ['Average salary', averageSalary.toFixed(2)],
    ['Departments', departments.join(', ') || 'None']];
  return (
    <div className="cards">
      {cards.map(([label, value]) => <div className="card" key={label}>{label}<h2>{value}</h2></div>)}
    </div>
  );
}
