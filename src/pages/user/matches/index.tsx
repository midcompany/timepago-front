import { Swords } from 'lucide-react';
import { AppLayout } from '../../../components/AppLayout';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';

export function MatchesPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 p-8 text-white">
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Swords className="h-12 w-12" />
                <div>
                  <h1 className="text-4xl font-black">Partidas</h1>
                  <p className="text-lg text-white/90">Desafie outros times e mostre sua força!</p>
                </div>
              </div>
              <Button size="lg" variant="secondary" className="bg-white hover:bg-white/90">
                ⚔️ Desafiar Time
              </Button>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 opacity-10">
            <Swords className="h-64 w-64" />
          </div>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 flex-wrap">
          <Badge className="px-4 py-2 cursor-pointer bg-primary">Todas</Badge>
          <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-accent">Pendentes</Badge>
          <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-accent">Confirmadas</Badge>
          <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-accent">Finalizadas</Badge>
        </div>

        {/* Empty State */}
        <Card className="relative overflow-hidden border-2 border-dashed border-orange-200">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-red-50/50" />
          <div className="relative p-16 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-orange-500 to-red-500 mb-6">
              <Swords className="h-12 w-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Nenhuma Partida Agendada ⚽</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Desafie outros times e coloque seu talento à prova! Aposte e ganhe.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
              ⚔️ Criar Desafio
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}


