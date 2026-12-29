import { HttpError } from '../utils/httpError.js';

// Basic authentication: writes need the shared key
export const requireApiKey = (apiKey) => (req, res, next) => {
  if (req.get('x-api-key') !== apiKey) throw new HttpError(401, 'Missing or wrong API key');
  next();
};
