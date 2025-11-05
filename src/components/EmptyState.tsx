import { ComponentType } from 'react';

interface EmptyStateProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="size-8 text-muted-foreground" />
      </div>
      <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: 'Manrope' }}>
        {title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm" style={{ fontFamily: 'Manrope' }}>
        {description}
      </p>
    </div>
  );
}

