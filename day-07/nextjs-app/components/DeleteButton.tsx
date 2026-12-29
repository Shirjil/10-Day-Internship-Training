'use client';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id, name }: { id: number; name: string }) {
  const router = useRouter();
  async function remove() {
    if (!window.confirm(`Delete ${name}?`)) return;
    const response = await fetch(`/api/employees/${id}`, { method: 'DELETE' });
    if (!response.ok) return window.alert('Delete failed');
    router.push('/employees');
    router.refresh();
  }
  return <button onClick={remove}>Delete</button>;
}
