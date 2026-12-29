// Express recognises an error handler by its four parameters
export function errorHandler(error, req, res, next) {
  const status = error.status ?? 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? 'Server error' : error.message });
}
