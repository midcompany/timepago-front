import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { BalanceService } from '../services/balance.service';

export function useBalance() {
  const balanceQuery = useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      try {
        return await BalanceService.getBalance();
      } catch (error: any) {
        toast.error('Erro ao buscar saldo', {
          description: error.message,
        });
        throw error;
      }
    },
    retry: 1,
  });

  return {
    balance: balanceQuery.data?.balance,
    isLoading: balanceQuery.isLoading,
    error: balanceQuery.error,
    refetch: balanceQuery.refetch,
  };
}

