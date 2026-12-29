import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

const env = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
const port = Number(process.env.PORT) || 4000;
const dataFile = process.env.DATA_FILE || fileURLToPath(new URL('../data/employees.json', import.meta.url));

createApp({ dataFile, apiKey: process.env.API_KEY })
  .listen(port, '127.0.0.1', () => console.log(`API on http://localhost:${port}`));
