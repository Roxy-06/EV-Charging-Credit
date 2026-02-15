import { createFileRoute } from '@tanstack/react-router';
import { AddCredits } from '@/pages/ev-charging/add-credits';

export const Route = createFileRoute('/ev-charging/add-credits')({
  component: AddCredits,
});
