import { badgeVariants } from '../../lib/design-system';

interface BadgeProps {
  variant?: 'default' | 'admin' | 'success';
  children: React.ReactNode;
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return <span className={badgeVariants({ variant })}>{children}</span>;
}

