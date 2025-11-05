import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { betsService } from '../services/bets.service';

export function useBetByMatch(matchId: string) {
  return useQuery({
    queryKey: ['bets', 'match', matchId],
    queryFn: () => betsService.getBetByMatch(matchId),
    enabled: !!matchId,
  });
}

export function useBetContributions(matchId: string) {
  return useQuery({
    queryKey: ['bets', 'match', matchId, 'contributions'],
    queryFn: () => betsService.getContributions(matchId),
    enabled: !!matchId,
  });
}

export function useContribute() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ matchId, amount }: { matchId: string; amount: number }) =>
      betsService.contribute(matchId, amount),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bets', 'match', variables.matchId] });
      queryClient.invalidateQueries({ queryKey: ['matches'] });
    },
  });
}

