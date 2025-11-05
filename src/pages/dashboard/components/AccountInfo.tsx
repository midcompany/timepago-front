import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';

interface User {
  name: string;
  email: string;
  role: string;
}

interface AccountInfoProps {
  user: User;
}

export function AccountInfo({ user }: AccountInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações da Conta</CardTitle>
        <CardDescription>
          Detalhes pessoais e informações da aplicação
        </CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b">
            <dt className="text-sm font-medium text-muted-foreground">Nome</dt>
            <dd className="text-sm font-medium">{user.name}</dd>
          </div>
          <div className="flex justify-between items-center py-3 border-b">
            <dt className="text-sm font-medium text-muted-foreground">Email</dt>
            <dd className="text-sm font-medium">{user.email}</dd>
          </div>
          <div className="flex justify-between items-center py-3">
            <dt className="text-sm font-medium text-muted-foreground">Função</dt>
            <dd className="text-sm font-medium">
              {user.role === 'admin' ? 'Administrador' : 'Usuário'}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

