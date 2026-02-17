'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { Card } from '@/components/ui/card';

export function GameNotification() {
  const showNotification = useGameStore((state) => state.showNotification);
  const notificationMessage = useGameStore((state) => state.notificationMessage);
  const notificationType = useGameStore((state) => state.notificationType);
  const hideNotif = useGameStore((state) => state.hideNotif);

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        hideNotif();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification, hideNotif]);

  if (!showNotification) return null;

  const colors = {
    success: 'from-green-500 to-green-600 border-green-400',
    error: 'from-red-500 to-red-600 border-red-400',
    warning: 'from-yellow-500 to-yellow-600 border-yellow-400',
    info: 'from-blue-500 to-blue-600 border-blue-400',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in fade-in slide-in-from-bottom-2">
      <Card className={`bg-gradient-to-r ${colors[notificationType]} border-2 p-4 text-white shadow-lg`}>
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold">{icons[notificationType]}</span>
          <p className="font-medium">{notificationMessage}</p>
        </div>
      </Card>
    </div>
  );
}
