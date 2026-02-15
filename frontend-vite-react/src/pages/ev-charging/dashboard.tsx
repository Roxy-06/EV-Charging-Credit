import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Zap, Wallet, TrendingUp, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModeToggle } from '@/components/mode-toggle';
import { Loading } from '@/components/loading';
import { useEffect, useState } from 'react';
import { useContractSubscription } from '@/modules/midnight/counter-sdk/hooks/use-contract-subscription';
import { useWallet } from '@/modules/midnight/wallet-widget/hooks/useWallet';
import { MidnightWallet } from '@/modules/midnight/wallet-widget/ui/midnightWallet';

export function EvChargingDashboard() {
  const navigate = useNavigate();
  const [appLoading, setAppLoading] = useState(false);
  const [credits, setCredits] = useState(0);
  const [lastTransaction, setLastTransaction] = useState<string | null>(null);
  const { status } = useWallet();
  const { derivedState } = useContractSubscription();

  useEffect(() => {
    const chainCredits = Number(derivedState?.round ?? 0n) * 10;
    setCredits(chainCredits);
    if (derivedState?.turns.increment) {
      setLastTransaction(`Credit transaction in progress (${new Date().toLocaleString()})`);
      return;
    }
    if (chainCredits > 0) {
      setLastTransaction(`Last updated on-chain at ${new Date().toLocaleString()}`);
    } else {
      setLastTransaction(null);
    }
  }, [derivedState]);

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      {appLoading && <Loading />}
      
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate({ to: '/ev-charging' })}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
                <Zap className="w-10 h-10 text-amber-600" />
                Dashboard
              </h1>
              <p className="text-xl text-muted-foreground">Your EV charging credit overview</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MidnightWallet />
            <ModeToggle />
          </div>
        </div>

        {/* Main Balance Card */}
        <Card className="mb-8 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30">
          <CardHeader>
            <CardTitle className="text-lg text-muted-foreground">Available Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-5xl font-bold text-foreground">{credits}</span>
              <span className="text-2xl text-muted-foreground">kWh</span>
            </div>
            <p className="text-sm text-muted-foreground">Equivalent to approximately {(credits / 10).toFixed(1)} full EV charges</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Wallet Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Wallet className="w-4 h-4 text-blue-600" />
                Wallet Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">
                {status?.status === 'connected' ? 'Connected' : 'Disconnected'}
              </p>
              <p className="text-xs text-muted-foreground mt-2">Ready to use</p>
            </CardContent>
          </Card>

          {/* Privacy Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Lock className="w-4 h-4 text-green-600" />
                Privacy Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">Private</p>
              <p className="text-xs text-muted-foreground mt-2">Encrypted on Midnight</p>
            </CardContent>
          </Card>

          {/* Total Used */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                Total Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-purple-600">150 kWh</p>
              <p className="text-xs text-muted-foreground mt-2">Lifetime usage</p>
            </CardContent>
          </Card>
        </div>

        {/* Last Transaction */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Last Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            {lastTransaction ? (
              <p className="text-muted-foreground">{lastTransaction}</p>
            ) : (
              <p className="text-muted-foreground text-sm">No transactions yet</p>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => navigate({ to: '/ev-charging/add-credits' })}
            className="gap-2 h-12 text-base"
            size="lg"
          >
            <Zap className="w-5 h-5" />
            Add Credits
          </Button>
          <Button
            onClick={() => navigate({ to: '/ev-charging/use-credits' })}
            variant="outline"
            className="gap-2 h-12 text-base"
            size="lg"
          >
            Use Credits
          </Button>
        </div>
      </div>
    </div>
  );
}
