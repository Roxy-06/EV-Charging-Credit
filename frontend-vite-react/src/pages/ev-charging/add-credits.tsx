import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Zap, Plus, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModeToggle } from '@/components/mode-toggle';
import { FormEvent, useState } from 'react';

export function AddCredits() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState<string>('100');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const presets = [100, 250, 500, 1000];
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate transaction
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        navigate({ to: '/ev-charging/dashboard' });
      }, 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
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
                <Plus className="w-10 h-10 text-green-600" />
                Add Credits
              </h1>
              <p className="text-xl text-muted-foreground">Purchase EV charging credits</p>
            </div>
          </div>
          <ModeToggle />
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Purchase Credits</CardTitle>
            <CardDescription>
              Add credits to your account. Transactions are private and encrypted.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Amount Input */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-foreground">
                  Amount (kWh)
                </label>
                <input
                  type="number"
                  min="10"
                  max="10000"
                  step="10"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  placeholder="Enter amount in kWh"
                />
                <p className="text-xs text-muted-foreground">Minimum 10 kWh, Maximum 10,000 kWh</p>
              </div>

              {/* Preset Amounts */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Quick select:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {presets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset.toString())}
                      className={`py-2 px-3 rounded-lg font-medium transition-all ${
                        amount === preset.toString()
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {preset} kWh
                    </button>
                  ))}
                </div>
              </div>

              {/* Cost Calculation */}
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Amount:</span>
                  <span className="font-medium">{amount} kWh</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Rate:</span>
                  <span className="font-medium">$0.15 per kWh</span>
                </div>
                <div className="border-t border-border pt-2 mt-2 flex justify-between items-center">
                  <span className="font-medium text-foreground">Total Cost:</span>
                  <span className="text-2xl font-bold text-green-600">
                    ${(parseFloat(amount || '0') * 0.15).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Info Alert */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900 dark:text-blue-100">
                  <p className="font-medium mb-1">Private Transaction</p>
                  <p>Your transaction will be processed privately on the Midnight blockchain. Only you can see your balance.</p>
                </div>
              </div>

              {/* Success Message */}
              {success && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
                  <div className="text-sm text-green-900 dark:text-green-100">
                    <p className="font-medium">✓ Credits added successfully!</p>
                    <p>{amount} kWh has been added to your account.</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading || !amount || parseFloat(amount) < 10}
                className="w-full h-12 text-base"
                size="lg"
              >
                {isLoading ? 'Processing...' : `Purchase ${amount} kWh Credits`}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Terms Card */}
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-base">Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>• Credits are non-refundable once purchased</p>
            <p>• Credits expire after 12 months of inactivity</p>
            <p>• All transactions are final and irreversible</p>
            <p>• You are solely responsible for your account security</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
