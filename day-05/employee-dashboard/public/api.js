// All HTTP calls in one place
async function request(path, method = 'GET', body) {
  const response = await fetch(`/api/employees${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data.error); // fetch does not reject on 4xx by itself
  return data;
}

export const api = {
  list: () => request(''),
  get: (id) => request(`/${id}`),
  add: (employee) => request('', 'POST', employee),
  update: (id, employee) => request(`/${id}`, 'PUT', employee),
  remove: (id) => request(`/${id}`, 'DELETE'),
};
