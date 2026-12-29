// Translate HTTP requests into service calls
export const createController = (service) => ({
  list: (req, res) => res.json(service.list()),
  get: (req, res) => res.json(service.get(req.params.id)),
  create: (req, res) => res.status(201).json(service.add(req.body)),
  update: (req, res) => res.json(service.update(req.params.id, req.body)),
  remove: (req, res) => { service.remove(req.params.id); res.status(204).end(); },
});
