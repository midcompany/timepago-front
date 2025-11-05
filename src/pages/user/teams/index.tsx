import { useMutation, useQuery, useQueryClient } from '@tanstack/react-router';
import { Sparkles, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import { AppLayout } from '../../../components/AppLayout';
import { LoadingState } from '../../../components/LoadingState';
import { Card } from '../../../components/ui/card';
import { CreateTeamDialog } from './components/CreateTeamDialog';
import { TeamCard } from './components/TeamCard';
import { teamsService } from './services/teams.service';

export function TeamsPage() {
  const queryClient = useQueryClient();

  const { data: teams, isLoading } = useQuery({
    queryKey: ['teams'],
    queryFn: teamsService.getMyTeams,
  });

  const createTeamMutation = useMutation({
    mutationFn: teamsService.create,
    onSuccess: () => {
      toast.success('🎉 Time criado com sucesso!', {
        description: 'Compartilhe o código com seus amigos!',
      });
      queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
    onError: (error: any) => {
      toast.error('Erro ao criar time', {
        description: error?.message || 'Tente novamente',
      });
    },
  });

  if (isLoading) {
    return (
      <AppLayout>
        <LoadingState />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="h-12 w-12" />
              <div>
                <h1 className="text-4xl font-black">Meus Times</h1>
                <p className="text-lg text-white/90">Monte sua equipe e desafie adversários!</p>
              </div>
            </div>
            
            {!teams?.length && (
              <div className="mt-6">
                <CreateTeamDialog onCreateTeam={(data) => createTeamMutation.mutateAsync(data)} />
              </div>
            )}
          </div>
          <div className="absolute top-0 right-0 opacity-10">
            <Trophy className="h-64 w-64" />
          </div>
        </div>

        {teams && teams.length > 0 ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Seu Time</h2>
                <p className="text-muted-foreground">Você é o capitão! Gerencie membros e crie partidas</p>
              </div>
              {/* Botão de convite adicional se já tiver time */}
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {teams.map((team) => (
                <TeamCard key={team.id} team={team} memberCount={1} />
              ))}
            </div>
          </div>
        ) : (
          <Card className="relative overflow-hidden border-2 border-dashed border-primary/30">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-green-50/50" />
            <div className="relative p-16 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-green-500 to-blue-500 mb-6">
                <Sparkles className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Monte Sua Equipe de Campeões! 🏆</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Crie seu time, adicione jogadores e comece a desafiar outros times em partidas emocionantes.
              </p>
              <div className="space-y-4">
                <CreateTeamDialog onCreateTeam={(data) => createTeamMutation.mutateAsync(data)} />
                <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>1 time por capitão</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>Código único</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>5 esportes</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}


