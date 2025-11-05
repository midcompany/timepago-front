import { CheckCircle, Clock, Shield, User, XCircle } from 'lucide-react';
import { AppLayout } from '../../../components/AppLayout';
import { LoadingState } from '../../../components/LoadingState';
import { PageHeader } from '../../../components/PageHeader';
import { Badge } from '../../../components/ui/badge';
import { Card } from '../../../components/ui/card';
import { useAuth } from '../../../hooks/useAuth';

export function ProfilePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <AppLayout>
        <LoadingState />
      </AppLayout>
    );
  }

  const getKYCStatusBadge = (status: string) => {
    const config: Record<string, { icon: any; label: string; variant: any }> = {
      pending: {
        icon: Clock,
        label: 'Pendente',
        variant: 'secondary' as const,
      },
      verified: {
        icon: CheckCircle,
        label: 'Verificado',
        variant: 'default' as const,
      },
      rejected: {
        icon: XCircle,
        label: 'Rejeitado',
        variant: 'destructive' as const,
      },
    };

    const statusConfig = config[status] || config.pending;
    const Icon = statusConfig.icon;

    return (
      <Badge variant={statusConfig.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {statusConfig.label}
      </Badge>
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <PageHeader
          title="Meu Perfil"
          description="Visualize e gerencie suas informações pessoais"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <User className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Informações Pessoais</h3>
                <p className="text-sm text-muted-foreground">Seus dados cadastrais</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Nome Completo</p>
                <p className="font-medium">{user?.name}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">E-mail</p>
                <p className="font-medium">{user?.email}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">CPF</p>
                <p className="font-medium">
                  {user?.document_number
                    ? user.document_number.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
                    : '-'}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Tipo de Conta</p>
                <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'}>
                  {user?.role === 'admin' ? 'Administrador' : 'Usuário'}
                </Badge>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Shield className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Verificação KYC</h3>
                <p className="text-sm text-muted-foreground">Status da sua verificação</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Status</p>
                {getKYCStatusBadge(user?.kyc_status || 'pending')}
              </div>

              {user?.kyc_status === 'pending' && (
                <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
                  <p className="text-sm text-yellow-800">
                    Sua verificação está pendente. Para participar de apostas, você precisa completar o processo de verificação KYC.
                  </p>
                </div>
              )}

              {user?.kyc_status === 'verified' && (
                <div className="rounded-lg bg-green-50 border border-green-200 p-4">
                  <p className="text-sm text-green-800">
                    Sua conta está verificada! Você pode participar de apostas.
                  </p>
                </div>
              )}

              {user?.kyc_status === 'rejected' && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-sm text-red-800">
                    Sua verificação foi rejeitada. Entre em contato com o suporte para mais informações.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

