import { Link, useNavigate } from '@tanstack/react-router';
import { CreditCard, Lock, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { InputMask } from '../../../components/ui/input-mask';
import { useUser } from '../../../contexts/UserContext';

export function RegisterForm() {
  const navigate = useNavigate();
  const { signUp, isSigningUp } = useUser();

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    document_number: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    if (!formData.document_number) {
      setError('CPF é obrigatório');
      return;
    }

    if (formData.document_number.length !== 11) {
      setError('CPF deve ter 11 dígitos');
      return;
    }

    try {
      console.log('Enviando dados:', formData); // Debug
      await signUp({
        email: formData.email,
        name: formData.name,
        document_number: formData.document_number,
        password: formData.password,
      });
      navigate({ to: '/' });
    } catch (error) {
      console.error('Erro ao fazer registro:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDocumentChange = (value: string) => {
    setFormData({
      ...formData,
      document_number: value,
    });
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        {/* Nome Input */}
        <div className="space-y-2">
          <label htmlFor="name" className="font-manrope text-sm font-medium text-white">
            Nome completo
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Seu nome completo"
              value={formData.name}
              onChange={handleChange}
              maxLength={100}
              className="pl-12"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <label htmlFor="email" className="font-manrope text-sm font-medium text-white">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="seu@email.com"
              value={formData.email}
              onChange={handleChange}
              maxLength={100}
              className="pl-12"
            />
          </div>
        </div>

        {/* CPF Input */}
        <div className="space-y-2">
          <label htmlFor="document_number" className="font-manrope text-sm font-medium text-white">
            CPF
          </label>
          <div className="relative">
            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground z-10" />
            <InputMask
              id="document_number"
              name="document_number"
              mask="999.999.999-99"
              required
              placeholder="000.000.000-00"
              value={formData.document_number}
              onChange={handleDocumentChange}
              maxLength={14}
              className="pl-12"
            />
          </div>
          <p className="font-manrope text-xs text-muted-foreground">
            Digite seu CPF (11 dígitos)
          </p>
        </div>

        {/* Senha Inputs */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="password" className="font-manrope text-sm font-medium text-white">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={handleChange}
                maxLength={50}
                className="pl-12"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="font-manrope text-sm font-medium text-white">
              Confirmar senha
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                placeholder="Repita sua senha"
                value={formData.confirmPassword}
                onChange={handleChange}
                maxLength={50}
                className="pl-12"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl bg-destructive/10 border-2 border-destructive p-4">
          <p className="font-manrope text-sm text-destructive font-medium">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button type="submit" disabled={isSigningUp} className="w-full" size="lg">
        {isSigningUp ? 'Registrando...' : 'Criar Conta'}
      </Button>

      {/* Login Link */}
      <p className="text-center font-manrope text-sm text-muted-foreground">
        Já tem uma conta?{' '}
        <Link to="/login" className="font-semibold text-white hover:text-primary transition-colors">
          Fazer login
        </Link>
      </p>
    </form>
  );
}

