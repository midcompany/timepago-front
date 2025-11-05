import { createFileRoute } from '@tanstack/react-router';
import { SportPage } from '../pages/sport';

export const Route = createFileRoute('/sport/$slug')({
  component: SportPage,
});
