'use client';

import { useState } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { BUILDINGS, getNPCsByBuilding, getDecisionById } from '@/lib/gameEngine';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function CampusMap() {
  const setCurrentBuilding = useGameStore((state) => state.setCurrentBuilding);
  const setCurrentNPC = useGameStore((state) => state.setCurrentNPC);
  const setCurrentDecision = useGameStore((state) => state.setCurrentDecision);
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);

  const buildingList = Object.values(BUILDINGS);

  const handleBuildingClick = (buildingId: string) => {
    setCurrentBuilding(buildingId);
    // Get a random NPC from this building or trigger a random decision
    const npcs = getNPCsByBuilding(buildingId);
    if (npcs.length > 0) {
      const randomNpc = npcs[Math.floor(Math.random() * npcs.length)];
      setCurrentNPC(randomNpc.id);
      if (randomNpc.questId) {
        const decision = getDecisionById(randomNpc.questId);
        if (decision) {
          setCurrentDecision(decision);
        }
      }
      return;
    }

    // Fallback: some buildings have quests but no NPCs.
    const building = BUILDINGS[buildingId];
    if (!building?.questIds?.length) {
      return;
    }

    const randomQuestId = building.questIds[Math.floor(Math.random() * building.questIds.length)];
    const decision = getDecisionById(randomQuestId);
    if (decision) {
      setCurrentNPC(undefined);
      setCurrentDecision(decision);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Campus Map</h2>
        <p className="text-slate-400">Click on buildings to explore and meet NPCs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective">
        {buildingList.map((building) => (
          <div
            key={building.id}
            onMouseEnter={() => setHoveredBuilding(building.id)}
            onMouseLeave={() => setHoveredBuilding(null)}
          >
            <Card
              onClick={() => handleBuildingClick(building.id)}
              className={`
                bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-6 cursor-pointer
                transition-all duration-300 transform hover:scale-105 hover:shadow-2xl
                ${hoveredBuilding === building.id ? 'ring-2 ring-offset-2 ring-offset-slate-900' : ''}
              `}
              style={{
                borderColor: building.color,
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-6xl mb-4">{building.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{building.name}</h3>
                <p className="text-sm text-slate-400 mb-4">{building.description}</p>
                <Button
                  size="sm"
                  className="mt-2 w-full"
                  style={{
                    backgroundColor: building.color,
                  }}
                >
                  Enter
                </Button>
              </div>

              {/* NPCs in building */}
              {hoveredBuilding === building.id && (
                <div className="mt-4 pt-4 border-t border-slate-700">
                  <p className="text-xs font-semibold text-slate-400 mb-2">People here:</p>
                  <div className="space-y-2">
                    {getNPCsByBuilding(building.id).map((npc) => (
                      <div
                        key={npc.id}
                        className="flex items-center gap-2 text-sm text-slate-300 bg-slate-700/50 p-2 rounded"
                      >
                        <span>{npc.icon}</span>
                        <div>
                          <p className="font-medium">{npc.name}</p>
                          <p className="text-xs text-slate-400">{npc.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        ))}
      </div>

      {/* Campus Info */}
      <Card className="bg-gradient-to-r from-slate-800 to-slate-900 border-slate-700 p-6 mt-8">
        <h3 className="text-lg font-bold text-white mb-3">Campus Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-300">
          <div>
            <p className="font-semibold text-white mb-1">📚 Library</p>
            <p className="text-slate-400">Improve your financial knowledge through studying</p>
          </div>
          <div>
            <p className="font-semibold text-white mb-1">🏦 Bank</p>
            <p className="text-slate-400">Learn about investments and savings strategies</p>
          </div>
          <div>
            <p className="font-semibold text-white mb-1">🛒 Market</p>
            <p className="text-slate-400">Practice smart shopping and budgeting decisions</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
