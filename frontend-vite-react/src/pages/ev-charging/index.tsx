import { useNavigate } from '@tanstack/react-router';
import { Zap, PlusCircle, Minus, History, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModeToggle } from '@/components/mode-toggle';

export function EvCharging() {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Dashboard',
      description: 'View your EV charging credits and wallet status',
      icon: <Zap className="w-10 h-10 text-amber-600" />,
      path: '/ev-charging/dashboard'
    },
    {
      title: 'Add Credits',
      description: 'Purchase and add EV charging credits to your account',
      icon: <PlusCircle className="w-10 h-10 text-green-600" />,
      path: '/ev-charging/add-credits'
    },
    {
      title: 'Use Credits',
      description: 'Use your credits to charge your electric vehicle',
      icon: <Minus className="w-10 h-10 text-blue-600" />,
      path: '/ev-charging/use-credits'
    },
    {
      title: 'History',
      description: 'View your transaction and charging history',
      icon: <History className="w-10 h-10 text-purple-600" />,
      path: '/ev-charging/history'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Zap className="w-10 h-10 text-amber-600" />
              EV Charging Credits
            </h1>
            <p className="text-xl text-muted-foreground">Manage your private EV charging credits</p>
          </div>
          <ModeToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card text-card-foreground rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-border"
            >
              <div className="p-6 h-full flex flex-col">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">{feature.title}</h2>
                <p className="text-muted-foreground mb-6 flex-grow">{feature.description}</p>
                <button
                  className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 flex items-center justify-center gap-2"
                  onClick={() => navigate({ to: feature.path })}
                >
                  <span>Open {feature.title}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">About Private EV Charging</h3>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Your EV charging credits are stored privately on the Midnight blockchain. 
                  All transactions are encrypted and only you can view your balance and transaction history.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
