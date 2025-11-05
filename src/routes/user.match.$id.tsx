import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/user/match/$id')({
  component: () => <div>Match Details (TODO)</div>,
});
