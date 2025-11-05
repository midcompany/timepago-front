import { createFileRoute } from '@tanstack/react-router';
import { BetsPage } from '../../pages/user/bets';

export const Route = createFileRoute('/user/bets')({
  component: BetsPage,
});
