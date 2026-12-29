// Business logic and JSON storage
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { toEmployee } from '../models/employee.js';
import { HttpError } from '../utils/httpError.js';

export function createService(file) {
  let employees = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
  const save = (next) => {
    writeFileSync(`${file}.tmp`, JSON.stringify(next, null, 2));
    renameSync(`${file}.tmp`, file);
    employees = next;
  };
  const get = (id) => {
    const found = employees.find((e) => e.id === Number(id));
    if (!found) throw new HttpError(404, 'Employee not found');
    return found;
  };
  return {
    get,
    list: () => employees,
    add(input) {
      const employee = { id: Math.max(0, ...employees.map((e) => e.id)) + 1, ...toEmployee(input) };
      save([...employees, employee]);
      return employee;
    },
    update(id, input) {
      const employee = { id: get(id).id, ...toEmployee(input) };
      save(employees.map((e) => (e.id === employee.id ? employee : e)));
      return employee;
    },
    remove(id) {
      const { id: found } = get(id);
      save(employees.filter((e) => e.id !== found));
    },
  };
}
