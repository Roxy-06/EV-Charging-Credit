import { createFileRoute } from '@tanstack/react-router';
import { TransactionHistory } from '@/pages/ev-charging/history';

export const Route = createFileRoute('/ev-charging/history')({
  component: TransactionHistory,
});
