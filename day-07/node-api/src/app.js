import express from 'express';
import { createController } from './controllers/employeeController.js';
import { errorHandler } from './middleware/errors.js';
import { employeeRoutes } from './routes/employees.js';
import { createService } from './services/employeeService.js';

export function createApp({ dataFile, apiKey }) {
  if (!apiKey) throw new Error('API_KEY is required');
  const app = express();
  app.use(express.json({ limit: '10kb' }));
  app.use('/api/employees', employeeRoutes(createController(createService(dataFile)), apiKey));
  app.use((req, res) => res.status(404).json({ error: 'Not found' }));
  app.use(errorHandler);
  return app;
}
