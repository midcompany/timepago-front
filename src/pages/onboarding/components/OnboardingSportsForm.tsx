import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { 
  Activity, 
  Trophy, 
  Target, 
  Zap, 
  Flame, 
  Wind,
  Check
} from 'lucide-react';
import { cn } from '../../../lib/utils';

interface Sport {
  id: string;
  name: string;
  icon: typeof Activity;
  color: string;
}

const SPORTS: Sport[] = [
  { id: 'football', name: 'Futebol', icon: Activity, color: 'rgb(255, 80, 80)' },
  { id: 'basketball', name: 'Basquete', icon: Trophy, color: 'rgb(255, 120, 80)' },
  { id: 'volleyball', name: 'Vôlei', icon: Target, color: 'rgb(255, 150, 80)' },
  { id: 'tennis', name: 'Tênis', icon: Zap, color: 'rgb(150, 255, 80)' },
  { id: 'swimming', name: 'Natação', icon: Wind, color: 'rgb(80, 200, 255)' },
  { id: 'running', name: 'Corrida', icon: Flame, color: 'rgb(255, 200, 80)' },
];

export function OnboardingSportsForm() {
  const navigate = useNavigate();
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleSport = (sportId: string) => {
    setSelectedSports(prev => 
      prev.includes(sportId) 
        ? prev.filter(id => id !== sportId)
        : [...prev, sportId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSports.length === 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Implementar integração com o backend para salvar preferências
      // await saveUserPreferences({ sports: selectedSports });
      
      // Simulação
      await new Promise(resolve => setTimeout(resolve, 500));
      
      navigate({ to: '/user/dashboard' });
    } catch (error) {
      console.error('Erro ao salvar preferências:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      {/* Sports Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {SPORTS.map((sport) => {
          const Icon = sport.icon;
          const isSelected = selectedSports.includes(sport.id);
          
          return (
            <button
              key={sport.id}
              type="button"
              onClick={() => toggleSport(sport.id)}
              className={cn(
                "relative flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all",
                "hover:scale-105 active:scale-95",
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-[rgb(91,87,87)] bg-transparent hover:border-white/30"
              )}
            >
              {/* Check Icon */}
              {isSelected && (
                <div className="absolute top-2 right-2 size-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="size-4 text-white" />
                </div>
              )}
              
              {/* Sport Icon */}
              <div 
                className={cn(
                  "size-12 rounded-full flex items-center justify-center transition-colors",
                  isSelected ? "bg-primary" : "bg-[rgb(91,87,87)]"
                )}
              >
                <Icon 
                  className="size-6 text-white" 
                  style={isSelected ? { color: sport.color } : {}} 
                />
              </div>
              
              {/* Sport Name */}
              <span className={cn(
                "font-manrope font-semibold transition-colors",
                isSelected ? "text-white" : "text-muted-foreground"
              )}>
                {sport.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Counter */}
      <div className="text-center">
        <p className="font-manrope text-sm text-muted-foreground">
          {selectedSports.length === 0 
            ? 'Selecione pelo menos um esporte' 
            : `${selectedSports.length} ${selectedSports.length === 1 ? 'esporte selecionado' : 'esportes selecionados'}`
          }
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          type="submit" 
          disabled={isSubmitting || selectedSports.length === 0} 
          className="w-full" 
          size="lg"
        >
          {isSubmitting ? 'Salvando...' : 'Continuar'}
        </Button>

        <Button 
          type="button"
          variant="ghost" 
          className="w-full" 
          size="lg"
          onClick={() => navigate({ to: '/user/dashboard' })}
        >
          Pular por enquanto
        </Button>
      </div>
    </form>
  );
}

