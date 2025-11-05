import { apiService } from './api.service';

export interface Match {
  id: string;
  team_home_id: string;
  team_away_id: string;
  location: string;
  scheduled_at: string;
  stake_amount_total: number;
  status: 'draft' | 'pending_acceptance' | 'pending_payment' | 'confirmed' | 'in_progress' | 'completed' | 'disputed' | 'cancelled';
  referee_id?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export class MatchesService {
  static async createMatch(data: {
    team_away_id: string;
    location: string;
    scheduled_at: Date;
    stake_amount_total: number;
    referee_id?: string;
  }): Promise<Match> {
    return apiService.post<Match>('/matches', data);
  }

  static async getMyMatches(): Promise<Match[]> {
    return apiService.get<Match[]>('/matches');
  }

  static async getMatch(id: string): Promise<Match> {
    return apiService.get<Match>(`/matches/${id}`);
  }

  static async acceptMatch(matchId: string): Promise<Match> {
    return apiService.post<Match>(`/matches/${matchId}/accept`, {});
  }

  static async cancelMatch(matchId: string): Promise<Match> {
    return apiService.post<Match>(`/matches/${matchId}/cancel`, {});
  }
}

export const matchesService = MatchesService;

