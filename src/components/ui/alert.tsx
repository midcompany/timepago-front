import { alertVariants } from '../../lib/design-system';

interface AlertProps {
  variant?: 'error' | 'success' | 'warning' | 'info';
  children: React.ReactNode;
}

export function Alert({ variant = 'info', children }: AlertProps) {
  return (
    <div className={alertVariants({ variant })}>
      <p className="text-sm">{children}</p>
    </div>
  );
}

