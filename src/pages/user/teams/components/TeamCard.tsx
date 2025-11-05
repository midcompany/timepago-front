import { CheckCircle, Copy, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card } from '../../../../components/ui/card';
import { SPORTS } from '../constants/sports';
import type { Team } from '../services/teams.service';

interface TeamCardProps {
  team: Team;
  memberCount?: number;
}

export function TeamCard({ team, memberCount = 1 }: TeamCardProps) {
  const [copied, setCopied] = useState(false);
  const sportConfig = SPORTS[team.sport as keyof typeof SPORTS] || SPORTS.futebol;

  const copyInviteCode = () => {
    if (team.invite_code) {
      navigator.clipboard.writeText(team.invite_code);
      setCopied(true);
      toast.success('Código copiado!', {
        description: 'Cole e envie para seus amigos entrarem no time',
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary">
      {/* Header com gradiente */}
      <div className={`bg-gradient-to-r ${sportConfig.color} p-6 text-white`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-4xl">{sportConfig.icon}</span>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {sportConfig.label}
              </Badge>
            </div>
            <h3 className="text-2xl font-bold mb-1">{team.name}</h3>
            <div className="flex items-center gap-2 text-white/90">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">{memberCount} jogador{memberCount !== 1 ? 'es' : ''}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Body com código */}
      <div className="p-6 space-y-4">
        {team.invite_code && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Código de Convite
              </span>
              <Badge variant="outline" className="gap-1">
                🔗 Compartilhar
              </Badge>
            </div>
            
            <div className="relative">
              <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border-2 border-dashed border-primary/50">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Digite no app:</p>
                  <p className="text-2xl font-black tracking-widest text-primary font-mono">
                    {team.invite_code}
                  </p>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant={copied ? 'default' : 'outline'}
                  onClick={copyInviteCode}
                  className={copied ? 'bg-green-600 hover:bg-green-700' : ''}
                >
                  {copied ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        <Button variant="outline" className="w-full" size="lg">
          <Users className="mr-2 h-4 w-4" />
          Gerenciar Membros
        </Button>
      </div>
    </Card>
  );
}

