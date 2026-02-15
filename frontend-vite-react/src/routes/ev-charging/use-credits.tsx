import { createFileRoute } from '@tanstack/react-router';
import { UseCredits } from '@/pages/ev-charging/use-credits';

export const Route = createFileRoute('/ev-charging/use-credits')({
  component: UseCredits,
});
