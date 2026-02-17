'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

interface Achievement {
  id: string;
  name: string;
  icon: string;
  points: number;
}

export function AchievementPopup({ achievement, onClose }: { achievement?: Achievement; onClose: () => void }) {
  const [isVisible, setIsVisible] = useState(!!achievement);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 500);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!achievement || !isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-40 animate-slide-up">
      <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 border-yellow-300 p-4 shadow-2xl max-w-xs">
        <div className="flex items-center gap-4">
          <div className="text-4xl">{achievement.icon}</div>
          <div className="flex-1">
            <p className="font-bold text-white text-lg">Achievement Unlocked!</p>
            <p className="text-white font-semibold">{achievement.name}</p>
            <p className="text-sm text-yellow-100">+{achievement.points} Points</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
