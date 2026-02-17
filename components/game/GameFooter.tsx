'use client';

import { useGameStore } from '@/lib/gameStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function GameFooter() {
  const player = useGameStore((state) => state.player);
  const advanceDay = useGameStore((state) => state.advanceDay);
  const toggleDashboard = useGameStore((state) => state.toggleDashboard);
  const toggleSkillTree = useGameStore((state) => state.toggleSkillTree);
  const toggleGoals = useGameStore((state) => state.toggleGoals);
  const showNotif = useGameStore((state) => state.showNotif);

  const actions = [
    {
      label: 'Dashboard',
      icon: '📊',
      onClick: () => {
        toggleDashboard();
        showNotif('Opening financial dashboard...', 'info');
      },
    },
    {
      label: 'Jobs',
      icon: '💼',
      onClick: () => {
        showNotif('Check available part-time jobs at the Student Center', 'info');
      },
    },
    {
      label: 'Learn',
      icon: '📚',
      onClick: () => {
        showNotif('Head to the Library to expand your financial knowledge', 'info');
      },
    },
    {
      label: 'Goals',
      icon: '🎯',
      onClick: () => {
        toggleGoals();
        showNotif('Opening your financial goals...', 'info');
      },
    },
    {
      label: 'Skills',
      icon: '⭐',
      onClick: () => {
        toggleSkillTree();
        showNotif('Opening skill tree...', 'info');
      },
    },
  ];

  const handleNextDay = () => {
    if (player.energy < 20) {
      showNotif('You are too tired! Rest first.', 'warning');
      return;
    }
    advanceDay();
    showNotif(`Advanced to Day ${player.day + 1}. Good luck!`, 'success');
  };

  // Format current time
  const hour = Math.floor((player.day * 24) % 24);
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;

  return (
    <div className="w-full bg-gradient-to-r from-slate-800 via-slate-750 to-slate-800 border-t border-slate-700 p-4 shadow-lg mt-8">
      <div className="max-w-7xl mx-auto">
        {/* Game Time Display */}
        <div className="flex justify-between items-center mb-4">
          <Card className="bg-slate-700/50 border-slate-600 px-4 py-2">
            <p className="text-sm text-slate-300">
              <span className="font-semibold">Day {player.day}</span> • {displayHour}:{Math.floor((player.day * 60) % 60).toString().padStart(2, '0')} {period}
            </p>
          </Card>
          <Card className="bg-slate-700/50 border-slate-600 px-4 py-2">
            <p className="text-sm text-slate-300">
              Energy: <span className={`font-semibold ${player.energy < 30 ? 'text-red-400' : 'text-green-400'}`}>{player.energy}%</span>
            </p>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-4">
          {actions.map((action) => (
            <Button
              key={action.label}
              onClick={action.onClick}
              variant="outline"
              className="h-auto py-2 flex flex-col items-center gap-1 hover:bg-slate-700 text-white border-slate-600"
            >
              <span className="text-xl">{action.icon}</span>
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
          <Button
            onClick={handleNextDay}
            className="col-span-2 md:col-span-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold h-auto py-2 flex flex-col items-center gap-1"
          >
            <span className="text-xl">⏭️</span>
            <span className="text-xs">Next Day</span>
          </Button>
        </div>

        {/* Tips */}
        <Card className="bg-slate-700/30 border-slate-600 p-3 text-center">
          <p className="text-xs text-slate-400">
            💡 Tip: Manage your energy wisely and make smart financial decisions to improve your score!
          </p>
        </Card>
      </div>
    </div>
  );
}
