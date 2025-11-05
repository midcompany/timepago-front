import { toast } from 'sonner';

// Helpers para toast padronizados
export const toasts = {
  success: (message: string, description?: string) => {
    toast.success(message, { description });
  },

  error: (message: string, description?: string) => {
    toast.error(message, { description });
  },

  info: (message: string, description?: string) => {
    toast.info(message, { description });
  },

  warning: (message: string, description?: string) => {
    toast.warning(message, { description });
  },

  loading: (message: string) => {
    return toast.loading(message);
  },

  promise: <T,>(
    promise: Promise<T>,
    {
      loading,
      success,
      error,
    }: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
  ) => {
    return toast.promise(promise, {
      loading,
      success,
      error,
    });
  },
};

// Toasts específicos do domínio
export const authToasts = {
  loginSuccess: () => toasts.success('Login realizado!', 'Bem-vindo de volta'),
  loginError: (error?: string) => toasts.error('Erro ao fazer login', error),
  registerSuccess: () => toasts.success('Conta criada!', 'Bem-vindo ao TimePago'),
  registerError: (error?: string) => toasts.error('Erro ao criar conta', error),
  logoutSuccess: () => toasts.info('Você saiu do sistema'),
};

