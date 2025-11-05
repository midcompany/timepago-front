import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../../../components/ui/dialog';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { SPORT_OPTIONS } from '../constants/sports';

interface CreateTeamDialogProps {
  onCreateTeam: (data: { name: string; sport: string }) => Promise<void>;
}

export function CreateTeamDialog({ onCreateTeam }: CreateTeamDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [sport, setSport] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await onCreateTeam({ name, sport });
      setOpen(false);
      setName('');
      setSport('');
    } catch (error) {
      console.error('Erro ao criar time:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
          <Sparkles className="mr-2 h-5 w-5" />
          Criar Meu Time
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Crie Seu Time! 🏆</DialogTitle>
          <DialogDescription>
            Monte sua equipe e chame os amigos! Você será o capitão e receberá um código único de convite.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">Nome do Time</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Palmeiras FC, Lakers, Minas Vôlei..."
              maxLength={100}
              required
              className="text-base h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sport" className="text-base">Escolha o Esporte</Label>
            <Select value={sport} onValueChange={setSport} required>
              <SelectTrigger className="h-11 text-base">
                <SelectValue placeholder="Selecione o esporte do seu time" />
              </SelectTrigger>
              <SelectContent>
                {SPORT_OPTIONS.map((s) => (
                  <SelectItem key={s.value} value={s.value} className="text-base py-3">
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-900 font-medium">
              💡 Após criar, você receberá um código único que seus amigos poderão usar para entrar no time!
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} size="lg">
              Cancelar
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading || !name || !sport}
              size="lg"
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
            >
              {isLoading ? '⚡ Criando...' : '🚀 Criar Time'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

