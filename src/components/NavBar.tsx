import { tv } from 'tailwind-variants';
import { spacing } from '../lib/design-system';
import { Button } from './ui/button';

const navVariants = tv({
  slots: {
    nav: 'border-b h-16',
    container: 'h-full flex justify-between items-center',
    brand: 'flex items-center gap-2',
    title: 'text-xl font-bold',
    actions: 'flex items-center gap-4',
    userName: 'text-sm text-muted-foreground',
  },
  variants: {
    variant: {
      default: {
        nav: 'bg-card',
      },
      admin: {
        nav: 'bg-card border-destructive/20',
        title: 'text-destructive',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface NavBarProps {
  title: string;
  userName: string;
  onLogout: () => void;
  badge?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'default' | 'admin';
}

export function NavBar({ 
  title, 
  userName, 
  onLogout, 
  badge, 
  icon,
  variant = 'default' 
}: NavBarProps) {
  const { nav, container, brand, title: titleClass, actions, userName: userNameClass } = 
    navVariants({ variant });

  return (
    <nav className={nav()}>
      <div className={`${spacing.container} ${spacing.page}`}>
        <div className={container()}>
          <div className={brand()}>
            {icon}
            <h1 className={titleClass()}>{title}</h1>
          </div>
          <div className={actions()}>
            {badge}
            <span className={userNameClass()}>Olá, {userName}</span>
            <Button 
              onClick={onLogout} 
              variant={variant === 'admin' ? 'destructive' : 'outline'} 
              size="sm"
            >
              Sair
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

