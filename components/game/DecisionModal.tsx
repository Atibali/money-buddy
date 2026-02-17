'use client';

import { useGameStore } from '@/lib/gameStore';
import { getNPCById } from '@/lib/gameEngine';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function DecisionModal() {
  const currentDecision = useGameStore((state) => state.currentDecision);
  const currentNPC = useGameStore((state) => state.currentNPC);
  const setCurrentDecision = useGameStore((state) => state.setCurrentDecision);
  const handleDecision = useGameStore((state) => state.handleDecision);
  const showNotif = useGameStore((state) => state.showNotif);

  const npc = currentNPC ? getNPCById(currentNPC) : null;

  const handleChoice = (optionId: string) => {
    if (!currentDecision) return;
    handleDecision(currentDecision.id, optionId);
    
    // Find the consequences to show
    const option = currentDecision.options.find((o) => o.id === optionId);
    if (option) {
      showNotif(option.consequences.message, 'success');
    }
    
    setCurrentDecision(undefined);
  };

  const handleClose = () => {
    setCurrentDecision(undefined);
  };

  if (!currentDecision) return null;

  return (
    <Dialog open={!!currentDecision} onOpenChange={handleClose}>
      <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-4">
            {npc && <span className="text-3xl">{npc.icon}</span>}
            <div>
              <DialogTitle className="text-xl text-white">
                {npc ? `${npc.name} - ${npc.title}` : 'Decision'}
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                {currentDecision.category}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {npc && (
          <p className="text-sm text-slate-300 italic mb-4 p-3 bg-slate-700/50 rounded">
            "{npc.dialogue}"
          </p>
        )}

        <div className="space-y-4 my-6">
          <p className="text-white font-semibold">{currentDecision.title}</p>
          <p className="text-slate-300">{currentDecision.description}</p>
        </div>

        <div className="space-y-3">
          {currentDecision.options.map((option) => (
            <Card
              key={option.id}
              className="bg-slate-700/50 border-slate-600 p-4 cursor-pointer hover:bg-slate-700 transition-all hover:border-slate-500"
              onClick={() => handleChoice(option.id)}
            >
              <Button
                variant="ghost"
                className="w-full justify-start text-left h-auto p-0"
              >
                <div className="flex-1">
                  <p className="text-white font-medium mb-2">{option.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {option.consequences.cash !== undefined && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        (option.consequences.cash || 0) > 0 
                          ? 'bg-green-500/20 text-green-300' 
                          : 'bg-red-500/20 text-red-300'
                      }`}>
                        ${option.consequences.cash}
                      </span>
                    )}
                    {option.consequences.knowledge !== undefined && option.consequences.knowledge > 0 && (
                      <span className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300">
                        +{option.consequences.knowledge} Knowledge
                      </span>
                    )}
                    {option.consequences.happiness !== undefined && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        (option.consequences.happiness || 0) > 0 
                          ? 'bg-yellow-500/20 text-yellow-300' 
                          : 'bg-red-500/20 text-red-300'
                      }`}>
                        Happiness {(option.consequences.happiness || 0) > 0 ? '+' : ''}{option.consequences.happiness}
                      </span>
                    )}
                    {option.consequences.xp !== undefined && (
                      <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-300">
                        +{option.consequences.xp} XP
                      </span>
                    )}
                  </div>
                </div>
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleClose}
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
