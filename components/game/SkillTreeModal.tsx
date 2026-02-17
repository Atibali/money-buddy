'use client';

import { useGameStore } from '@/lib/gameStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function SkillTreeModal() {
  const player = useGameStore((state) => state.player);
  const showSkillTree = useGameStore((state) => state.showSkillTree);
  const toggleSkillTree = useGameStore((state) => state.toggleSkillTree);
  const updateSkill = useGameStore((state) => state.updateSkill);
  const showNotif = useGameStore((state) => state.showNotif);

  const handleInvestSkill = (skillId: string) => {
    const skill = player.skills[skillId];
    if (!skill) return;

    if (player.level < (skill.level + 1) * 5) {
      showNotif(`You need to reach level ${(skill.level + 1) * 5} to upgrade this skill`, 'warning');
      return;
    }

    if (skill.level < skill.maxLevel) {
      updateSkill(skillId, {
        level: skill.level + 1,
        currentXp: 0,
      });
      showNotif(`${skill.name} upgraded to level ${skill.level + 1}!`, 'success');
    }
  };

  return (
    <Dialog open={showSkillTree} onOpenChange={toggleSkillTree}>
      <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white">⭐ Skill Tree</DialogTitle>
          <DialogDescription className="text-slate-400">
            Invest in financial skills to improve your game
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(player.skills).map((skill) => (
            <Card key={skill.id} className="bg-gradient-to-br from-slate-700 to-slate-800 border-slate-600 p-4">
              <div className="mb-3">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-lg font-bold text-white">
                      {skill.icon} {skill.name}
                    </p>
                    <p className="text-xs text-slate-400">{skill.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-400">
                      {skill.level}/{skill.maxLevel}
                    </p>
                  </div>
                </div>
              </div>

              {/* XP Progress */}
              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-400">Progress</span>
                  <span className="text-xs text-slate-400">
                    {skill.currentXp}/{skill.xpRequired}
                  </span>
                </div>
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all"
                    style={{
                      width: `${(skill.currentXp / skill.xpRequired) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Skill Benefits */}
              <div className="mb-3 p-2 bg-slate-600/50 rounded text-xs text-slate-300">
                <p className="font-semibold mb-1">Benefits:</p>
                <ul className="space-y-1 text-slate-400">
                  <li>• Better financial decisions</li>
                  <li>• More XP from events</li>
                  <li>• Unlock better opportunities</li>
                </ul>
              </div>

              {/* Upgrade Button */}
              <Button
                onClick={() => handleInvestSkill(skill.id)}
                disabled={skill.level >= skill.maxLevel}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white disabled:opacity-50"
              >
                {skill.level >= skill.maxLevel ? 'Maxed Out' : `Upgrade (Req: Lvl ${(skill.level + 1) * 5})`}
              </Button>
            </Card>
          ))}
        </div>

        {/* Skill Tree Info */}
        <Card className="bg-slate-700/30 border-slate-600 p-3">
          <p className="text-xs text-slate-400">
            💡 Complete financial tasks to gain XP and unlock new skills. Higher level skills unlock better opportunities!
          </p>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
