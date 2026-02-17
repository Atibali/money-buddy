'use client';

import { useState } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { GameHeader } from '@/components/game/GameHeader';
import { CampusMap } from '@/components/game/CampusMap';
import { GameFooter } from '@/components/game/GameFooter';
import { DecisionModal } from '@/components/game/DecisionModal';
import { DashboardModal } from '@/components/game/DashboardModal';
import { SkillTreeModal } from '@/components/game/SkillTreeModal';
import { GoalsModal } from '@/components/game/GoalsModal';
import { GameNotification } from '@/components/game/GameNotification';
import { TutorialModal } from '@/components/game/TutorialModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

export default function Home() {
  const gameStarted = useGameStore((state) => state.gameStarted);
  const startGame = useGameStore((state) => state.startGame);
  const [playerName, setPlayerName] = useState('');
  const [showTutorial, setShowTutorial] = useState(false);

  const handleStartGame = () => {
    if (playerName.trim()) {
      startGame(playerName);
    }
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <TutorialModal open={showTutorial} onClose={() => setShowTutorial(false)} />
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4 animate-bounce">💰</div>
            <h1 className="text-4xl font-bold text-white mb-2">Money Buddy</h1>
            <p className="text-slate-400">Learn financial literacy through an interactive campus adventure</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Enter your name</label>
              <Input
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleStartGame()}
                placeholder="Your name..."
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-500 focus:ring-green-500"
              />
            </div>

            <Button
              onClick={handleStartGame}
              disabled={!playerName.trim()}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2 disabled:opacity-50 transition-all"
            >
              Start Game
            </Button>

            <Button
              onClick={() => setShowTutorial(true)}
              variant="outline"
              className="w-full border-slate-600 text-white hover:bg-slate-700"
            >
              Learn How to Play
            </Button>
          </div>

          {/* Game Info */}
          <div className="mt-8 pt-8 border-t border-slate-700 space-y-4">
            <div>
              <h3 className="font-semibold text-white mb-2">How to Play</h3>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>✓ Explore campus buildings and meet NPCs</li>
                <li>✓ Make financial decisions and learn consequences</li>
                <li>✓ Manage your cash, savings, and knowledge</li>
                <li>✓ Level up and unlock new skills</li>
                <li>✓ Achieve goals and unlock achievements</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Stat Types</h3>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>💵 <strong>Cash</strong>: Available spending money</li>
                <li>🏦 <strong>Savings</strong>: Long-term financial security</li>
                <li>🧠 <strong>Knowledge</strong>: Financial literacy level</li>
                <li>😊 <strong>Happiness</strong>: Your overall well-being</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <GameHeader />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <CampusMap />
      </main>

      {/* Footer */}
      <GameFooter />

      {/* Modals */}
      <DecisionModal />
      <DashboardModal />
      <SkillTreeModal />
      <GoalsModal />

      {/* Notifications */}
      <GameNotification />
    </div>
  );
}
