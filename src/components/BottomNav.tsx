import { Link, useRouterState } from '@tanstack/react-router';
import { Home, Newspaper, PlayCircle, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItem {
  id: string;
  icon: typeof Home;
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', icon: Home, path: '/user/dashboard', label: 'Home' },
  { id: 'news', icon: Newspaper, path: '/user/news', label: 'News' },
  { id: 'highlights', icon: PlayCircle, path: '/user/highlights', label: 'Highlights' },
  { id: 'user', icon: User, path: '/user/profile', label: 'User' },
];

export function BottomNav() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#eeeded] safe-area-bottom">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || currentPath.startsWith(item.path);

            return (
              <Link
                key={item.id}
                to={item.path}
                className="flex flex-col items-center gap-1 py-2 px-4 transition-colors"
              >
                <Icon
                  className={cn(
                    'size-6 transition-colors',
                    isActive ? 'text-[#ff5050]' : 'text-[#5b5757]'
                  )}
                  fill={isActive && item.id === 'home' ? 'currentColor' : 'none'}
                  strokeWidth={2}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

