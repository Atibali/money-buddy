// Game Types and Interfaces

export interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  xpRequired: number;
  currentXp: number;
  icon: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockedAt?: number;
  icon: string;
  points: number;
}

export interface GoalItem {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  type: 'short-term' | 'long-term';
  category: string;
  completed: boolean;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: string;
  date: number;
  recurring: boolean;
}

export interface Investment {
  id: string;
  name: string;
  amount: number;
  returnPercentage: number;
  date: number;
}

export interface Inventory {
  investments: Investment[];
  expenses: Expense[];
  assets: string[];
  liabilities: string[];
}

export interface Player {
  name: string;
  cash: number;
  savings: number;
  knowledge: number;
  happiness: number;
  energy: number;
  health: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  day: number;
  score: number;
  reputation: number;
  skills: Record<string, Skill>;
  inventory: Inventory;
  achievements: Achievement[];
  goals: GoalItem[];
}

export interface Decision {
  id: string;
  buildingId?: string;
  npcId?: string;
  title: string;
  description: string;
  options: DecisionOption[];
  category: string;
}

export interface DecisionOption {
  id: string;
  text: string;
  consequences: {
    cash?: number;
    savings?: number;
    knowledge?: number;
    happiness?: number;
    energy?: number;
    health?: number;
    xp?: number;
    reputation?: number;
    message: string;
  };
}

export interface Building {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  position: { x: number; y: number };
  questIds: string[];
}

export interface NPC {
  id: string;
  name: string;
  title: string;
  buildingId: string;
  icon: string;
  dialogue: string;
  questId?: string;
}

export interface GameStats {
  totalDecisions: number;
  correctDecisions: number;
  achievementCount: number;
  highestScore: number;
  gamesPlayed: number;
}

export interface GameState {
  player: Player;
  currentDay: number;
  currentBuilding?: string;
  currentNPC?: string;
  currentDecision?: Decision;
  gameStarted: boolean;
  gamePaused: boolean;
  showDashboard: boolean;
  showSkillTree: boolean;
  showGoals: boolean;
  showNotification: boolean;
  notificationMessage: string;
  notificationType: 'success' | 'error' | 'warning' | 'info';
}
