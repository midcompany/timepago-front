import { toast } from 'sonner';
import { api } from '../lib/api';

export class ApiService {
  // Helper para fazer requests com tratamento de erro automático
  static async request<T>(
    method: 'get' | 'post' | 'put' | 'delete' | 'patch',
    url: string,
    data?: any,
    config?: any,
  ): Promise<T> {
    try {
      const response = await api[method](url, data, config);
      return response.data;
    } catch (error: any) {
      const message = error.message || 'Erro ao processar requisição';
      toast.error('Erro', {
        description: message,
      });
      throw error;
    }
  }

  // Métodos de conveniência
  static async get<T>(url: string, config?: any): Promise<T> {
    return this.request<T>('get', url, undefined, config);
  }

  static async post<T>(url: string, data?: any, config?: any): Promise<T> {
    return this.request<T>('post', url, data, config);
  }

  static async put<T>(url: string, data?: any, config?: any): Promise<T> {
    return this.request<T>('put', url, data, config);
  }

  static async delete<T>(url: string, config?: any): Promise<T> {
    return this.request<T>('delete', url, undefined, config);
  }

  static async patch<T>(url: string, data?: any, config?: any): Promise<T> {
    return this.request<T>('patch', url, data, config);
  }
}

// Export como instância para uso direto
export const apiService = ApiService;

