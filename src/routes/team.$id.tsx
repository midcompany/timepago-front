import { createFileRoute } from '@tanstack/react-router';
import { TeamPage } from '../pages/team';

export const Route = createFileRoute('/team/$id')({
  component: TeamPage,
});
