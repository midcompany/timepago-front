import { useNavigate } from '@tanstack/react-router';
import { ReactNode, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { LoadingState } from './LoadingState';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAuth?: boolean;
  requireRole?: 'user' | 'admin';
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  requireAuth = true,
  requireRole,
  redirectTo,
}: ProtectedRouteProps) {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated } = useUser();

  useEffect(() => {
    if (isLoading) return;

    // Redirecionar se não autenticado e requer autenticação
    if (requireAuth && !isAuthenticated) {
      navigate({ to: redirectTo || '/login' });
      return;
    }

    // Redirecionar se role não corresponde
    if (requireRole && user && user.role !== requireRole) {
      const fallbackPath = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
      navigate({ to: redirectTo || fallbackPath });
    }
  }, [isLoading, isAuthenticated, user, requireAuth, requireRole, redirectTo, navigate]);

  if (isLoading) {
    return <LoadingState fullScreen />;
  }

  if (requireAuth && !isAuthenticated) {
    return null;
  }

  if (requireRole && user && user.role !== requireRole) {
    return null;
  }

  return <>{children}</>;
}

