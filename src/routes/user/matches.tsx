import { createFileRoute } from '@tanstack/react-router';
import { MatchesPage } from '../../pages/user/matches';

export const Route = createFileRoute('/user/matches')({
  component: MatchesPage,
});
