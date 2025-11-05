import type { Category, Highlight, League, Match, SearchResult, Sport } from '../types/content';
import { apiService } from './api.service';

export class ContentService {
  // Buscar highlights em destaque
  static async getFeaturedHighlights(): Promise<Highlight[]> {
    return apiService.get<Highlight[]>('/content/highlights/featured');
  }

  // Buscar highlights por categoria
  static async getHighlightsByCategory(category: string): Promise<Highlight[]> {
    return apiService.get<Highlight[]>(`/content/highlights?category=${category}`);
  }

  // Buscar todas as ligas
  static async getLeagues(): Promise<League[]> {
    return apiService.get<League[]>('/content/leagues');
  }

  // Buscar ligas por esporte
  static async getLeaguesBySport(sportSlug: string): Promise<League[]> {
    return apiService.get<League[]>(`/content/leagues?sport=${sportSlug}`);
  }

  // Buscar ligas populares
  static async getPopularLeagues(): Promise<League[]> {
    return apiService.get<League[]>('/content/leagues/popular');
  }

  // Buscar categorias disponíveis
  static async getCategories(): Promise<Category[]> {
    return apiService.get<Category[]>('/content/categories');
  }

  // Pesquisar conteúdo
  static async search(query: string): Promise<SearchResult> {
    return apiService.get<SearchResult>(`/content/search?q=${encodeURIComponent(query)}`);
  }

  // Buscar detalhes de um highlight
  static async getHighlight(id: string): Promise<Highlight> {
    return apiService.get<Highlight>(`/content/highlights/${id}`);
  }

  // Buscar highlights de uma liga específica
  static async getLeagueHighlights(leagueId: string): Promise<Highlight[]> {
    return apiService.get<Highlight[]>(`/content/leagues/${leagueId}/highlights`);
  }

  // Buscar informações de um esporte
  static async getSportInfo(slug: string): Promise<Sport> {
    return apiService.get<Sport>(`/content/sports/${slug}`);
  }

  // Buscar partidas upcoming ou past
  static async getMatches(sportSlug: string, type: 'upcoming' | 'past', leagueId?: string): Promise<Match[]> {
    let url = `/content/matches/${type}?sport=${sportSlug}`;
    if (leagueId) {
      url += `&league=${leagueId}`;
    }
    return apiService.get<Match[]>(url);
  }
}

export const contentService = ContentService;

