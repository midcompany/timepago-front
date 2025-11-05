import { Navigate } from '@tanstack/react-router';
import { useAuth } from '../../hooks/useAuth';

export function HomePage() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Redireciona baseado no role
  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
  return <Navigate to={dashboardPath} />;
}

