import { tv } from 'tailwind-variants';
import { Card } from './ui/card';

const statCardVariants = tv({
  slots: {
    container: 'p-6 space-y-2',
    value: 'text-3xl font-bold',
    label: 'text-sm text-muted-foreground',
    icon: 'h-4 w-4 text-muted-foreground',
  },
  variants: {
    variant: {
      default: {
        container: 'bg-card',
      },
      primary: {
        container: 'bg-primary/5',
        value: 'text-primary',
      },
      success: {
        container: 'bg-green-50 dark:bg-green-950/20',
        value: 'text-green-600 dark:text-green-400',
      },
      destructive: {
        container: 'bg-destructive/5',
        value: 'text-destructive',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'destructive';
}

export function StatCard({ label, value, icon, variant = 'default' }: StatCardProps) {
  const { container, value: valueClass, label: labelClass } = statCardVariants({ variant });

  return (
    <Card>
      <div className={container()}>
        {icon && <div className="flex justify-end">{icon}</div>}
        <p className={valueClass()}>{value}</p>
        <p className={labelClass()}>{label}</p>
      </div>
    </Card>
  );
}

