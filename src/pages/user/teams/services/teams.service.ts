import { apiService } from '../../../../services/api.service';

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
  status: string;
  joined_at?: string;
  created_at: string;
}

export const teamsService = {
  async create(data: { name: string; sport: string }): Promise<Team> {
    return apiService.post<Team>('/teams', data);
  },

  async getMyTeams(): Promise<Team[]> {
    return apiService.get<Team[]>('/teams');
  },

  async getTeamById(id: string): Promise<Team> {
    return apiService.get<Team>(`/teams/${id}`);
  },

  async getMembers(teamId: string): Promise<TeamMember[]> {
    return apiService.get<TeamMember[]>(`/teams/${teamId}/members`);
  },

  async generateInviteCode(teamId: string): Promise<{ invite_code: string }> {
    return apiService.post<{ invite_code: string }>(`/teams/${teamId}/invite`, {});
  },

  async joinByCode(code: string): Promise<TeamMember> {
    return apiService.post<TeamMember>(`/teams/join/${code}`, {});
  },

  async addMemberByEmail(teamId: string, userEmail: string): Promise<TeamMember> {
    return apiService.post<TeamMember>(`/teams/${teamId}/members`, { user_email: userEmail });
  },

  async removeMember(teamId: string, userId: string): Promise<void> {
    return apiService.delete(`/teams/${teamId}/members/${userId}`);
  },
};

