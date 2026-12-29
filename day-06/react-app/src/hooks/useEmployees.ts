import { useCallback, useEffect, useState } from 'react';
import type { Employee, EmployeeInput } from '../../../typescript/employee/types.ts';
import { api } from '../api.ts';

// Custom hook: all employee data and server actions in one place
export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const run = useCallback(async (action: () => Promise<unknown>): Promise<boolean> => {
    try {
      setError('');
      await action();
      setEmployees(await api.list());
      return true;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unknown error');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void run(async () => {}); }, [run]); // load once

  return {
    employees, loading, error,
    save: (input: EmployeeInput, id?: number) =>
      run(() => (id === undefined ? api.add(input) : api.update(id, input))),
    remove: (id: number) => run(() => api.remove(id)),
  };
}
