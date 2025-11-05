import { OnboardingSportsForm } from './components/OnboardingSportsForm';

export function OnboardingPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Logo e Título */}
        <div className="space-y-4 text-center">
          <h1 className="font-bebas text-5xl tracking-wider text-white">
            TIMEPAGO
          </h1>
          <div className="h-1 w-16 bg-primary mx-auto rounded-full" />
        </div>

        {/* Header */}
        <div className="space-y-2 text-center">
          <h2 className="font-manrope text-3xl font-semibold text-white">
            Bem-vindo ao TimePago!
          </h2>
          <p className="font-manrope text-sm text-muted-foreground">
            Selecione seus esportes favoritos para personalizar sua experiência
          </p>
        </div>

        {/* Form */}
        <OnboardingSportsForm />
      </div>
    </div>
  );
}

