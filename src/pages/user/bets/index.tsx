import { DollarSign, Flame, Target, TrendingDown, TrendingUp } from 'lucide-react';
import { AppLayout } from '../../../components/AppLayout';
import { Card } from '../../../components/ui/card';

export function BetsPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 p-8 text-white">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Flame className="h-12 w-12" />
              <div>
                <h1 className="text-4xl font-black">Minhas Apostas</h1>
                <p className="text-lg text-white/90">Acompanhe seus investimentos e ganhos</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-8 -right-8 opacity-10">
            <Target className="h-64 w-64" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white">
              <DollarSign className="h-8 w-8 mb-3 opacity-90" />
              <p className="text-sm text-white/80 mb-1">Total Apostado</p>
              <p className="text-4xl font-black">R$ 0,00</p>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 text-white">
              <TrendingUp className="h-8 w-8 mb-3 opacity-90" />
              <p className="text-sm text-white/80 mb-1">Ganhos</p>
              <p className="text-4xl font-black">R$ 0,00</p>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 text-white">
              <TrendingDown className="h-8 w-8 mb-3 opacity-90" />
              <p className="text-sm text-white/80 mb-1">Perdas</p>
              <p className="text-4xl font-black">R$ 0,00</p>
            </div>
          </Card>
        </div>

        {/* Histórico */}
        <Card className="relative overflow-hidden border-2 border-dashed border-yellow-200">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/50 to-orange-50/50" />
          <div className="relative p-16 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 mb-6">
              <Target className="h-12 w-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Suas Apostas Aparecerão Aqui! 🎯</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Participe de partidas e suas apostas serão rastreadas automaticamente.
            </p>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}


