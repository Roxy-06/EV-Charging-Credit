import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Zap, Minus, MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModeToggle } from '@/components/mode-toggle';
import { FormEvent, useState } from 'react';

export function UseCredits() {
  const navigate = useNavigate();
  const [selectedStation, setSelectedStation] = useState<string>('');
  const [amount, setAmount] = useState<string>('50');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const chargingStations = [
    { id: 'station1', name: 'Downtown Charging Hub', location: '123 Main St', available: true },
    { id: 'station2', name: 'Airport Terminal 2', location: '5000 Airport Way', available: true },
    { id: 'station3', name: 'Shopping Center East', location: '456 Oak Ave', available: false },
    { id: 'station4', name: 'Highway Rest Stop', location: 'Mile Marker 42', available: true },
  ];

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

  const availableStations = chargingStations.filter(s => s.available);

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
                <Minus className="w-10 h-10 text-blue-600" />
                Use Credits
              </h1>
              <p className="text-xl text-muted-foreground">Charge your EV using credits</p>
            </div>
          </div>
          <ModeToggle />
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Start Charging</CardTitle>
            <CardDescription>
              Use your credits at any of our charging stations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Select Charging Station */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-foreground">
                  Charging Station
                </label>
                <div className="grid gap-3">
                  {chargingStations.map((station) => (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => station.available && setSelectedStation(station.id)}
                      disabled={!station.available}
                      className={`text-left p-4 rounded-lg border-2 transition-all ${
                        selectedStation === station.id
                          ? 'border-primary bg-primary/5'
                          : 'border-input hover:border-input/80'
                      } ${!station.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{station.name}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                            <MapPin className="w-4 h-4" />
                            {station.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {station.available ? (
                            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              Available
                            </span>
                          ) : (
                            <span className="text-sm font-medium text-red-600">Offline</span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Charging Amount */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-foreground">
                  Charging Amount (kWh)
                </label>
                <input
                  type="number"
                  min="5"
                  max="500"
                  step="5"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  placeholder="Enter charging amount"
                />
                <p className="text-xs text-muted-foreground">Available credits: 500 kWh</p>
              </div>

              {/* Charging Summary */}
              <div className="bg-muted p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Charging Amount:</span>
                  <span className="font-medium">{amount} kWh</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Estimated Time:</span>
                  <span className="font-medium">{Math.ceil((parseFloat(amount) / 20) * 30)} minutes</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Station:</span>
                  <span className="font-medium">
                    {selectedStation 
                      ? chargingStations.find(s => s.id === selectedStation)?.name 
                      : 'Not selected'}
                  </span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="font-medium text-foreground">Credits Used:</span>
                  <span className="text-lg font-bold text-blue-600">{amount} kWh</span>
                </div>
              </div>

              {/* Warning Alert */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900 dark:text-amber-100">
                  <p className="font-medium mb-1">Transaction cannot be reversed</p>
                  <p>Once you start charging, credits will be deducted from your account immediately.</p>
                </div>
              </div>

              {/* Success Message */}
              {success && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
                  <div className="text-sm text-green-900 dark:text-green-100">
                    <p className="font-medium">✓ Charging started successfully!</p>
                    <p>{amount} kWh charging in progress at {chargingStations.find(s => s.id === selectedStation)?.name}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading || !selectedStation || !amount || parseFloat(amount) < 5}
                className="w-full h-12 text-base"
                size="lg"
              >
                {isLoading ? 'Starting Charge...' : 'Start Charging'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Charging Info
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>• All our charging stations are Level 2 chargers (20 kW average)</p>
            <p>• Charging time varies based on vehicle type and battery capacity</p>
            <p>• Your account will be credited for unused charging time</p>
            <p>• Real-time charging status available in History section</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
