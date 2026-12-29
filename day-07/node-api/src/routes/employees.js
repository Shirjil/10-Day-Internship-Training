import { Router } from 'express';
import { requireApiKey } from '../middleware/auth.js';

export function employeeRoutes(controller, apiKey) {
  const router = Router();
  const auth = requireApiKey(apiKey);
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.post('/', auth, controller.create);
  router.put('/:id', auth, controller.update);
  router.delete('/:id', auth, controller.remove);
  return router;
}
