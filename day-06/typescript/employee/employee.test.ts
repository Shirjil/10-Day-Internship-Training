import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { query, summarise, validate } from './logic.ts';
import { createApp } from './server.ts';

const person = { name: ' Kiran ', department: 'QA', email: 'k@example.com', salary: 100 };

test('logic', () => {
  assert.equal(validate(person).clean.name, 'Kiran');
  assert.equal(validate(null).errors.length, 4);
  const list = [{ ...person, id: 1, name: 'b' }, { ...person, id: 2, name: 'a', salary: 300 }];
  assert.deepEqual(query(list, { search: '', department: '', sort: 'name' }).map((e) => e.id), [2, 1]);
  assert.deepEqual(summarise(list), { total: 2, averageSalary: 200, departments: ['QA'] });
  assert.equal(summarise([]).averageSalary, 0);
});

test('API', async (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'emp-'));
  const server = createApp(join(folder, 'e.json')).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => { server.close(); rmSync(folder, { recursive: true }); });
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/employees`;
  const status = async (path: string, method: string, body?: unknown) =>
    (await fetch(base + path, { method, body: body === undefined ? undefined : JSON.stringify(body) })).status;

  assert.equal(await status('', 'POST', person), 201);
  assert.equal(await status('/1', 'GET'), 200);
  assert.equal(await status('/1', 'PUT', { ...person, name: 'K' }), 200);
  assert.equal(await status('', 'POST', {}), 400);
  assert.equal(await status('/9', 'DELETE'), 404);
  assert.equal(await status('/1', 'DELETE'), 204);
  assert.deepEqual(await (await fetch(base)).json(), []);
});
