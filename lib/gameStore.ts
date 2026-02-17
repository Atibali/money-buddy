import { create } from 'zustand';
import { GameState, Player, Decision, Skill, Achievement } from './types';

const initialPlayer: Player = {
  name: 'Player',
  cash: 1000,
  savings: 500,
  knowledge: 0,
  happiness: 75,
  energy: 100,
  health: 100,
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  day: 1,
  score: 0,
  reputation: 0,
  skills: {
    budgeting: {
      id: 'budgeting',
      name: 'Budgeting',
      description: 'Manage your money wisely',
      level: 0,
      maxLevel: 5,
      xpRequired: 50,
      currentXp: 0,
      icon: '📊',
    },
    investing: {
      id: 'investing',
      name: 'Investing',
      description: 'Make your money work for you',
      level: 0,
      maxLevel: 5,
      xpRequired: 75,
      currentXp: 0,
      icon: '📈',
    },
    negotiation: {
      id: 'negotiation',
      name: 'Negotiation',
      description: 'Get better deals',
      level: 0,
      maxLevel: 5,
      xpRequired: 60,
      currentXp: 0,
      icon: '🤝',
    },
  },
  inventory: {
    investments: [],
    expenses: [],
    assets: [],
    liabilities: [],
  },
  achievements: [],
  goals: [],
};

const initialState: GameState = {
  player: initialPlayer,
  currentDay: 1,
  gameStarted: false,
  gamePaused: false,
  showDashboard: false,
  showSkillTree: false,
  showGoals: false,
  showNotification: false,
  notificationMessage: '',
  notificationType: 'info',
};

interface GameStoreState extends GameState {
  startGame: (playerName: string) => void;
  advanceDay: () => void;
  updatePlayerStats: (updates: Partial<Player>) => void;
  gainXP: (amount: number) => void;
  addCash: (amount: number) => void;
  addSavings: (amount: number) => void;
  handleDecision: (decisionId: string, optionId: string) => void;
  unlockAchievement: (achievement: Achievement) => void;
  updateSkill: (skillId: string, updates: Partial<Skill>) => void;
  setCurrentBuilding: (buildingId?: string) => void;
  setCurrentNPC: (npcId?: string) => void;
  setCurrentDecision: (decision?: Decision) => void;
  toggleDashboard: () => void;
  toggleSkillTree: () => void;
  toggleGoals: () => void;
  showNotif: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
  hideNotif: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStoreState>((set) => ({
  ...initialState,

  startGame: (playerName) => {
    set((state) => ({
      ...state,
      gameStarted: true,
      player: {
        ...state.player,
        name: playerName,
      },
    }));
  },

  advanceDay: () => {
    set((state) => {
      const newDay = state.player.day + 1;
      // Regenerate some energy and health each day
      return {
        ...state,
        currentDay: newDay,
        player: {
          ...state.player,
          day: newDay,
          energy: Math.min(100, state.player.energy + 30),
          health: Math.min(100, state.player.health + 10),
          happiness: Math.max(0, state.player.happiness - 5), // Slight decrease over time
        },
      };
    });
  },

  updatePlayerStats: (updates) => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        ...updates,
      },
    }));
  },

  gainXP: (amount) => {
    set((state) => {
      let newXp = state.player.xp + amount;
      let newLevel = state.player.level;
      let newXpToNextLevel = state.player.xpToNextLevel;

      // Level up logic
      if (newXp >= newXpToNextLevel) {
        newLevel += 1;
        newXp -= newXpToNextLevel;
        newXpToNextLevel = Math.floor(newXpToNextLevel * 1.1); // Increase XP requirement
      }

      return {
        ...state,
        player: {
          ...state.player,
          xp: newXp,
          level: newLevel,
          xpToNextLevel: newXpToNextLevel,
          score: state.player.score + amount,
        },
      };
    });
  },

  addCash: (amount) => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        cash: Math.max(0, state.player.cash + amount),
      },
    }));
  },

  addSavings: (amount) => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        savings: Math.max(0, state.player.savings + amount),
      },
    }));
  },

  handleDecision: (decisionId, optionId) => {
    set((state) => {
      if (!state.currentDecision) return state;

      const option = state.currentDecision.options.find((o) => o.id === optionId);
      if (!option) return state;

      const { consequences } = option;
      let updatedPlayer = { ...state.player };
      const now = Date.now();
      const cashChange = consequences.cash ?? 0;
      const decisionTitle = state.currentDecision.title;
      const decisionCategory = state.currentDecision.category;
      const inventory = {
        ...updatedPlayer.inventory,
        expenses: [...updatedPlayer.inventory.expenses],
        investments: [...updatedPlayer.inventory.investments],
        assets: [...updatedPlayer.inventory.assets],
        liabilities: [...updatedPlayer.inventory.liabilities],
      };

      // Apply all consequences
      if (consequences.cash) updatedPlayer.cash = Math.max(0, updatedPlayer.cash + consequences.cash);
      if (consequences.savings) updatedPlayer.savings = Math.max(0, updatedPlayer.savings + consequences.savings);
      if (consequences.knowledge) updatedPlayer.knowledge = Math.min(100, updatedPlayer.knowledge + (consequences.knowledge || 0));
      if (consequences.happiness) updatedPlayer.happiness = Math.max(0, Math.min(100, updatedPlayer.happiness + (consequences.happiness || 0)));
      if (consequences.energy) updatedPlayer.energy = Math.max(0, Math.min(100, updatedPlayer.energy + (consequences.energy || 0)));
      if (consequences.health) updatedPlayer.health = Math.max(0, Math.min(100, updatedPlayer.health + (consequences.health || 0)));
      if (consequences.reputation) updatedPlayer.reputation = updatedPlayer.reputation + (consequences.reputation || 0);

      // Gain XP for making a decision
      const xpGain = consequences.xp || 10;
      let newXp = updatedPlayer.xp + xpGain;
      let newLevel = updatedPlayer.level;
      let newXpToNextLevel = updatedPlayer.xpToNextLevel;

      if (newXp >= newXpToNextLevel) {
        newLevel += 1;
        newXp -= newXpToNextLevel;
        newXpToNextLevel = Math.floor(newXpToNextLevel * 1.1);
      }

      updatedPlayer.xp = newXp;
      updatedPlayer.level = newLevel;
      updatedPlayer.xpToNextLevel = newXpToNextLevel;
      updatedPlayer.score = updatedPlayer.score + (consequences.xp || 10);

      // Feed Financial Dashboard data (expenses, investments, assets/liabilities).
      if (cashChange < 0) {
        inventory.expenses.push({
          id: `${decisionId}_${optionId}_${now}`,
          name: decisionTitle,
          amount: Math.abs(cashChange),
          category: decisionCategory,
          date: now,
          recurring: decisionCategory === 'housing',
        });
      }

      if (decisionCategory === 'investment' && cashChange < 0) {
        const returnPercentage = consequences.savings
          ? Math.max(1, Math.round((consequences.savings / Math.abs(cashChange)) * 100))
          : 5;
        inventory.investments.push({
          id: `inv_${decisionId}_${optionId}_${now}`,
          name: decisionTitle,
          amount: Math.abs(cashChange),
          returnPercentage,
          date: now,
        });

        if (!inventory.assets.includes('Investment Portfolio')) {
          inventory.assets.push('Investment Portfolio');
        }
      }

      if (decisionCategory === 'income' && cashChange > 0 && !inventory.assets.includes('Part-time Income Stream')) {
        inventory.assets.push('Part-time Income Stream');
      }

      if (decisionCategory === 'housing' && cashChange < 0 && !inventory.liabilities.includes('Monthly Housing Cost')) {
        inventory.liabilities.push('Monthly Housing Cost');
      }

      updatedPlayer.inventory = inventory;

      return {
        ...state,
        player: updatedPlayer,
        currentDecision: undefined,
      };
    });
  },

  unlockAchievement: (achievement) => {
    set((state) => {
      const exists = state.player.achievements.some((a) => a.id === achievement.id);
      if (exists) return state;

      return {
        ...state,
        player: {
          ...state.player,
          achievements: [...state.player.achievements, { ...achievement, unlockedAt: Date.now() }],
          score: state.player.score + achievement.points,
        },
      };
    });
  },

  updateSkill: (skillId, updates) => {
    set((state) => ({
      ...state,
      player: {
        ...state.player,
        skills: {
          ...state.player.skills,
          [skillId]: {
            ...state.player.skills[skillId],
            ...updates,
          },
        },
      },
    }));
  },

  setCurrentBuilding: (buildingId) => {
    set((state) => ({
      ...state,
      currentBuilding: buildingId,
    }));
  },

  setCurrentNPC: (npcId) => {
    set((state) => ({
      ...state,
      currentNPC: npcId,
    }));
  },

  setCurrentDecision: (decision) => {
    set((state) => ({
      ...state,
      currentDecision: decision,
    }));
  },

  toggleDashboard: () => {
    set((state) => ({
      ...state,
      showDashboard: !state.showDashboard,
    }));
  },

  toggleSkillTree: () => {
    set((state) => ({
      ...state,
      showSkillTree: !state.showSkillTree,
    }));
  },

  toggleGoals: () => {
    set((state) => ({
      ...state,
      showGoals: !state.showGoals,
    }));
  },

  showNotif: (message, type) => {
    set((state) => ({
      ...state,
      showNotification: true,
      notificationMessage: message,
      notificationType: type,
    }));
  },

  hideNotif: () => {
    set((state) => ({
      ...state,
      showNotification: false,
    }));
  },

  resetGame: () => {
    set(initialState);
  },
}));
