'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Employee } from '@/lib/types';

type SortKey = 'id' | 'name' | 'department' | 'salary';

export default function EmployeeList({ employees }: { employees: Employee[] }) {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [sort, setSort] = useState<SortKey>('id');
  const departments = [...new Set(employees.map((e) => e.department))].sort();
  const rows = employees
    .filter((e) => `${e.name} ${e.email}`.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((e) => !department || e.department === department)
    .sort((a, b) => sort === 'id' || sort === 'salary' ? a[sort] - b[sort] : a[sort].localeCompare(b[sort]));
  return (
    <>
      <input aria-label="Search" placeholder="Search name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select aria-label="Department filter" value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option value="">All departments</option>
        {departments.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
        {['id', 'name', 'department', 'salary'].map((k) => <option key={k} value={k}>Sort by {k}</option>)}
      </select>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th></tr></thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id}><td>{e.id}</td><td><Link href={`/employees/${e.id}`}>{e.name}</Link></td><td>{e.department}</td><td>{e.salary}</td></tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p>No employees found.</p>}
    </>
  );
}
