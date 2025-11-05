import { Link, useLocation } from '@tanstack/react-router';
import { DollarSign, Home, LogOut, Trophy, User, Users, Wallet } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from './ui/sidebar';

export function AppSidebar() {
  const location = useLocation();
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  const mainMenuItems = [
    { icon: Home, label: 'Dashboard', href: '/user/dashboard' },
    { icon: Users, label: 'Meus Times', href: '/user/teams' },
    { icon: Trophy, label: 'Partidas', href: '/user/matches' },
    { icon: DollarSign, label: 'Apostas', href: '/user/bets' },
  ];

  const accountMenuItems = [
    { icon: Wallet, label: 'Carteira', href: '/user/wallet' },
    { icon: User, label: 'Perfil', href: '/user/profile' },
  ];

  return (
    <Sidebar className="bg-gradient-to-b from-background to-muted/30">
      <SidebarHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white border-none">
        <Link to="/user/dashboard" className="flex items-center gap-3 group">
          <div className="rounded-lg bg-white/20 p-2 group-hover:bg-white/30 transition-colors">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xl font-black">TimePago</span>
            <p className="text-xs text-white/80">Apostas Esportivas</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold tracking-wider">
            MENU PRINCIPAL
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link to={item.href}>
                    <SidebarMenuButton 
                      isActive={location.pathname === item.href}
                      className={
                        location.pathname === item.href
                          ? 'bg-gradient-to-r from-green-500/10 to-blue-500/10 border-l-4 border-primary'
                          : ''
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold tracking-wider">
            MINHA CONTA
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link to={item.href}>
                    <SidebarMenuButton 
                      isActive={location.pathname === item.href}
                      className={
                        location.pathname === item.href
                          ? 'bg-gradient-to-r from-green-500/10 to-blue-500/10 border-l-4 border-primary'
                          : ''
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-muted/50">
        <div className="space-y-3">
          <div className="rounded-lg bg-gradient-to-r from-green-600 to-blue-600 p-3 text-white">
            <p className="font-bold text-sm">{user?.name.split(' ')[0]}</p>
            <p className="text-xs text-white/80 truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4" />
            <span className="font-semibold">Sair</span>
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

