import { createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/layouts/layout";
import { MidnightMeshProvider } from "@/modules/midnight/wallet-widget/contexts/wallet";
import { CounterAppProvider } from "@/modules/midnight/counter-sdk/contexts";
import type { ContractAddress } from "@midnight-ntwrk/compact-runtime";
import type { Logger } from "pino";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const logger = console as unknown as Logger;
  const contractAddress = (import.meta.env.VITE_CONTRACT_ADDRESS || '') as ContractAddress;

  return (
    <div className="min-h-screen bg-background">
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <MidnightMeshProvider logger={logger}>
          <CounterAppProvider logger={logger} contractAddress={contractAddress}>
            <MainLayout>
              <Outlet />
            </MainLayout>
          </CounterAppProvider>
        </MidnightMeshProvider>
      </ThemeProvider>
    </div>
  );
}
