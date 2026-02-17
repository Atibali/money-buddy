'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function TutorialModal({ open = true, onClose }: { open?: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to Money Buddy!',
      icon: '💰',
      description: 'Learn financial literacy through interactive decisions and building management. Your goal is to make smart financial choices and improve your net worth!',
      tips: ['Explore all campus buildings', 'Talk to NPCs for advice', 'Make strategic decisions'],
    },
    {
      title: 'Understanding Your Stats',
      icon: '📊',
      description: 'Monitor four key stats that affect your game:',
      stats: [
        { label: 'Cash', icon: '💵', desc: 'Available spending money' },
        { label: 'Savings', icon: '🏦', desc: 'Long-term financial security' },
        { label: 'Knowledge', icon: '🧠', desc: 'Financial literacy level' },
        { label: 'Happiness', icon: '😊', desc: 'Your overall well-being' },
      ],
    },
    {
      title: 'Campus Buildings',
      icon: '🏫',
      description: 'Each building offers unique opportunities:',
      buildings: [
        { name: 'Library', icon: '📚', desc: 'Study to gain knowledge' },
        { name: 'Bank', icon: '🏦', desc: 'Learn about investments' },
        { name: 'Market', icon: '🛒', desc: 'Practice smart shopping' },
        { name: 'Hostel', icon: '🏠', desc: 'Manage housing costs' },
        { name: 'Wellness', icon: '🏋️', desc: 'Health and fitness' },
        { name: 'Student Center', icon: '👥', desc: 'Find part-time jobs' },
      ],
    },
    {
      title: 'Making Decisions',
      icon: '🎯',
      description: 'Each interaction presents decisions with real consequences. Consider the outcome before choosing:',
      features: [
        'Decisions affect your cash, savings, and knowledge',
        'Each choice gives XP for leveling up',
        'Good decisions unlock achievements',
        'Learn from NPCs to make better choices',
      ],
    },
    {
      title: 'Leveling & Skills',
      icon: '⭐',
      description: 'Gain XP through decisions and level up to unlock new skills:',
      features: [
        'Budgeting - Manage money effectively',
        'Investing - Grow your wealth',
        'Negotiation - Get better deals',
        'Higher levels unlock better opportunities',
      ],
    },
    {
      title: 'Track Your Goals',
      icon: '🎯',
      description: 'Set and track financial goals to stay motivated:',
      features: [
        'Short-term goals (quick wins)',
        'Long-term goals (long-term wealth)',
        'Achievements unlock bonus features',
        'Monitor your progress in the Dashboard',
      ],
    },
    {
      title: 'Let\'s Get Started!',
      icon: '🚀',
      description: 'You\'re ready to begin your financial journey. Make wise decisions, build your wealth, and become a Money Buddy master!',
      tips: ['Check your Dashboard regularly', 'Balance income and spending', 'Invest in your education', 'Have fun and learn!'],
    },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl text-white">
            <span className="text-3xl">{current.icon}</span>
            {current.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 my-4">
          <p className="text-slate-300">{current.description}</p>

          {/* Stats Display */}
          {current.stats && (
            <div className="grid grid-cols-2 gap-2">
              {current.stats.map((stat) => (
                <Card key={stat.label} className="bg-slate-700/50 border-slate-600 p-3">
                  <p className="text-xl mb-1">{stat.icon}</p>
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="text-xs text-slate-400">{stat.desc}</p>
                </Card>
              ))}
            </div>
          )}

          {/* Buildings Display */}
          {current.buildings && (
            <div className="grid grid-cols-2 gap-2">
              {current.buildings.map((building) => (
                <Card key={building.name} className="bg-slate-700/50 border-slate-600 p-3">
                  <p className="text-xl mb-1">{building.icon}</p>
                  <p className="text-sm font-semibold text-white">{building.name}</p>
                  <p className="text-xs text-slate-400">{building.desc}</p>
                </Card>
              ))}
            </div>
          )}

          {/* Features/Tips List */}
          {(current.tips || current.features) && (
            <Card className="bg-slate-700/50 border-slate-600 p-4">
              <ul className="space-y-2">
                {(current.tips || current.features)!.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        {/* Progress indicator */}
        <div className="flex gap-1 my-4">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 flex-1 rounded-full transition-all ${
                idx <= step ? 'bg-green-500' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="border-slate-600 text-white hover:bg-slate-700"
          >
            Back
          </Button>
          <div className="flex-1" />
          <Button
            variant="outline"
            onClick={onClose}
            className="border-slate-600 text-white hover:bg-slate-700"
          >
            Skip Tutorial
          </Button>
          {!isLast ? (
            <Button
              onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={onClose}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
            >
              Start Game
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
