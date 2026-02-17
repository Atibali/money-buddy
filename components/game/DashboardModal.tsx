'use client';

import { useGameStore } from '@/lib/gameStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

export function DashboardModal() {
  const player = useGameStore((state) => state.player);
  const showDashboard = useGameStore((state) => state.showDashboard);
  const toggleDashboard = useGameStore((state) => state.toggleDashboard);

  const netWorth = player.cash + player.savings;
  const savingsRate = player.savings > 0 ? Math.round((player.savings / netWorth) * 100) : 0;
  const emergencyFundMonths = player.savings > 300 ? Math.round(player.savings / 150) : 0;

  return (
    <Dialog open={showDashboard} onOpenChange={toggleDashboard}>
      <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white">📊 Financial Dashboard</DialogTitle>
          <DialogDescription className="text-slate-400">
            Monitor your financial health and progress
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-700/50">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-slate-600">Overview</TabsTrigger>
            <TabsTrigger value="expenses" className="text-white data-[state=active]:bg-slate-600">Expenses</TabsTrigger>
            <TabsTrigger value="investments" className="text-white data-[state=active]:bg-slate-600">Investments</TabsTrigger>
            <TabsTrigger value="assets" className="text-white data-[state=active]:bg-slate-600">Assets</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30 p-4">
                <p className="text-sm text-slate-400 mb-1">Net Worth</p>
                <p className="text-2xl font-bold text-green-400">${netWorth}</p>
              </Card>
              <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30 p-4">
                <p className="text-sm text-slate-400 mb-1">Cash on Hand</p>
                <p className="text-2xl font-bold text-blue-400">${player.cash}</p>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30 p-4">
                <p className="text-sm text-slate-400 mb-1">Savings Rate</p>
                <p className="text-2xl font-bold text-purple-400">{savingsRate}%</p>
              </Card>
              <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-yellow-500/30 p-4">
                <p className="text-sm text-slate-400 mb-1">Emergency Fund</p>
                <p className="text-2xl font-bold text-yellow-400">{emergencyFundMonths} mo</p>
              </Card>
            </div>

            {/* Income vs Expenses Chart Simulation */}
            <Card className="bg-slate-700/50 border-slate-600 p-4">
              <p className="text-sm font-semibold text-white mb-4">Financial Health Score</p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-slate-400">Savings Health</span>
                    <span className="text-xs text-white font-medium">{Math.min(100, savingsRate * 2)}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(100, savingsRate * 2)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-slate-400">Knowledge Score</span>
                    <span className="text-xs text-white font-medium">{player.knowledge}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-purple-400 h-2 rounded-full transition-all"
                      style={{ width: `${player.knowledge}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-slate-400">Wealth Building</span>
                    <span className="text-xs text-white font-medium">{Math.min(100, (netWorth / 2000) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(100, (netWorth / 2000) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Expenses Tab */}
          <TabsContent value="expenses" className="space-y-4 mt-4">
            <Card className="bg-slate-700/50 border-slate-600 p-4">
              <p className="text-sm text-slate-400 mb-4">Recent Expenses</p>
              {player.inventory.expenses.length > 0 ? (
                <div className="space-y-2">
                  {player.inventory.expenses.slice(-5).map((expense) => (
                    <div key={expense.id} className="flex justify-between items-center p-2 bg-slate-600/50 rounded">
                      <span className="text-sm text-white">{expense.name}</span>
                      <span className="text-sm text-red-400">-${expense.amount}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No expenses recorded yet</p>
              )}
            </Card>
          </TabsContent>

          {/* Investments Tab */}
          <TabsContent value="investments" className="space-y-4 mt-4">
            <Card className="bg-slate-700/50 border-slate-600 p-4">
              <p className="text-sm text-slate-400 mb-4">Investment Portfolio</p>
              {player.inventory.investments.length > 0 ? (
                <div className="space-y-2">
                  {player.inventory.investments.map((investment) => (
                    <div key={investment.id} className="flex justify-between items-center p-2 bg-slate-600/50 rounded">
                      <div>
                        <p className="text-sm text-white">{investment.name}</p>
                        <p className="text-xs text-slate-400">+{investment.returnPercentage}% return</p>
                      </div>
                      <span className="text-sm text-green-400">${investment.amount}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No investments yet. Visit the Bank to start investing!</p>
              )}
            </Card>
          </TabsContent>

          {/* Assets Tab */}
          <TabsContent value="assets" className="space-y-4 mt-4">
            <Card className="bg-slate-700/50 border-slate-600 p-4">
              <p className="text-sm text-slate-400 mb-4">Assets & Liabilities</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-semibold text-white mb-2">Assets</p>
                  {player.inventory.assets.length > 0 ? (
                    player.inventory.assets.map((asset, idx) => (
                      <p key={idx} className="text-sm text-green-400">✓ {asset}</p>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No assets yet</p>
                  )}
                </div>
                <div className="border-t border-slate-600 pt-2">
                  <p className="text-xs font-semibold text-white mb-2">Liabilities</p>
                  {player.inventory.liabilities.length > 0 ? (
                    player.inventory.liabilities.map((liability, idx) => (
                      <p key={idx} className="text-sm text-red-400">✗ {liability}</p>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No liabilities</p>
                  )}
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
