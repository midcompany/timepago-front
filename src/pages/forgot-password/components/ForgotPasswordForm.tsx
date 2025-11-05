import { Link } from '@tanstack/react-router';
import { Mail, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      // TODO: Implementar integração com o backend para recuperação de senha
      // await forgotPassword(email);
      
      // Simulação de sucesso
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSuccess(true);
    } catch (err) {
      setError('Erro ao enviar email de recuperação. Tente novamente.');
      console.error('Erro ao recuperar senha:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl bg-primary/10 border-2 border-primary p-6 space-y-2">
          <h3 className="font-manrope text-lg font-semibold text-white">
            Email enviado!
          </h3>
          <p className="font-manrope text-sm text-muted-foreground">
            Verifique sua caixa de entrada em <strong className="text-white">{email}</strong> para 
            instruções de recuperação de senha.
          </p>
        </div>

        <Link to="/login">
          <Button variant="outline" className="w-full" size="lg">
            <ArrowLeft className="size-5" />
            Voltar para login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        {/* Email Input */}
        <div className="space-y-2">
          <label htmlFor="email" className="font-manrope text-sm font-medium text-white">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={100}
              className="pl-12"
            />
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
      <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
        {isSubmitting ? 'Enviando...' : 'Enviar Link de Recuperação'}
      </Button>

      {/* Back to Login */}
      <Link to="/login">
        <Button variant="ghost" className="w-full" size="lg">
          <ArrowLeft className="size-5" />
          Voltar para login
        </Button>
      </Link>
    </form>
  );
}

