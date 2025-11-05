import { createContext, ReactNode, useContext } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { User } from '../types/user';

interface UserContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  signUp: (data: {
    email: string;
    password: string;
    name: string;
    document_number: string;
  }) => Promise<void>;
  signOut: () => Promise<void>;
  isSigningIn: boolean;
  isSigningUp: boolean;
  refetch: () => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();

  const value: UserContextValue = {
    user: auth.user as User | null,
    isLoading: auth.isLoading,
    isAuthenticated: auth.isAuthenticated,
    signIn: auth.signIn,
    signUp: auth.signUp,
    signOut: auth.signOut,
    isSigningIn: auth.isSigningIn,
    isSigningUp: auth.isSigningUp,
    refetch: () => {
      // O useAuth já gerencia o refetch via TanStack Query
    },
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  
  return context;
}

