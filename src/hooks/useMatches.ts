import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { matchesService } from '../services/matches.service';

export function useMyMatches() {
  return useQuery({
    queryKey: ['matches', 'my'],
    queryFn: () => matchesService.getMyMatches(),
  });
}

export function useMatch(id: string) {
  return useQuery({
    queryKey: ['matches', id],
    queryFn: () => matchesService.getMatch(id),
    enabled: !!id,
  });
}

export function useCreateMatch() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: {
      team_away_id: string;
      location: string;
      scheduled_at: Date;
      stake_amount_total: number;
      referee_id?: string;
    }) => matchesService.createMatch(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] });
    },
  });
}

export function useAcceptMatch() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (matchId: string) => matchesService.acceptMatch(matchId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] });
    },
  });
}

export function useCancelMatch() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (matchId: string) => matchesService.cancelMatch(matchId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] });
    },
  });
}

