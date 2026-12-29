// The Day 5 REST API converted to TypeScript
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer, type IncomingMessage } from 'node:http';
import { fileURLToPath } from 'node:url';
import { validate } from './logic.ts';
import type { Employee } from './types.ts';

async function readBody(request: IncomingMessage): Promise<unknown> {
  let text = '';
  for await (const chunk of request) {
    text += chunk;
    if (text.length > 10_000) throw new Error('Request too large');
  }
  return JSON.parse(text);
}

export function createApp(dataFile = fileURLToPath(new URL('./employees.json', import.meta.url))) {
  let employees: Employee[] = existsSync(dataFile) ? JSON.parse(readFileSync(dataFile, 'utf8')) : [];
  const save = (next: Employee[]) => {
    writeFileSync(`${dataFile}.tmp`, JSON.stringify(next, null, 2));
    renameSync(`${dataFile}.tmp`, dataFile);
    employees = next;
  };

  return createServer(async (request, response) => {
    const send = (status: number, data?: unknown) => {
      response.writeHead(status, { 'Content-Type': 'application/json' });
      response.end(data === undefined ? undefined : JSON.stringify(data));
    };
    try {
      const match = (request.url ?? '').match(/^\/api\/employees(?:\/(\d+))?$/);
      if (!match) return send(404, { error: 'Not found' });
      const id = match[1] ? Number(match[1]) : null;
      const { method } = request;
      const found = employees.find((e) => e.id === id);
      if (id !== null && !found) return send(404, { error: 'Employee not found' });
      if (method === 'GET') return send(200, found ?? employees);
      if (method === 'DELETE' && found) {
        save(employees.filter((e) => e.id !== id));
        return send(204);
      }
      if ((method === 'POST' && id === null) || (method === 'PUT' && found)) {
        let body: unknown;
        try { body = await readBody(request); } catch { return send(400, { error: 'Invalid JSON body' }); }
        const { clean, errors } = validate(body);
        if (errors.length) return send(400, { error: errors.join('. ') });
        const employee = { id: id ?? Math.max(0, ...employees.map((e) => e.id)) + 1, ...clean };
        save(id === null ? [...employees, employee] : employees.map((e) => (e.id === id ? employee : e)));
        return send(id === null ? 201 : 200, employee);
      }
      return send(405, { error: 'Method not allowed' });
    } catch (error) {
      console.error(error);
      return send(500, { error: 'Server error' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createApp(process.env.DATA_FILE || undefined).listen(Number(process.env.API_PORT) || 3001,
    '127.0.0.1', () => console.log('API running'));
}
