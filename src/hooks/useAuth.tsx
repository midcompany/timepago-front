import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authClient } from '../lib/auth-client';
import { authToasts } from '../lib/toast-helpers';

export function useAuth() {
  const queryClient = useQueryClient();

  // Session query
  const { data: session, isLoading, refetch } = useQuery({
    queryKey: ['session'],
    queryFn: async () => {
      const result = await authClient.getSession();
      console.log('🔍 Session result:', result);
      return result;
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  // Sign up mutation
  const signUpMutation = useMutation({
    mutationFn: async (data: {
      email: string;
      password: string;
      name: string;
      document_number: string;
    }) => {
      const result = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
        document_number: data.document_number,
        callbackURL: '/dashboard',
      });
      
      console.log('📝 Sign-up result:', result);
      
      // Verificar se houve erro
      if (result.error) {
        throw new Error(result.error.message || 'Erro ao criar conta');
      }
      
      return result;
    },
    onSuccess: async () => {
      authToasts.registerSuccess();
      // Pequeno delay para garantir que a sessão foi salva
      await new Promise(resolve => setTimeout(resolve, 500));
      await queryClient.invalidateQueries({ queryKey: ['session'] });
      await refetch();
    },
    onError: (error: any) => {
      authToasts.registerError(error?.message);
    },
  });

  // Sign in mutation
  const signInMutation = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const result = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: '/dashboard',
      });
      
      // Verificar se houve erro
      if (result.error) {
        throw new Error(result.error.message || 'Credenciais inválidas');
      }
      
      return result;
    },
    onSuccess: async () => {
      authToasts.loginSuccess();
      // Pequeno delay para garantir que a sessão foi salva
      await new Promise(resolve => setTimeout(resolve, 500));
      await queryClient.invalidateQueries({ queryKey: ['session'] });
      await refetch();
    },
    onError: (error: any) => {
      authToasts.loginError(error?.message);
    },
  });

  // Sign out mutation
  const signOutMutation = useMutation({
    mutationFn: async () => {
      return await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            queryClient.clear();
          },
        },
      });
    },
    onSuccess: () => {
      authToasts.logoutSuccess();
    },
  });

  const user = session?.data?.user || session?.user;
  const isAuthenticated = !!(session?.data?.user || session?.user);
  
  console.log('📦 Full session:', JSON.stringify(session, null, 2));
  console.log('📦 session.data:', JSON.stringify(session?.data, null, 2));
  console.log('📦 session.data.user:', JSON.stringify(session?.data?.user, null, 2));
  console.log('📦 session.user:', JSON.stringify(session?.user, null, 2));
  console.log('👤 User extracted:', user);
  console.log('🔐 Is Authenticated:', isAuthenticated);

  return {
    session,
    user,
    isLoading,
    isAuthenticated,
    signUp: signUpMutation.mutateAsync,
    signIn: signInMutation.mutateAsync,
    signOut: signOutMutation.mutateAsync,
    isSigningUp: signUpMutation.isPending,
    isSigningIn: signInMutation.isPending,
    signUpError: signUpMutation.error,
    signInError: signInMutation.error,
  };
}

