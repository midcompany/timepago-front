// Services específicos do dashboard
export class DashboardService {
  static async fetchUserStats(userId: string) {
    // Exemplo: buscar estatísticas do usuário
    const response = await fetch(`/users/${userId}/stats`, {
      credentials: 'include',
    });
    return response.json();
  }

  static async fetchRecentActivity(userId: string) {
    // Exemplo: buscar atividade recente
    const response = await fetch(`/users/${userId}/activity`, {
      credentials: 'include',
    });
    return response.json();
  }
}

