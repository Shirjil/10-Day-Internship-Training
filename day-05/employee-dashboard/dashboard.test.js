import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { query, validate } from './public/logic.js';
import { createApp } from './server.js';

const person = { name: ' Kiran ', department: 'QA', email: 'k@example.com', salary: '45000' };

test('validate and query', () => {
  assert.deepEqual(validate(person).errors, []);
  assert.equal(validate(person).clean.name, 'Kiran');
  assert.equal(validate({}).errors.length, 4);
  const list = [{ id: 1, name: 'b', email: '', department: 'IT', salary: 2 },
    { id: 2, name: 'a', email: '', department: 'HR', salary: 1 }];
  assert.deepEqual(query(list, { sort: 'name' }).map((e) => e.id), [2, 1]);
  assert.deepEqual(query(list, { department: 'IT', search: 'B' }).map((e) => e.id), [1]);
  assert.equal(list[0].id, 1); // original order unchanged
});

test('REST API create, read, update, delete and errors', async (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'emp-'));
  const server = createApp(join(folder, 'e.json')).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => { server.close(); rmSync(folder, { recursive: true }); });
  const call = (path, method, body) => fetch(
    `http://127.0.0.1:${server.address().port}${path}`,
    { method, body: typeof body === 'string' ? body : body && JSON.stringify(body) });

  assert.equal((await call('/api/employees', 'POST', person)).status, 201);
  assert.equal((await (await call('/api/employees/1')).json()).name, 'Kiran');
  assert.equal((await call('/api/employees/1', 'PUT', { ...person, salary: 1 })).status, 200);
  for (const bad of [{}, 'not json', 'null']) {
    assert.equal((await call('/api/employees', 'POST', bad)).status, 400);
  }
  assert.equal((await call('/api/employees/9', 'DELETE')).status, 404);
  assert.equal((await call('/api/employees', 'DELETE')).status, 405);
  assert.equal((await call('/server.js')).status, 404);
  assert.equal((await call('/api/employees/1', 'DELETE')).status, 204);
  assert.deepEqual(await (await call('/api/employees')).json(), []);
});
