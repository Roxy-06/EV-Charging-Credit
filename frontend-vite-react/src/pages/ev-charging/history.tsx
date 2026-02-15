import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, History, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModeToggle } from '@/components/mode-toggle';
import { useState } from 'react';

interface Transaction {
  id: string;
  type: 'add' | 'use';
  amount: number;
  station?: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  txHash: string;
}

export function TransactionHistory() {
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState<'all' | 'add' | 'use'>('all');

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'add',
      amount: 500,
      date: 'Feb 15, 2026 10:30 AM',
      status: 'completed',
      txHash: '3145b0ab307fd743d3ff9ebc99d780d88c4520a17b564b4e81c7d859c2a85c9a'
    },
    {
      id: '2',
      type: 'use',
      amount: 75,
      station: 'Downtown Charging Hub',
      date: 'Feb 14, 2026 3:45 PM',
      status: 'completed',
      txHash: '1e68c52940d1820d3302b6b5a5badd08c70300d17d6ebd04ba468be433ae30b5'
    },
    {
      id: '3',
      type: 'add',
      amount: 250,
      date: 'Feb 12, 2026 2:15 PM',
      status: 'completed',
      txHash: 'dcc54d896de242d21efd16df67632b8f6e5a15d168e5bd1234933ea9b3754177'
    },
    {
      id: '4',
      type: 'use',
      amount: 50,
      station: 'Airport Terminal 2',
      date: 'Feb 10, 2026 11:20 AM',
      status: 'completed',
      txHash: 'c5e5274a3a572015b37f6fc0fe5176d3dc8bcbb871d6eac7cd6e8c6eed5d206f'
    },
    {
      id: '5',
      type: 'add',
      amount: 100,
      date: 'Feb 8, 2026 9:00 AM',
      status: 'completed',
      txHash: '6a7b4ce96cb2d43ccc135e4a91d2e8428de0a1c638fb31750e0a735e447353f1'
    },
    {
      id: '6',
      type: 'use',
      amount: 25,
      station: 'Shopping Center East',
      date: 'Feb 5, 2026 4:30 PM',
      status: 'completed',
      txHash: 'a06f77bb4f4e501aba395b54cfdc1fe68d8eecb325743d09627a8e470ac70f69'
    },
  ];

  const filteredTransactions = filterType === 'all' 
    ? transactions 
    : transactions.filter(tx => tx.type === filterType);

  const totalAdded = transactions
    .filter(tx => tx.type === 'add')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalUsed = transactions
    .filter(tx => tx.type === 'use')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'text-green-600 bg-green-50 dark:bg-green-900/20';
      case 'pending': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20';
      case 'failed': return 'text-red-600 bg-red-50 dark:bg-red-900/20';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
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
                <History className="w-10 h-10 text-purple-600" />
                Transaction History
              </h1>
              <p className="text-xl text-muted-foreground">View all your charging transactions</p>
            </div>
          </div>
          <ModeToggle />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                Total Added
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{totalAdded} kWh</p>
              <p className="text-xs text-muted-foreground mt-2">{transactions.filter(t => t.type === 'add').length} transactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-blue-600" />
                Total Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blue-600">{totalUsed} kWh</p>
              <p className="text-xs text-muted-foreground mt-2">{transactions.filter(t => t.type === 'use').length} transactions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-purple-600">{totalAdded - totalUsed} kWh</p>
              <p className="text-xs text-muted-foreground mt-2">Available credits</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Export */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle>All Transactions</CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex gap-2">
              {[
                { label: 'All', value: 'all' },
                { label: 'Added Credits', value: 'add' },
                { label: 'Used Credits', value: 'use' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setFilterType(filter.value as any)}
                  className={`px-3 py-1 rounded text-sm transition-all ${
                    filterType === filter.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <div 
                    key={tx.id}
                    className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${tx.type === 'add' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-blue-100 dark:bg-blue-900/30'}`}>
                          {tx.type === 'add' ? (
                            <ArrowDownLeft className="w-5 h-5 text-green-600" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {tx.type === 'add' ? 'Added Credits' : 'Used Credits'}
                            {tx.station && ` - ${tx.station}`}
                          </p>
                          <p className="text-sm text-muted-foreground">{tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${tx.type === 'add' ? 'text-green-600' : 'text-blue-600'}`}>
                          {tx.type === 'add' ? '+' : '-'}{tx.amount} kWh
                        </p>
                        <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(tx.status)}`}>
                          {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono break-all">
                      TX: {tx.txHash.slice(0, 16)}...{tx.txHash.slice(-8)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No transactions found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Privacy Info */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              <span className="font-medium">🔒 Privacy Notice:</span> Your transaction history is encrypted on the Midnight blockchain. 
              Only you can view these transactions using your private keys.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
