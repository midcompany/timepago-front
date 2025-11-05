import { useQuery } from '@tanstack/react-query';
import { contentService } from '../services/content.service';

// Hook para buscar highlights em destaque
export function useFeaturedHighlights() {
  return useQuery({
    queryKey: ['highlights', 'featured'],
    queryFn: () => contentService.getFeaturedHighlights(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

// Hook para buscar highlights por categoria
export function useHighlightsByCategory(category: string) {
  return useQuery({
    queryKey: ['highlights', 'category', category],
    queryFn: () => contentService.getHighlightsByCategory(category),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook para buscar todas as ligas
export function useLeagues() {
  return useQuery({
    queryKey: ['leagues'],
    queryFn: () => contentService.getLeagues(),
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
}

// Hook para buscar ligas populares
export function usePopularLeagues() {
  return useQuery({
    queryKey: ['leagues', 'popular'],
    queryFn: () => contentService.getPopularLeagues(),
    staleTime: 10 * 60 * 1000,
  });
}

// Hook para buscar categorias
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => contentService.getCategories(),
    staleTime: 30 * 60 * 1000, // 30 minutos
  });
}

// Hook para pesquisar conteúdo
export function useContentSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => contentService.search(query),
    enabled: query.length >= 3, // Só pesquisa com 3+ caracteres
    staleTime: 2 * 60 * 1000,
  });
}

// Hook para buscar detalhes de um highlight
export function useHighlight(id: string) {
  return useQuery({
    queryKey: ['highlight', id],
    queryFn: () => contentService.getHighlight(id),
    enabled: !!id,
  });
}

// Hook para buscar highlights de uma liga
export function useLeagueHighlights(leagueId: string) {
  return useQuery({
    queryKey: ['highlights', 'league', leagueId],
    queryFn: () => contentService.getLeagueHighlights(leagueId),
    enabled: !!leagueId,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook para buscar informações de um esporte
export function useSportInfo(slug: string) {
  return useQuery({
    queryKey: ['sport', slug],
    queryFn: () => contentService.getSportInfo(slug),
    enabled: !!slug,
    staleTime: 30 * 60 * 1000,
  });
}

// Hook para buscar ligas por esporte
export function useLeaguesBySport(sportSlug: string) {
  return useQuery({
    queryKey: ['leagues', 'sport', sportSlug],
    queryFn: () => contentService.getLeaguesBySport(sportSlug),
    enabled: !!sportSlug,
    staleTime: 10 * 60 * 1000,
  });
}

// Hook para buscar partidas
export function useMatches(sportSlug: string, type: 'upcoming' | 'past' = 'upcoming', leagueId?: string) {
  return useQuery({
    queryKey: ['matches', sportSlug, type, leagueId],
    queryFn: () => contentService.getMatches(sportSlug, type, leagueId),
    enabled: !!sportSlug,
    staleTime: 2 * 60 * 1000,
  });
}

