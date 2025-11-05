import { useQuery } from '@tanstack/react-query';
import { ArrowDownCircle, ArrowUpCircle, Wallet as WalletIcon } from 'lucide-react';
import { AppLayout } from '../../../components/AppLayout';
import { LoadingState } from '../../../components/LoadingState';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { apiService } from '../../../services/api.service';

interface Balance {
  balance: number;
  userId: string;
}

interface WalletTransaction {
  id: string;
  type: string;
  amount: number;
  status: string;
  created_at: string;
  reference_id?: string;
}

export function WalletPage() {
  const { data: balance, isLoading: balanceLoading } = useQuery({
    queryKey: ['balance'],
    queryFn: () => apiService.get<Balance>('/balance'),
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => apiService.get<WalletTransaction[]>('/balance/history'),
  });

  if (balanceLoading) {
    return (
      <AppLayout>
        <LoadingState />
      </AppLayout>
    );
  }

  const getTransactionTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      deposit: 'Depósito',
      withdraw: 'Saque',
      bet_lock: 'Aposta Bloqueada',
      bet_release: 'Aposta Liberada',
      settle_win: 'Ganho',
      settle_loss: 'Perda',
    };
    return labels[type] || type;
  };

  const getTransactionIcon = (type: string) => {
    return type === 'deposit' || type === 'settle_win' ? (
      <ArrowDownCircle className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowUpCircle className="h-4 w-4 text-red-600" />
    );
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <WalletIcon className="h-12 w-12" />
              <div>
                <h1 className="text-4xl font-black">Minha Carteira</h1>
                <p className="text-lg text-white/90">Gerencie seus fundos</p>
              </div>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30">
              <p className="text-sm text-white/80 mb-2">Saldo Disponível</p>
              <p className="text-5xl font-black mb-4">
                R$ {Number(balance?.balance || 0).toFixed(2)}
              </p>
              <div className="flex gap-3">
                <Button size="lg" variant="secondary" className="flex-1 bg-white hover:bg-white/90">
                  <ArrowDownCircle className="mr-2 h-5 w-5" />
                  Depositar
                </Button>
                <Button size="lg" variant="outline" className="flex-1 border-white text-white hover:bg-white/10">
                  <ArrowUpCircle className="mr-2 h-5 w-5" />
                  Sacar
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-blue-100 p-2">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold">Histórico de Transações</h3>
          </div>
          
          {transactionsLoading ? (
            <LoadingState />
          ) : transactions && transactions.length > 0 ? (
            <div className="space-y-2">
              {transactions.map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`rounded-lg p-2 ${
                      txn.type === 'deposit' || txn.type === 'settle_win'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {getTransactionIcon(txn.type)}
                    </div>
                    <div>
                      <p className="font-semibold">{getTransactionTypeLabel(txn.type)}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(txn.created_at).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-bold ${
                      txn.type === 'deposit' || txn.type === 'settle_win'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      {txn.type === 'deposit' || txn.type === 'settle_win' ? '+' : '-'}
                      R$ {Number(txn.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <WalletIcon className="h-20 w-20 mx-auto mb-4 opacity-20" />
              <p className="text-lg font-medium">Nenhuma transação ainda</p>
              <p className="text-sm">Deposite para começar a apostar!</p>
            </div>
          )}
        </Card>
      </div>
    </AppLayout>
  );
}

