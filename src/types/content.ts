export interface Sport {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

export interface Highlight {
  id: string;
  title: string;
  description?: string;
  league?: {
    id: string;
    name: string;
    logo: string;
  };
  sport: Sport | string;
  duration: string;
  thumbnail: string;
  video_url?: string;
  match_date?: string;
  match_time?: string;
  is_featured: boolean;
  status: 'coming_soon' | 'available' | 'archived';
  views: number;
  tags?: string[];
}

export interface League {
  id: string;
  name: string;
  logo: string;
  sport: string;
  country: string;
  slug: string;
  is_popular: boolean;
  is_active: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface SearchResult {
  highlights: Highlight[];
  leagues: League[];
  teams: any[];
}

export interface Match {
  id: string;
  league: {
    id: string;
    name: string;
    logo: string;
  };
  team_a_name: string;
  team_a_logo: string;
  team_a_score?: number;
  team_b_name: string;
  team_b_logo: string;
  team_b_score?: number;
  match_date: string;
  match_time?: string;
  tournament_name?: string;
  tournament_subtitle?: string;
  status: 'upcoming' | 'live' | 'finished' | 'cancelled';
}

