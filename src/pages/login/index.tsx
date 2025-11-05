import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { LoginForm } from './components/LoginForm';

export function LoginPage() {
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
    <div className="min-h-screen w-full bg-[#fafafa] flex flex-col">
      {/* Header com fundo vermelho */}
      <div className="bg-[#ff5050] w-full px-4 pt-12 pb-8 relative" style={{ height: '270px' }}>
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-7 h-6 relative flex items-center justify-center">
            <div className="w-7 h-6 rounded-full border-2 border-[#fafafa]" />
            <div className="absolute w-2 h-2 bg-[#fafafa] rounded-full" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          </div>
          <span className="text-[#fafafa] font-semibold" style={{ fontFamily: 'Azeret Mono, monospace', fontSize: '21px', letterSpacing: '-0.5px' }}>
            Sportify
          </span>
        </div>

        {/* Título gigante "sign iN" */}
        <div className="mt-auto">
          <h1 
            className="font-bebas text-[#fafafa] leading-none mb-2"
            style={{ fontSize: '128px', letterSpacing: '0px', lineHeight: '128px' }}
          >
            sign iN
          </h1>
          <p 
            className="font-bebas text-[#fafafa]"
            style={{ fontSize: '30px', letterSpacing: '0px', lineHeight: '30px' }}
          >
            SIGN IN WITH YOUR SPORTIFY ID
          </p>
        </div>
      </div>

      {/* Conteúdo do formulário */}
      <div className="flex-1 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto w-full">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
