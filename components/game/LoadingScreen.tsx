'use client';

import { Card } from '@/components/ui/card';

export function LoadingScreen({ message = 'Welcome to Money Buddy!' }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center z-50">
      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="text-6xl mb-4 animate-bounce">💰</div>
          <h2 className="text-2xl font-bold text-white mb-2">Money Buddy</h2>
          <p className="text-slate-400">{message}</p>
        </div>

        {/* Animated progress bar */}
        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 via-blue-500 to-green-500 h-full w-full animate-pulse" />
        </div>

        <p className="text-xs text-slate-500 mt-4">Initializing game...</p>
      </Card>
    </div>
  );
}
