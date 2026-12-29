import { useState, type FormEvent } from 'react';
import { validate } from '../../../typescript/employee/logic.ts';
import type { Employee, EmployeeInput } from '../../../typescript/employee/types.ts';

interface Props {
  editing?: Employee;
  onSave: (input: EmployeeInput) => Promise<boolean>;
  onCancel: () => void;
}
const FIELDS = ['name', 'email', 'department', 'salary'] as const;

export function EmployeeForm({ editing, onSave, onCancel }: Props) {
  const [values, setValues] = useState<Record<(typeof FIELDS)[number], string>>({
    name: editing?.name ?? '', email: editing?.email ?? '',
    department: editing?.department ?? '', salary: editing ? String(editing.salary) : '',
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const result = validate(values);
    setErrors(result.errors);
    if (result.errors.length) return;
    setSaving(true); // stops a double click adding twice
    const saved = await onSave(result.clean);
    setSaving(false);
    if (saved) onCancel();
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>{editing ? `Edit employee #${editing.id}` : 'Add employee'}</h2>
      {FIELDS.map((field) => (
        <input key={field} name={field} placeholder={field} aria-label={field} value={values[field]}
          type={field === 'salary' ? 'number' : 'text'}
          onChange={(e) => setValues({ ...values, [field]: e.target.value })} />
      ))}
      <button disabled={saving}>Save</button>
      <button type="button" onClick={onCancel}>Clear</button>
      {errors.length > 0 && <p className="error" role="alert">{errors.join('. ')}</p>}
    </form>
  );
}
