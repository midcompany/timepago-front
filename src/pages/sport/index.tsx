import { useNavigate, useParams, useSearch } from '@tanstack/react-router';
import { Calendar, ChevronDown, ChevronLeft } from 'lucide-react';
import { BottomNav, EmptyState, ProtectedRoute } from '../../components';
import { useLeaguesBySport, useMatches, useSportInfo } from '../../hooks/useContent';

export function SportPage() {
  const navigate = useNavigate();
  const { slug } = useParams({ from: '/sport/$slug' });
  const searchParams = useSearch({ from: '/sport/$slug' }) as { tab?: string; league?: string };
  
  const activeTab = (searchParams.tab || 'upcoming') as 'upcoming' | 'past';
  const selectedLeague = searchParams.league;

  // Queries
  const { data: sport, isLoading: sportLoading } = useSportInfo(slug);
  const { data: leagues = [], isLoading: leaguesLoading } = useLeaguesBySport(slug);
  const { data: matches = [], isLoading: matchesLoading } = useMatches(slug, activeTab, selectedLeague);

  const handleTabChange = (tab: 'upcoming' | 'past') => {
    navigate({
      to: '/sport/$slug',
      params: { slug },
      search: { tab, league: selectedLeague },
    });
  };

  const handleLeagueFilter = (leagueId?: string) => {
    navigate({
      to: '/sport/$slug',
      params: { slug },
      search: { tab: activeTab, league: leagueId },
    });
  };

  // Group matches by date
  const matchesByDate = matches.reduce((acc, match) => {
    const date = new Date(match.match_date).toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    if (!acc[date]) acc[date] = [];
    acc[date].push(match);
    return acc;
  }, {} as Record<string, typeof matches>);

  if (sportLoading) {
    return <div>Loading...</div>;
  }

  if (!sport) {
    return <div>Sport not found</div>;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#fafafa] pb-20">
        {/* Header */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate({ to: '/user/dashboard' })}
                className="size-8 flex items-center justify-center rounded-md hover:bg-black/5 transition-colors"
              >
                <ChevronLeft className="size-5 text-foreground" />
              </button>
              <h1 className="font-manrope text-2xl font-semibold text-foreground">
                Matches
              </h1>
            </div>
            
            {/* Sport Dropdown */}
            <button className="flex items-center gap-2 bg-[#ff5050] px-4 h-8 rounded text-[#fafafa] font-bebas text-sm uppercase">
              {sport.icon} {sport.name}
              <ChevronDown className="size-4" />
            </button>
          </div>

          {/* Leagues Horizontal Scroll */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {/* All Leagues */}
            <button
              onClick={() => handleLeagueFilter(undefined)}
              className={`shrink-0 flex flex-col items-center gap-2 ${
                !selectedLeague ? 'opacity-100' : 'opacity-70'
              }`}
            >
              <div
                className={`size-20 rounded border flex items-center justify-center bg-white ${
                  !selectedLeague ? 'border-[#ff5050]' : 'border-[#eeeded]'
                }`}
              >
                <span className="text-2xl">{sport.icon}</span>
              </div>
              <p className="text-xs font-semibold text-center w-20" style={{ fontFamily: 'Manrope' }}>
                All
              </p>
            </button>

            {leagues.map((league) => (
              <button
                key={league.id}
                onClick={() => handleLeagueFilter(league.id === selectedLeague ? undefined : league.id)}
                className={`shrink-0 flex flex-col items-center gap-2 ${
                  league.id === selectedLeague ? 'opacity-100' : 'opacity-70'
                }`}
              >
                <div
                  className={`size-20 rounded border flex items-center justify-center bg-white ${
                    league.id === selectedLeague ? 'border-[#ff5050]' : 'border-[#eeeded]'
                  }`}
                >
                  <span className="text-3xl">{league.logo}</span>
                </div>
                <p className="text-xs font-semibold text-center w-20" style={{ fontFamily: 'Manrope' }}>
                  {league.name}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 px-4 mb-6">
          <button
            onClick={() => handleTabChange('upcoming')}
            className="relative pb-2"
          >
            <span
              className={`font-semibold text-base ${
                activeTab === 'upcoming' ? 'text-foreground' : 'text-[#5b5757]'
              }`}
              style={{ fontFamily: 'Manrope' }}
            >
              Upcoming
            </span>
            {activeTab === 'upcoming' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5050]" />
            )}
          </button>

          <button
            onClick={() => handleTabChange('past')}
            className="relative pb-2"
          >
            <span
              className={`font-semibold text-base ${
                activeTab === 'past' ? 'text-foreground' : 'text-[#5b5757]'
              }`}
              style={{ fontFamily: 'Manrope' }}
            >
              Past Matches
            </span>
            {activeTab === 'past' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5050]" />
            )}
          </button>
        </div>

        {/* Matches List */}
        {matchesLoading ? (
          <div className="px-4">
            <p className="text-center text-[#5b5757] py-12" style={{ fontFamily: 'Manrope' }}>
              Loading matches...
            </p>
          </div>
        ) : matches.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No matches available"
            description={`No ${activeTab} matches found for this sport`}
          />
        ) : (
          <div className="space-y-6 px-4">
            {Object.entries(matchesByDate).map(([date, dayMatches]) => (
              <div key={date}>
                {/* Date Header */}
                <h3 className="font-semibold text-base text-[#322d2d] mb-4" style={{ fontFamily: 'Manrope' }}>
                  {date}
                </h3>

                {/* Matches for this day */}
                <div className="space-y-4">
                  {dayMatches.map((match) => (
                    <div key={match.id} className="bg-[#eeeded] rounded overflow-hidden">
                      {/* League & Time */}
                      <div className="flex items-center justify-between px-4 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{match.league.logo}</span>
                          <span className="text-xs font-medium text-[#322d2d]" style={{ fontFamily: 'Manrope' }}>
                            {match.league.name}
                          </span>
                        </div>
                        {match.match_time && (
                          <div className="bg-[#d6d5d5] px-2 h-6 rounded flex items-center">
                            <span className="text-xs font-semibold text-[#322d2d]" style={{ fontFamily: 'Manrope' }}>
                              {match.match_time}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Teams */}
                      <div className="flex items-center justify-between px-4 py-6">
                        {/* Team A */}
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-sm text-[#322d2d]" style={{ fontFamily: 'Manrope' }}>
                            {match.team_a_name}
                          </span>
                          <img src={match.team_a_logo} alt={match.team_a_name} className="size-12 rounded" />
                          {match.team_a_score !== null && match.team_a_score !== undefined && (
                            <span className="text-xl font-bold text-foreground" style={{ fontFamily: 'Manrope' }}>
                              {match.team_a_score}
                            </span>
                          )}
                        </div>

                        {/* Team B */}
                        <div className="flex items-center gap-3">
                          {match.team_b_score !== null && match.team_b_score !== undefined && (
                            <span className="text-xl font-bold text-foreground" style={{ fontFamily: 'Manrope' }}>
                              {match.team_b_score}
                            </span>
                          )}
                          <img src={match.team_b_logo} alt={match.team_b_name} className="size-12 rounded" />
                          <span className="font-semibold text-sm text-[#322d2d]" style={{ fontFamily: 'Manrope' }}>
                            {match.team_b_name}
                          </span>
                        </div>
                      </div>

                      {/* Tournament Info */}
                      {match.tournament_name && (
                        <div className="bg-[#1e1e1e] px-4 py-4">
                          <p className="font-semibold text-sm text-white mb-1" style={{ fontFamily: 'Manrope' }}>
                            {match.tournament_name}
                          </p>
                          {match.tournament_subtitle && (
                            <p className="text-xs font-semibold text-[#d6d5d5]" style={{ fontFamily: 'Manrope' }}>
                              {match.tournament_subtitle}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}

