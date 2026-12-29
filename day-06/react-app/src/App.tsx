import { useState } from 'react';
import { query, summarise } from '../../typescript/employee/logic.ts';
import type { Employee, Query, SortKey } from '../../typescript/employee/types.ts';
import { EmployeeForm } from './components/EmployeeForm.tsx';
import { EmployeeTable } from './components/EmployeeTable.tsx';
import { Summary } from './components/Summary.tsx';
import { useEmployees } from './hooks/useEmployees.ts';

export default function App() {
  const { employees, loading, error, save, remove } = useEmployees();
  const [filters, setFilters] = useState<Query>({ search: '', department: '', sort: 'id' });
  const [editing, setEditing] = useState<Employee>();
  const [formVersion, setFormVersion] = useState(0);
  const [detailsId, setDetailsId] = useState<number>();
  const details = employees.find((e) => e.id === detailsId); // derived, so never out of date

  const openForm = (employee?: Employee) => {
    setEditing(employee);
    setFormVersion((v) => v + 1); // a new key gives a fresh form
  };

  async function confirmDelete(employee: Employee) {
    if (!window.confirm(`Delete ${employee.name}?`)) return;
    if ((await remove(employee.id)) && editing?.id === employee.id) openForm();
  }

  const departments = summarise(employees).departments;
  // If the selected department disappears, fall back to all
  const active = departments.includes(filters.department) ? filters : { ...filters, department: '' };

  return (
    <main>
      <h1>Employee Dashboard</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? <p>Loading…</p> : (
        <>
          <Summary employees={employees} />
          <EmployeeForm key={formVersion} editing={editing} onCancel={() => openForm()}
            onSave={(input) => save(input, editing?.id)} />
          <input aria-label="Search" placeholder="Search name or email" value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <select aria-label="Department filter" value={active.department}
            onChange={(e) => setFilters({ ...filters, department: e.target.value })}>
            <option value="">All departments</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select aria-label="Sort by" value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value as SortKey })}>
            {['id', 'name', 'department', 'salary'].map((k) => <option key={k} value={k}>Sort by {k}</option>)}
          </select>
          <EmployeeTable rows={query(employees, active)} onDetails={(e) => setDetailsId(e.id)}
            onEdit={openForm} onDelete={confirmDelete} />
          {details && <p id="details">#{details.id} {details.name} | {details.email} | {details.department} | salary {details.salary}</p>}
        </>
      )}
    </main>
  );
}
