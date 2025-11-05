import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { teamsService } from '../services/teams.service';

export function useMyTeams() {
  return useQuery({
    queryKey: ['teams', 'my'],
    queryFn: () => teamsService.getMyTeams(),
  });
}

export function useTeam(id: string) {
  return useQuery({
    queryKey: ['teams', id],
    queryFn: () => teamsService.getTeam(id),
    enabled: !!id,
  });
}

export function useTeamMembers(teamId: string) {
  return useQuery({
    queryKey: ['teams', teamId, 'members'],
    queryFn: () => teamsService.getMembers(teamId),
    enabled: !!teamId,
  });
}

export function useCreateTeam() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: { name: string; sport: string; logo_url?: string; image_url?: string }) =>
      teamsService.createTeam(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });
}

export function useJoinTeam() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (inviteCode: string) => teamsService.joinTeam(inviteCode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
  });
}

export function useGenerateInvite() {
  return useMutation({
    mutationFn: (teamId: string) => teamsService.generateInvite(teamId),
  });
}

