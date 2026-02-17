# Money Buddy - Financial Literacy Game

A modern, interactive educational game built with Next.js that teaches financial literacy through campus exploration, NPC interactions, and decision-making scenarios.

## Overview

Money Buddy is an engaging financial literacy game where you navigate a college campus, make financial decisions, and learn the fundamentals of money management. Your choices have real consequences, teaching you about budgeting, investing, saving, and smart spending.

## Features

### Core Gameplay
- **Campus Exploration**: 6 interactive buildings (Library, Bank, Market, Hostel, Wellness Center, Student Center)
- **NPC Interactions**: Meet characters who offer financial advice and present decision scenarios
- **Dynamic Decision System**: Make choices with realistic financial consequences
- **Day/Time System**: Advance through days with regenerating energy and health

### Player Progression
- **Level System**: Gain XP through decisions and level up
- **Skill Tree**: Unlock and upgrade financial skills (Budgeting, Investing, Negotiation)
- **Stat Tracking**: Monitor Cash, Savings, Knowledge, and Happiness
- **Achievement System**: Unlock achievements for completing goals and making smart decisions

### Financial Management
- **Dashboard**: View your financial overview with key metrics
- **Expense Tracking**: Monitor all spending and investments
- **Goal Setting**: Track short-term and long-term financial objectives
- **Net Worth Calculation**: See your total wealth grow

## How to Play

### Getting Started
1. Enter your name and click "Start Game" or view the tutorial
2. Learn about your four key stats and available actions
3. Start exploring the campus!

### Making Decisions
- Click on buildings to enter and meet NPCs
- Read the scenario and consequences for each option
- Choose wisely - decisions affect your stats and progress
- Earn XP for each decision to level up

### Building Management
- **Library**: Improve knowledge through studying
- **Bank**: Learn about investments and grow your savings
- **Market**: Practice smart shopping decisions
- **Hostel**: Make housing and living cost decisions
- **Wellness Center**: Invest in health and fitness
- **Student Center**: Find part-time jobs and earn income

### Leveling & Skills
- Gain XP through daily decisions
- Level up to unlock skill upgrades
- Invest skill points in Budgeting, Investing, and Negotiation
- Higher skills unlock better opportunities

### Tracking Progress
- Use the Dashboard to monitor financial health
- Check your Goals to stay motivated
- View Skills to plan your progression
- Track Achievements for bonus points

## Game Mechanics

### Stats
- **Cash**: Available spending money (decreases with expenses)
- **Savings**: Long-term financial security (grows through smart decisions)
- **Knowledge**: Financial literacy level (increases through education)
- **Happiness**: Well-being (affected by life choices and balance)

### XP System
- Each decision awards 10-30 XP
- Level up when XP reaches the threshold
- XP requirement increases with each level
- Higher levels unlock better opportunities

### Skills
1. **Budgeting** (Level 0-5): Manage money effectively, reduce spending waste
2. **Investing** (Level 0-5): Make your money work, earn returns
3. **Negotiation** (Level 0-5): Get better deals, save on purchases

## Technology Stack

- **Framework**: Next.js 16 with TypeScript
- **State Management**: Zustand
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Animations**: CSS animations with Tailwind

## Project Structure

```
/app
  /page.tsx (main game page)
  /layout.tsx
  /globals.css

/components
  /game
    /GameHeader.tsx (player stats display)
    /GameFooter.tsx (action buttons)
    /CampusMap.tsx (building grid)
    /DecisionModal.tsx (decision scenarios)
    /DashboardModal.tsx (financial overview)
    /SkillTreeModal.tsx (skill management)
    /GoalsModal.tsx (goal tracking)
    /GameNotification.tsx (toast notifications)
    /TutorialModal.tsx (game tutorial)
    /AchievementPopup.tsx (achievement notifications)
  /ui (shadcn components)

/lib
  /types.ts (TypeScript interfaces)
  /gameStore.ts (Zustand store)
  /gameEngine.ts (game data and logic)
  /utils.ts (utility functions)
```

## Game Data

### Buildings
- Library (📚): Knowledge-focused decisions
- Bank (🏦): Investment and savings scenarios
- Market (🛒): Shopping and spending choices
- Hostel (🏠): Housing and rent decisions
- Wellness Center (🏋️): Health and fitness options
- Student Center (👥): Job and income opportunities

### NPCs
- Alex (Bank Manager): Investment advice
- Maya (Librarian): Financial education
- Carlos (Market Vendor): Shopping tips

### Decision Categories
- Learning: Study and knowledge
- Investment: Money growth strategies
- Spending: Smart shopping decisions
- Housing: Living cost management
- Health: Wellness and fitness
- Income: Part-time job opportunities

## Game Tips

1. **Balance Your Budget**: Don't spend all your cash immediately
2. **Save Regularly**: Build an emergency fund in savings
3. **Invest Wisely**: Use the bank to grow your wealth
4. **Learn Continuously**: Visit the library to improve knowledge
5. **Monitor Energy**: Advance days to regenerate energy
6. **Track Progress**: Use the dashboard to see your financial health
7. **Unlock Skills**: Level up to unlock skill upgrades
8. **Achieve Goals**: Complete objectives for bonus points

## Future Enhancements

- Sound effects and background music
- Animated character sprites
- More complex economic simulation
- Multiplayer/leaderboard features
- Mobile app version
- AI-generated personalized financial advice
- Real data integration for financial education
- Advanced investment portfolio system
- Trading mechanics
- Debt management scenarios

## Educational Value

Money Buddy teaches real financial concepts:
- **Budgeting**: Managing income and expenses
- **Saving**: Building financial security
- **Investing**: Growing wealth through investments
- **Decision-Making**: Understanding financial consequences
- **Goal Setting**: Creating and tracking financial objectives
- **Negotiation**: Getting better deals and saving money

## Getting Started

### Installation
```bash
npm install
# or
pnpm install
```

### Running the Game
```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play.

### Building for Production
```bash
npm run build
npm start
```

## License

Created as an educational game to teach financial literacy through interactive gameplay.

---

**Welcome to Money Buddy - Learn, Decide, Thrive!** 💰
