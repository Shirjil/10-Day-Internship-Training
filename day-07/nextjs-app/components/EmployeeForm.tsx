'use client';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import type { Employee } from '@/lib/types';

export default function EmployeeForm({ employee }: { employee?: Employee }) {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch(`/api/employees${employee ? `/${employee.id}` : ''}`, {
        method: employee ? 'PUT' : 'POST',
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      if (employee) setMessage('Saved.');
      else router.push('/employees');
      router.refresh(); // reload server component data
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Save failed');
    }
    setSaving(false);
  }

  return (
    <form onSubmit={submit}>
      {(['name', 'email', 'department', 'salary'] as const).map((field) => (
        <input key={field} name={field} aria-label={field} placeholder={field} defaultValue={employee?.[field]}
          type={field === 'salary' ? 'number' : field === 'email' ? 'email' : 'text'} step="any" required />
      ))}
      <button disabled={saving}>Save</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
