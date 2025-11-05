import { useNavigate } from '@tanstack/react-router';
import { DollarSign, Shield, Trophy, Users } from 'lucide-react';
import { useEffect } from 'react';
import { LoadingState } from '../../../components/LoadingState';
import { NavBar } from '../../../components/NavBar';
import { PageHeader } from '../../../components/PageHeader';
import { StatCard } from '../../../components/StatCard';
import { Badge } from '../../../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { useAuth } from '../../../hooks/useAuth';
import { spacing } from '../../../lib/design-system';

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, signOut, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: '/login' });
    }
    if (!isLoading && user && user.role !== 'admin') {
      navigate({ to: '/user/dashboard' });
    }
  }, [isLoading, isAuthenticated, user, navigate]);

  if (isLoading) {
    return <LoadingState fullScreen />;
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  const handleLogout = async () => {
    try {
      await signOut();
      navigate({ to: '/login' });
    } catch (error) {
      // Toast já é exibido pelo useAuth
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar 
        title="TimePago Admin"
        userName={user.name}
        onLogout={handleLogout}
        variant="admin"
        icon={<Shield className="h-5 w-5 text-destructive" />}
        badge={<Badge variant="admin">ADMIN</Badge>}
      />
      <main className={`${spacing.container} py-6 ${spacing.page}`}>
        <div className={spacing.section}>
          <PageHeader 
            title="Painel Administrativo"
            description="Acesso completo ao sistema de gerenciamento"
            icon={<Shield className="h-8 w-8 text-destructive" />}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard label="Usuários Ativos" value="0" icon={<Users className="h-5 w-5" />} />
            <StatCard label="Times Cadastrados" value="0" icon={<Trophy className="h-5 w-5" />} />
            <StatCard label="Apostas Ativas" value="0" icon={<DollarSign className="h-5 w-5" />} />
          </div>

          <Card className="border-l-4 border-l-destructive">
            <CardHeader>
              <CardTitle>Controle Total</CardTitle>
              <CardDescription>
                Gerencie usuários, configurações e monitore o sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Bem-vindo ao painel administrativo. Aqui você pode:
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                      Gerenciar usuários e permissões
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                      Monitorar apostas e transações
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                      Configurar times e partidas
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                      Resolver disputas
                    </li>
                  </ul>
                </div>
                <div className="flex justify-center">
                  <img 
                    src="/illustrations/admin.svg"
                    alt="Admin control panel" 
                    className="w-full max-w-sm h-auto"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

