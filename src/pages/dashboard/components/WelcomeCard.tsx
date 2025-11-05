import { CheckCircle2 } from 'lucide-react';
import { Illustration } from '../../../components/Illustration';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { illustrations } from '../../../lib/illustrations';

export function WelcomeCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bem-vindo ao TimePago!</CardTitle>
        <CardDescription>
          Sua aplicação está configurada e funcionando corretamente
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="order-2 md:order-1">
            <h4 className="font-semibold text-sm mb-4">
              Sistema de autenticação configurado
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>Backend NestJS com TypeORM</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>Better Auth para autenticação segura</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>Frontend React com TanStack Router e Query</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>Cookies HttpOnly para segurança</span>
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <Illustration 
              src={illustrations.welcome} 
              alt="Welcome illustration" 
              size="md"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

