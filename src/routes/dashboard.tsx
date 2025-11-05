import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/dashboard')({
  beforeLoad: () => {
    // Redireciona para /user/dashboard (padrão)
    throw redirect({
      to: '/user/dashboard',
    });
  },
});

