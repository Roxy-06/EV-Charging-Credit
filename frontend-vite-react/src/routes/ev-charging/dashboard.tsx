import { createFileRoute } from '@tanstack/react-router';
import { EvChargingDashboard } from '@/pages/ev-charging/dashboard';

export const Route = createFileRoute('/ev-charging/dashboard')({
  component: EvChargingDashboard,
});
