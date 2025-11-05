import { createFileRoute } from '@tanstack/react-router';
import { ProfilePage } from '../../pages/user/profile';

export const Route = createFileRoute('/user/profile')({
  component: ProfilePage,
});
