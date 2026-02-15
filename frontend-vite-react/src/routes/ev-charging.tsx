import { createFileRoute } from '@tanstack/react-router';
import { EvCharging } from '@/pages/ev-charging';

export const Route = createFileRoute('/ev-charging')({
  component: EvCharging,
});
