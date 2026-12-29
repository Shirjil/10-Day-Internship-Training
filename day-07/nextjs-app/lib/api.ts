// Server-side only: the API key never reaches the browser
import type { Employee } from './types';

export function callApi(path = '', init: RequestInit = {}) {
  const url = process.env.API_URL || 'http://127.0.0.1:4000';
  return fetch(`${url}/api/employees${path}`, {
    ...init, cache: 'no-store',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.API_KEY ?? '' },
  });
}

export async function getEmployees(): Promise<Employee[]> {
  const response = await callApi();
  if (!response.ok) throw new Error('Could not load employees');
  return response.json();
}

// Forward a browser request to the Express API and return its answer
export async function forward(path: string, request: Request) {
  const body = request.method === 'POST' || request.method === 'PUT' ? await request.text() : undefined;
  try {
    const response = await callApi(path, { method: request.method, body });
    return new Response(response.status === 204 ? null : await response.text(),
      { status: response.status, headers: { 'content-type': 'application/json' } });
  } catch {
    return Response.json({ error: 'API is not reachable' }, { status: 502 });
  }
}
