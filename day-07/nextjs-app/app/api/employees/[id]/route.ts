import { forward } from '@/lib/api';

async function handler(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return Response.json({ error: 'Invalid ID' }, { status: 400 });
  return forward(`/${id}`, request);
}
export { handler as GET, handler as PUT, handler as DELETE };
