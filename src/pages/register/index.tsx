import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { RegisterForm } from './components/RegisterForm';

export function RegisterPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, isLoading } = useUser();

  useEffect(() => {
    if (isLoading) return;
    
    if (isAuthenticated && user) {
      const dashboardPath = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
      navigate({ to: dashboardPath });
    }
  }, [isAuthenticated, user, isLoading, navigate]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo e Título */}
        <div className="space-y-4 text-center">
          <h1 className="font-bebas text-5xl tracking-wider text-white">
            TIMEPAGO
          </h1>
          <div className="h-1 w-16 bg-primary mx-auto rounded-full" />
        </div>

        {/* Header */}
        <div className="space-y-2 text-center">
          <h2 className="font-manrope text-3xl font-semibold text-white">
            Crie sua conta
          </h2>
          <p className="font-manrope text-sm text-muted-foreground">
            Comece a usar o TimePago agora
          </p>
        </div>

        {/* Form */}
        <RegisterForm />
      </div>
    </div>
  );
}

