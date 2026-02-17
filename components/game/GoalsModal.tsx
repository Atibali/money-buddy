'use client';

import { useGameStore } from '@/lib/gameStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

export function GoalsModal() {
  const player = useGameStore((state) => state.player);
  const showGoals = useGameStore((state) => state.showGoals);
  const toggleGoals = useGameStore((state) => state.toggleGoals);

  const shortTermGoals = player.goals.filter((g) => g.type === 'short-term');
  const longTermGoals = player.goals.filter((g) => g.type === 'long-term');

  // Default goals to show if none exist
  const defaultShortTermGoals = [
    { id: '1', title: 'Save $500', targetAmount: 500, currentAmount: player.savings, category: 'savings' },
    { id: '2', title: 'Reach Knowledge 30', targetAmount: 30, currentAmount: player.knowledge, category: 'knowledge' },
    { id: '3', title: 'Complete 5 quests', targetAmount: 5, currentAmount: 0, category: 'quests' },
  ];

  const defaultLongTermGoals = [
    { id: '1', title: 'Build $5000 Emergency Fund', targetAmount: 5000, currentAmount: player.savings, category: 'savings' },
    { id: '2', title: 'Reach Level 20', targetAmount: 20, currentAmount: player.level, category: 'level' },
    { id: '3', title: 'Max Out All Skills', targetAmount: 5, currentAmount: Math.max(...Object.values(player.skills).map((s) => s.level)), category: 'skills' },
  ];

  const renderGoalProgress = (goal: any) => {
    const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
    return (
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-white">{goal.title}</span>
          <span className="text-xs text-slate-400">
            {goal.currentAmount}/{goal.targetAmount}
          </span>
        </div>
        <div className="w-full bg-slate-600 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              progress === 100
                ? 'bg-gradient-to-r from-green-500 to-green-400'
                : 'bg-gradient-to-r from-blue-500 to-cyan-400'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <Dialog open={showGoals} onOpenChange={toggleGoals}>
      <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white">🎯 Financial Goals</DialogTitle>
          <DialogDescription className="text-slate-400">
            Track your short-term and long-term financial objectives
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Short-term Goals */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⚡</span>
              <h3 className="text-lg font-bold text-white">Short-term Goals</h3>
            </div>
            <Card className="bg-slate-700/50 border-slate-600 p-4 space-y-4">
              {(shortTermGoals.length > 0 ? shortTermGoals : defaultShortTermGoals).map((goal) => (
                <div key={goal.id} className="space-y-2">
                  {renderGoalProgress(goal)}
                  {(goal.currentAmount / goal.targetAmount) * 100 === 100 && (
                    <div className="flex items-center gap-2">
                      <Checkbox checked={true} disabled className="cursor-default" />
                      <span className="text-xs text-green-400 font-semibold">Completed!</span>
                    </div>
                  )}
                </div>
              ))}
            </Card>
          </div>

          {/* Long-term Goals */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">📊</span>
              <h3 className="text-lg font-bold text-white">Long-term Goals</h3>
            </div>
            <Card className="bg-slate-700/50 border-slate-600 p-4 space-y-4">
              {(longTermGoals.length > 0 ? longTermGoals : defaultLongTermGoals).map((goal) => (
                <div key={goal.id} className="space-y-2">
                  {renderGoalProgress(goal)}
                  {(goal.currentAmount / goal.targetAmount) * 100 === 100 && (
                    <div className="flex items-center gap-2">
                      <Checkbox checked={true} disabled className="cursor-default" />
                      <span className="text-xs text-green-400 font-semibold">Completed!</span>
                    </div>
                  )}
                </div>
              ))}
            </Card>
          </div>

          {/* Achievement Status */}
          <Card className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30 p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold text-white mb-1">Achievement Progress</p>
                <p className="text-xs text-slate-400">{player.achievements.length} achievements unlocked</p>
              </div>
              <div className="text-2xl font-bold text-blue-400">{player.achievements.length}</div>
            </div>
          </Card>

          {/* Tips */}
          <Card className="bg-slate-700/30 border-slate-600 p-3">
            <p className="text-xs text-slate-400">
              💡 Complete decisions and daily tasks to progress toward your goals. Each achievement unlocks new opportunities!
            </p>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
