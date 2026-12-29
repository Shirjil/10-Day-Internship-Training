import { forward } from '@/lib/api';

const handler = (request: Request) => forward('', request);
export { handler as GET, handler as POST };
