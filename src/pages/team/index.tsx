import { useNavigate, useParams } from '@tanstack/react-router';
import { ChevronLeft, Copy, Plus, Trash2, Users } from 'lucide-react';
import { useState } from 'react';
import { BottomNav, EmptyState, ProtectedRoute } from '../../components';
import { useUser } from '../../contexts/UserContext';
import { useTeam, useTeamMembers } from '../../hooks/useTeams';

export function TeamPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: '/team/$id' });
  const { user } = useUser();
  
  const { data: team, isLoading: teamLoading } = useTeam(id);
  const { data: members = [], isLoading: membersLoading } = useTeamMembers(id);
  
  const [copiedCode, setCopiedCode] = useState(false);

  const isOwner = team?.owner_id === user?.id;

  const copyInviteCode = () => {
    if (team?.invite_code) {
      navigator.clipboard.writeText(team.invite_code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  if (teamLoading) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <p className="text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>Carregando...</p>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <EmptyState
          icon={Users}
          title="Time não encontrado"
          description="O time que você está procurando não existe"
        />
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#fafafa] pb-20">
        {/* Header */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => navigate({ to: '/user/dashboard' })}
              className="size-8 flex items-center justify-center rounded-md hover:bg-black/5 transition-colors"
            >
              <ChevronLeft className="size-5 text-foreground" />
            </button>
            <h1 className="font-bebas text-2xl text-foreground">Meu Time</h1>
          </div>

          {/* Team Info Card */}
          <div className="bg-white rounded-lg p-6 mb-6">
            {team.image_url && (
              <div
                className="w-full h-32 rounded-lg bg-cover bg-center mb-4"
                style={{ backgroundImage: `url(${team.image_url})` }}
              />
            )}
            
            <div className="flex items-center gap-4 mb-4">
              {team.logo_url && (
                <img src={team.logo_url} alt={team.name} className="size-16 rounded" />
              )}
              <div>
                <h2 className="font-bebas text-3xl text-foreground">{team.name}</h2>
                <p className="text-sm text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                  {team.sport}
                </p>
              </div>
            </div>

            {team.invite_code && (
              <div className="bg-[#f4f4f4] rounded-lg p-4 mb-4">
                <p className="text-xs text-[#5b5757] mb-2" style={{ fontFamily: 'Manrope' }}>
                  Código de Convite
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bebas text-2xl text-foreground tracking-wider">
                    {team.invite_code}
                  </span>
                  <button
                    onClick={copyInviteCode}
                    className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#150000] text-white text-xs font-semibold"
                    style={{ fontFamily: 'Manrope' }}
                  >
                    <Copy className="size-3" />
                    {copiedCode ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
                <p className="text-xs text-[#5b5757] mt-2" style={{ fontFamily: 'Manrope' }}>
                  Compartilhe este código para convidar jogadores
                </p>
              </div>
            )}
          </div>

          {/* Members Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bebas text-xl text-foreground">
                Membros ({members.length})
              </h3>
              {isOwner && (
                <button
                  onClick={() => navigate({ to: '/team/$id/add-member', params: { id } })}
                  className="text-sm text-[#ff5050] font-semibold flex items-center gap-1"
                  style={{ fontFamily: 'Manrope' }}
                >
                  <Plus className="size-4" />
                  Adicionar
                </button>
              )}
            </div>

            {membersLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                  </div>
                ))}
              </div>
            ) : members.length === 0 ? (
              <EmptyState
                icon={Users}
                title="Nenhum membro"
                description="Convide jogadores para o seu time"
              />
            ) : (
              <div className="space-y-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="bg-white rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-sm text-foreground" style={{ fontFamily: 'Manrope' }}>
                        {member.user_id === team.owner_id ? '⭐ ' : ''}
                        Membro #{member.user_id.substring(0, 8)}
                      </p>
                      <p className="text-xs text-[#5b5757]" style={{ fontFamily: 'Manrope' }}>
                        Desde {new Date(member.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    {isOwner && member.user_id !== team.owner_id && (
                      <button className="text-red-500 p-2 hover:bg-red-50 rounded transition-colors">
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}

