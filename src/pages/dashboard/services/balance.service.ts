import { ApiService } from '../../../services/api.service';

interface BalanceResponse {
  balance: number;
  userId: string;
}

export class BalanceService {
  static async getBalance(): Promise<BalanceResponse> {
    return ApiService.get<BalanceResponse>('/balance');
  }

  static async updateBalance(amount: number): Promise<BalanceResponse> {
    return ApiService.post<BalanceResponse>('/balance', { amount });
  }
}

