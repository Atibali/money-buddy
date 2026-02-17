import { Decision, Building, NPC, Achievement } from './types';

// Buildings Data
export const BUILDINGS: Record<string, Building> = {
  library: {
    id: 'library',
    name: 'Library',
    description: 'Expand your financial knowledge here',
    icon: '📚',
    color: '#4CAF50',
    position: { x: 0, y: 0 },
    questIds: ['study_hard', 'research_investment'],
  },
  bank: {
    id: 'bank',
    name: 'Bank',
    description: 'Manage your savings and investments',
    icon: '🏦',
    color: '#2196F3',
    position: { x: 1, y: 0 },
    questIds: ['open_account', 'invest_wisely'],
  },
  market: {
    id: 'market',
    name: 'Market',
    description: 'Buy what you need without overspending',
    icon: '🛒',
    color: '#FF9800',
    position: { x: 2, y: 0 },
    questIds: ['smart_shopping', 'bargain_hunting'],
  },
  hostel: {
    id: 'hostel',
    name: 'Hostel',
    description: 'Your home away from home',
    icon: '🏠',
    color: '#F44336',
    position: { x: 0, y: 1 },
    questIds: ['find_roommate', 'negotiate_rent'],
  },
  wellness: {
    id: 'wellness',
    name: 'Wellness Center',
    description: 'Take care of your health',
    icon: '🏋️',
    color: '#9C27B0',
    position: { x: 1, y: 1 },
    questIds: ['gym_membership', 'healthy_choices'],
  },
  student_center: {
    id: 'student_center',
    name: 'Student Center',
    description: 'Earn money through part-time work',
    icon: '👥',
    color: '#00BCD4',
    position: { x: 2, y: 1 },
    questIds: ['find_job', 'earn_extra'],
  },
};

// NPCs Data
export const NPCS: Record<string, NPC> = {
  alex_banker: {
    id: 'alex_banker',
    name: 'Alex',
    title: 'Bank Manager',
    buildingId: 'bank',
    icon: '👨‍💼',
    dialogue: 'Welcome! Looking to grow your wealth? I can help you start an investment portfolio.',
    questId: 'invest_wisely',
  },
  maya_librarian: {
    id: 'maya_librarian',
    name: 'Maya',
    title: 'Librarian',
    buildingId: 'library',
    icon: '👩‍🎓',
    dialogue: 'Knowledge is power! Let me tell you about financial literacy books we have.',
    questId: 'study_hard',
  },
  carlos_vendor: {
    id: 'carlos_vendor',
    name: 'Carlos',
    title: 'Market Vendor',
    buildingId: 'market',
    icon: '👨‍🍳',
    dialogue: 'Hey there! Got some great deals today. Interested in smart shopping tips?',
    questId: 'smart_shopping',
  },
};

// Decisions/Quests Data
export const DECISIONS: Record<string, Decision> = {
  study_hard: {
    id: 'study_hard',
    buildingId: 'library',
    npcId: 'maya_librarian',
    title: 'Financial Literacy',
    description: 'Maya suggests you study financial concepts. Do you have time for this?',
    category: 'learning',
    options: [
      {
        id: 'study_yes',
        text: 'Yes, spend 2 hours studying',
        consequences: {
          knowledge: 15,
          xp: 25,
          energy: -20,
          happiness: 10,
          message: 'You learned valuable financial concepts!',
        },
      },
      {
        id: 'study_no',
        text: 'Not now, maybe later',
        consequences: {
          knowledge: 0,
          xp: 0,
          energy: 0,
          happiness: -5,
          message: 'You decided to relax instead.',
        },
      },
    ],
  },
  invest_wisely: {
    id: 'invest_wisely',
    buildingId: 'bank',
    npcId: 'alex_banker',
    title: 'Investment Opportunity',
    description: 'Alex offers you a chance to invest $200. This could yield returns but has risks.',
    category: 'investment',
    options: [
      {
        id: 'invest_yes',
        text: 'Invest $200 in a diverse portfolio',
        consequences: {
          cash: -200,
          savings: 100,
          knowledge: 5,
          xp: 30,
          reputation: 5,
          message: 'Smart investment! Your portfolio is growing.',
        },
      },
      {
        id: 'invest_no',
        text: 'Keep your money safe in savings',
        consequences: {
          knowledge: 2,
          xp: 10,
          message: 'Caution is sometimes wise.',
        },
      },
    ],
  },
  smart_shopping: {
    id: 'smart_shopping',
    buildingId: 'market',
    npcId: 'carlos_vendor',
    title: 'Shopping Decision',
    description: 'You see an item you like for $50. Carlos shows you a similar quality item for $30.',
    category: 'spending',
    options: [
      {
        id: 'buy_cheap',
        text: 'Buy the $30 item',
        consequences: {
          cash: -30,
          knowledge: 5,
          happiness: 5,
          xp: 15,
          message: 'Great deal! You saved money.',
        },
      },
      {
        id: 'buy_expensive',
        text: 'Buy the $50 item anyway',
        consequences: {
          cash: -50,
          knowledge: -5,
          happiness: 10,
          xp: 5,
          message: 'Nice purchase, but you spent more than necessary.',
        },
      },
    ],
  },
  find_roommate: {
    id: 'find_roommate',
    buildingId: 'hostel',
    title: 'Housing Costs',
    description: 'You need housing. Would you like to find a roommate to split rent?',
    category: 'housing',
    options: [
      {
        id: 'get_roommate',
        text: 'Find a roommate to split $600 rent',
        consequences: {
          cash: -300,
          knowledge: 10,
          xp: 20,
          happiness: 5,
          message: 'Great! Now you only pay $300/month.',
        },
      },
      {
        id: 'go_solo',
        text: 'Rent your own place for $600/month',
        consequences: {
          cash: -600,
          knowledge: -5,
          happiness: 10,
          xp: 5,
          message: 'Your own space, but it takes a big chunk of your budget.',
        },
      },
    ],
  },
  gym_membership: {
    id: 'gym_membership',
    buildingId: 'wellness',
    title: 'Health Investment',
    description: 'A gym membership costs $20/month and could improve your health and energy.',
    category: 'health',
    options: [
      {
        id: 'get_gym',
        text: 'Sign up for the gym ($20/month)',
        consequences: {
          cash: -20,
          health: 20,
          energy: 15,
          happiness: 15,
          xp: 15,
          message: 'Excellent! Regular exercise will help you.',
        },
      },
      {
        id: 'skip_gym',
        text: 'Skip it and exercise at home',
        consequences: {
          knowledge: 5,
          health: 5,
          xp: 10,
          message: 'Free exercise is also a smart financial choice.',
        },
      },
    ],
  },
  find_job: {
    id: 'find_job',
    buildingId: 'student_center',
    title: 'Part-time Job Opportunity',
    description: 'A tutoring job is available. You can earn $15/hour working 10 hours/week.',
    category: 'income',
    options: [
      {
        id: 'take_job',
        text: 'Accept the job ($150/week)',
        consequences: {
          cash: 150,
          energy: -20,
          knowledge: 5,
          happiness: 10,
          xp: 20,
          message: 'Great income source! You earned $150.',
        },
      },
      {
        id: 'skip_job',
        text: 'Focus on studies instead',
        consequences: {
          energy: 10,
          knowledge: 10,
          xp: 15,
          message: 'Your studies come first - smart prioritization.',
        },
      },
    ],
  },
};

// Achievements Data
export const ACHIEVEMENTS: Record<string, Achievement> = {
  first_steps: {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Start your financial journey',
    icon: '👣',
    points: 10,
  },
  wise_spender: {
    id: 'wise_spender',
    name: 'Wise Spender',
    description: 'Make smart spending decisions 3 times',
    icon: '💰',
    points: 25,
  },
  knowledge_seeker: {
    id: 'knowledge_seeker',
    name: 'Knowledge Seeker',
    description: 'Reach knowledge level 50',
    icon: '📚',
    points: 30,
  },
  investor: {
    id: 'investor',
    name: 'Investor',
    description: 'Make your first investment',
    icon: '📈',
    points: 40,
  },
  master_budget: {
    id: 'master_budget',
    name: 'Master Budgeter',
    description: 'Reach level 10',
    icon: '👑',
    points: 50,
  },
};

export function getDecisionById(id: string): Decision | undefined {
  return DECISIONS[id];
}

export function getRandomDecision(): Decision {
  const decisions = Object.values(DECISIONS);
  return decisions[Math.floor(Math.random() * decisions.length)];
}

export function getBuildingById(id: string): Building | undefined {
  return BUILDINGS[id];
}

export function getNPCById(id: string): NPC | undefined {
  return NPCS[id];
}

export function getNPCsByBuilding(buildingId: string): NPC[] {
  return Object.values(NPCS).filter((npc) => npc.buildingId === buildingId);
}

export function getAchievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS[id];
}
