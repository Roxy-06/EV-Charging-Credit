import { createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/layouts/layout";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div className="min-h-screen bg-background">
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <MainLayout>
          <Outlet />
        </MainLayout>          
      </ThemeProvider>
    </div>
  );
}
