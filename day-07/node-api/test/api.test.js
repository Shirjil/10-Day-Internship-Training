import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createApp } from '../src/app.js';

test('CRUD, validation, auth and errors', async (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'api-'));
  const server = createApp({ dataFile: join(folder, 'e.json'), apiKey: 'k' }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => { server.close(); rmSync(folder, { recursive: true }); });
  const call = (path, method = 'GET', body, key = 'k') =>
    fetch(`http://127.0.0.1:${server.address().port}/api/employees${path}`, {
      method, body, headers: { 'content-type': 'application/json', 'x-api-key': key } });
  const person = JSON.stringify({ name: 'K', department: 'QA', email: 'k@e.com', salary: 5 });

  assert.equal((await call('', 'POST', person, 'wrong')).status, 401);
  assert.equal((await call('', 'POST', person)).status, 201);
  assert.equal((await call('/1')).status, 200);
  assert.equal((await call('/1', 'PUT', person)).status, 200);
  assert.equal((await call('', 'POST', '{}')).status, 400);
  assert.equal((await call('', 'POST', 'bad json')).status, 400);
  assert.equal((await call('/9')).status, 404);
  assert.equal((await call('/1', 'DELETE')).status, 204);
  assert.deepEqual(await (await call('')).json(), []);
});
