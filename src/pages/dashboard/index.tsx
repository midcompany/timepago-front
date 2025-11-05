import { useNavigate } from '@tanstack/react-router';
import { Calendar, Plus, Users } from 'lucide-react';
import { BottomNav, EmptyState, ProtectedRoute } from '../../components';
import { Button } from '../../components/ui/button';
import { useMyMatches } from '../../hooks/useMatches';
import { useMyTeams } from '../../hooks/useTeams';

export function DashboardPage() {
  const navigate = useNavigate();
  
  const { data: teams = [], isLoading: teamsLoading } = useMyTeams();
  const { data: matches = [], isLoading: matchesLoading } = useMyMatches();

  const myTeam = teams[0]; // Usuário pode ter apenas 1 time como capitão

  const pendingMatches = matches.filter(m => 
    m.status === 'pending_acceptance' || m.status === 'pending_payment'
  );
  
  const confirmedMatches = matches.filter(m => 
    m.status === 'confirmed' || m.status === 'in_progress'
  );

  return (
    <ProtectedRoute requireAuth requireRole="user">
      <div className="min-h-screen bg-[#fafafa] pb-20">
        {/* Header com Logo */}
        <div className="px-4 py-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-7 h-6 relative flex items-center justify-center">
              <div className="w-7 h-6 rounded-full border-2 border-[#ff5050]" />
              <div className="absolute w-2 h-2 bg-[#ff5050] rounded-full" />
            </div>
            <span
              className="text-foreground font-semibold"
              style={{ fontFamily: 'Azeret Mono', fontSize: '21px', letterSpacing: '-0.5px' }}
            >
              TimePago
            </span>
          </div>

          {/* Meu Time */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bebas text-2xl text-foreground">Meu Time</h2>
              {myTeam && (
                <button
                  onClick={() => navigate({ to: '/team/$id', params: { id: myTeam.id } })}
                  className="text-sm text-[#ff5050] font-semibold"
                  style={{ fontFamily: 'Manrope' }}
                >
                  Ver detalhes
                </button>
              )}
            </div>

            {teamsLoading ? (
              <div className="bg-white rounded-lg p-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/4" />
              </div>
            ) : !myTeam ? (
              <div className="bg-white rounded-lg p-6 text-center">
                <Users className="size-12 mx-auto mb-3 text-[#adabab]" />
                <p className="font-semibold text-foreground mb-2" style={{ fontFamily: 'Manrope' }}>
                  Você ainda não tem um time
                </p>
                <p className="text-sm text-[#5b5757] mb-4" style={{ fontFamily: 'Manrope' }}>
                  Crie seu time ou entre em um usando um código de convite
                </p>
                <div className="flex gap-2 justify-center">
                  <Button
                    onClick={() => navigate({ to: '/user/teams/create' })}
                    className="bg-[#ff5050]"
                  >
                    Criar Time
                  </Button>
                  <Button
                    onClick={() => navigate({ to: '/user/teams/join' })}
                    variant="outline"
                  >
                    Entrar em Time
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  {myTeam.logo_url && (
                    <img src={myTeam.logo_url} alt={myTeam.name} className="size-12 rounded" />
                  )}
                  <div>
                    <h3 className="font-semibold text-lg" style={{ fontFamily: 'Manrope' }}>
                      {myTeam.name}
                    </h3>
                    <p className="text-sm text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                      {myTeam.sport}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                  <Users className="size-4" />
                  <span>Você é o capitão</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Convites Pendentes */}
        {pendingMatches.length > 0 && (
          <div className="px-4 mb-6">
            <h2 className="font-bebas text-2xl text-foreground mb-4">Convites Pendentes</h2>
            <div className="space-y-3">
              {pendingMatches.map((match) => (
                <div key={match.id} className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground" style={{ fontFamily: 'Manrope' }}>
                        Partida de {match.location}
                      </p>
                      <p className="text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                        {new Date(match.scheduled_at).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bebas text-xl text-[#ff5050]">
                        R$ {match.stake_amount_total.toFixed(2)}
                      </p>
                      <p className="text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                        Valor total
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => navigate({ to: '/user/match/$id', params: { id: match.id } })}
                    size="sm"
                    className="w-full bg-[#150000]"
                  >
                    {match.status === 'pending_acceptance' ? 'Ver Convite' : 'Contribuir'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Próximas Partidas */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bebas text-2xl text-foreground">Próximas Partidas</h2>
            {myTeam && (
              <Button
                onClick={() => navigate({ to: '/user/matches/create' })}
                size="sm"
                className="bg-[#ff5050]"
              >
                <Plus className="size-4 mr-1" />
                Criar Partida
              </Button>
            )}
          </div>

          {matchesLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : confirmedMatches.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="Nenhuma partida confirmada"
              description="Crie uma partida para desafiar outro time"
            />
          ) : (
            <div className="space-y-3">
              {confirmedMatches.map((match) => (
                <div
                  key={match.id}
                  onClick={() => navigate({ to: '/user/match/$id', params: { id: match.id } })}
                  className="bg-white rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground" style={{ fontFamily: 'Manrope' }}>
                        {match.location}
                      </p>
                      <p className="text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                        {new Date(match.scheduled_at).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="px-3 py-1 rounded bg-[#f4f4f4]">
                      <span className="text-xs font-semibold text-[#322d2d]" style={{ fontFamily: 'Manrope' }}>
                        {match.status === 'confirmed' ? 'Confirmada' : 'Em andamento'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                      Valor apostado
                    </span>
                    <span className="font-bebas text-lg text-[#ff5050]">
                      R$ {match.stake_amount_total.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
