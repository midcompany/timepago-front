import { apiService } from './api.service';

export interface Bet {
  id: string;
  match_id: string;
  amount_total: number;
  fee_percent: number;
  status: 'pending' | 'locked' | 'settled' | 'cancelled';
  winner_team_id?: string;
  created_at: string;
  settled_at?: string;
}

export interface BetContribution {
  id: string;
  bet_id: string;
  user_id: string;
  team_id: string;
  amount_contributed: number;
  share_percent: number;
  status: 'pending' | 'locked' | 'settled' | 'refunded';
  created_at: string;
}

export class BetsService {
  static async contribute(matchId: string, amount: number): Promise<BetContribution> {
    return apiService.post<BetContribution>('/bets/contribute', {
      match_id: matchId,
      amount,
    });
  }

  static async getBetByMatch(matchId: string): Promise<Bet | null> {
    return apiService.get<Bet | null>(`/bets/match/${matchId}`);
  }

  static async getContributions(matchId: string): Promise<BetContribution[]> {
    return apiService.get<BetContribution[]>(`/bets/match/${matchId}/contributions`);
  }
}

export const betsService = BetsService;

