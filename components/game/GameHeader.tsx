'use client';

import { useGameStore } from '@/lib/gameStore';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function GameHeader() {
  const player = useGameStore((state) => state.player);

  const stats = [
    { label: 'Cash', value: `$${player.cash}`, icon: '💵', color: 'from-green-500 to-green-600' },
    { label: 'Savings', value: `$${player.savings}`, icon: '🏦', color: 'from-blue-500 to-blue-600' },
    { label: 'Knowledge', value: `${player.knowledge}`, icon: '🧠', color: 'from-purple-500 to-purple-600' },
    { label: 'Happiness', value: `${player.happiness}%`, icon: '😊', color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <div className="w-full bg-gradient-to-r from-slate-800 via-slate-750 to-slate-800 border-b border-slate-700 p-4 shadow-lg">
      <div className="max-w-7xl mx-auto">
        {/* Title Row */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">💰 Money Buddy</h1>
            <p className="text-sm text-slate-400">Day {player.day} • Level {player.level}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-white">{player.name}</p>
            <p className="text-sm text-slate-400">Score: {player.score}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <TooltipProvider>
            {stats.map((stat) => (
              <Tooltip key={stat.label}>
                <TooltipTrigger asChild>
                  <Card className={`bg-gradient-to-br ${stat.color} border-0 p-3 cursor-help hover:shadow-lg transition-all`}>
                    <div className="text-white text-center">
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <div className="text-xs font-medium opacity-90">{stat.label}</div>
                      <div className="text-lg font-bold">{stat.value}</div>
                    </div>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{stat.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-green-500 to-blue-500 h-full transition-all duration-300"
            style={{
              width: `${(player.xp / player.xpToNextLevel) * 100}%`,
            }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">
          XP: {player.xp}/{player.xpToNextLevel}
        </p>
      </div>
    </div>
  );
}
