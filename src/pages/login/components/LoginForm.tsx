import { Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { useUser } from '../../../contexts/UserContext';

export function LoginForm() {
  const navigate = useNavigate();
  const { signIn, isSigningIn } = useUser();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signIn({ email, password });
      navigate({ to: '/' });
    } catch (error) {
      console.error('Erro ao fazer login:', error);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Email Input */}
      <div className="space-y-1">
        <Input
          id="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={100}
        />
      </div>

      {/* Password Input */}
      <div className="space-y-1">
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength={50}
        />
        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-xs text-[#525252] hover:text-[#150000]"
            style={{ fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.32px' }}
          >
            Forgot password?
          </Link>
        </div>
      </div>

      {/* Sign In Button */}
      <Button 
        type="submit" 
        disabled={isSigningIn} 
        className="w-full" 
        style={{ fontSize: '16px', letterSpacing: '0px', lineHeight: '16px' }}
      >
        {isSigningIn ? 'Signing in...' : 'Sign in'}
      </Button>

      {/* Texto informativo */}
      <p 
        className="text-[#5b5757] text-center"
        style={{ fontFamily: 'Manrope', fontWeight: 500, fontSize: '12px', letterSpacing: '0px', lineHeight: '16.4px' }}
      >
        Your Sportify account is now Sportify ID. If you've signed into the app before, use the same credentials here. otherwise
      </p>

      {/* OR */}
      <div className="text-center">
        <span 
          className="text-[#5b5757]"
          style={{ fontFamily: 'Manrope', fontWeight: 600, fontSize: '16px', letterSpacing: '0px', lineHeight: '21.9px' }}
        >
          OR
        </span>
      </div>

      {/* Sign Up Button */}
      <Button 
        type="button"
        variant="secondary" 
        className="w-full"
        onClick={() => navigate({ to: '/register' })}
        style={{ fontSize: '16px', letterSpacing: '0px', lineHeight: '16px' }}
      >
        Sign up
      </Button>
    </form>
  );
}
