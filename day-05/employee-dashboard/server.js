// Small REST API plus static files, using only Node's standard library
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { validate } from './public/logic.js';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const TYPES = { 'index.html': 'text/html', 'styles.css': 'text/css', 'app.js': 'text/javascript',
  'api.js': 'text/javascript', 'logic.js': 'text/javascript' };

async function readBody(request) {
  let text = '';
  for await (const chunk of request) {
    text += chunk;
    if (text.length > 10_000) throw new Error('Request too large');
  }
  return JSON.parse(text);
}

export function createApp(dataFile = here('./data/employees.json')) {
  let employees = existsSync(dataFile) ? JSON.parse(readFileSync(dataFile, 'utf8')) : [];
  const save = (next) => {
    writeFileSync(`${dataFile}.tmp`, JSON.stringify(next, null, 2));
    renameSync(`${dataFile}.tmp`, dataFile);
    employees = next;
  };

  return createServer(async (request, response) => {
    const send = (status, data) => {
      response.writeHead(status, { 'Content-Type': 'application/json' });
      response.end(data === undefined ? undefined : JSON.stringify(data));
    };
    try {
      const { pathname } = new URL(request.url, 'http://localhost');
      const match = pathname.match(/^\/api\/employees(?:\/(\d+))?$/);
      if (!match) {
        const file = pathname === '/' ? 'index.html' : pathname.slice(1);
        if (request.method !== 'GET' || !Object.hasOwn(TYPES, file)) return send(404, { error: 'Not found' });
        response.writeHead(200, { 'Content-Type': TYPES[file] }); // only listed files are served
        return response.end(readFileSync(here(`./public/${file}`)));
      }
      const id = match[1] ? Number(match[1]) : null;
      if (id === null && request.method === 'GET') return send(200, employees);
      const found = employees.find((e) => e.id === id);
      if (id !== null && !found) return send(404, { error: 'Employee not found' });
      if (request.method === 'GET') return send(200, found);
      if (request.method === 'DELETE' && found) {
        save(employees.filter((e) => e.id !== id));
        return send(204);
      }
      if ((request.method === 'POST' && id === null) || (request.method === 'PUT' && found)) {
        let body;
        try { body = await readBody(request); } catch { return send(400, { error: 'Invalid JSON body' }); }
        const { clean, errors } = validate(body ?? {});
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
  const port = Number(process.env.PORT) || 3000;
  createApp(process.env.DATA_FILE || undefined)
    .listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
}
