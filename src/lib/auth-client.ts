import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  basePath: '/auth',
  fetchOptions: {
    credentials: 'include', // Importante para enviar/receber cookies
  },
});

export type { Session } from 'better-auth/types';

