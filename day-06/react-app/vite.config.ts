import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The proxy forwards /api to the Node API, so no CORS setup is needed
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT || 3001}` } },
});
