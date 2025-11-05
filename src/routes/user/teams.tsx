import { createFileRoute } from '@tanstack/react-router';
import { TeamsPage } from '../../pages/user/teams';

export const Route = createFileRoute('/user/teams')({
  component: TeamsPage,
});
