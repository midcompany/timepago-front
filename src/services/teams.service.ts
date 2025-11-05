import { apiService } from './api.service';

export interface Team {
  id: string;
  name: string;
  owner_id: string;
  sport: string;
  logo_url?: string;
  image_url?: string;
  invite_code?: string;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  share_percent: number;
  status: 'pending' | 'active' | 'removed';
  joined_at?: string;
  created_at: string;
}

export class TeamsService {
  static async createTeam(data: {
    name: string;
    sport: string;
    logo_url?: string;
    image_url?: string;
  }): Promise<Team> {
    return apiService.post<Team>('/teams', data);
  }

  static async getMyTeams(): Promise<Team[]> {
    return apiService.get<Team[]>('/teams');
  }

  static async getTeam(id: string): Promise<Team> {
    return apiService.get<Team>(`/teams/${id}`);
  }

  static async getMembers(teamId: string): Promise<TeamMember[]> {
    return apiService.get<TeamMember[]>(`/teams/${teamId}/members`);
  }

  static async generateInvite(teamId: string): Promise<{ invite_code: string }> {
    return apiService.post<{ invite_code: string }>(`/teams/${teamId}/invite`, {});
  }

  static async joinTeam(inviteCode: string): Promise<TeamMember> {
    return apiService.post<TeamMember>(`/teams/join/${inviteCode}`, {});
  }

  static async addMember(teamId: string, userEmail: string): Promise<TeamMember> {
    return apiService.post<TeamMember>(`/teams/${teamId}/members`, { user_email: userEmail });
  }

  static async removeMember(teamId: string, userId: string): Promise<void> {
    return apiService.delete(`/teams/${teamId}/members/${userId}`);
  }
}

export const teamsService = TeamsService;

