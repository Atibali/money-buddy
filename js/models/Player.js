// Player.js
class Player {
    constructor(name = 'Vikram Varma') {
        this.id = `player_${Date.now()}`;
        this.name = name;
        this.money = GameConstants.PLAYER.INITIAL_MONEY;
        this.savings = GameConstants.PLAYER.INITIAL_SAVINGS;
        this.knowledge = GameConstants.PLAYER.INITIAL_KNOWLEDGE;
        this.happiness = GameConstants.PLAYER.INITIAL_HAPPINESS;
        this.health = 100;
        this.energy = 100;
        this.day = 1;
        this.week = 1;
        this.month = 1;
        this.year = 1;
        this.score = 0;
        this.skills = {
            financial_literacy: 0,
            time_management: 0,
            negotiation: 0,
            investment: 0
        };
        this.achievements = [];
        this.inventory = {
            cash: this.money - 1000,
            bank: 1000,
            investments: 0,
            expenses: 2000,
            assets: [],
            debts: []
        };
        this.stats = {
            decisions_made: 0,
            correct_decisions: 0,
            money_earned: 0,
            money_spent: 0,
            hours_studied: 0
        };
        this.goals = this.generateInitialGoals();
        this.routine = [];
        this.lastUpdate = Date.now();
    }

    // Update player state based on time
    update(timeDelta) {
        // Energy regeneration
        this.energy = Math.min(100, this.energy + (0.5 * timeDelta));
        
        // Happiness decay if low energy
        if (this.energy < 30) {
            this.happiness -= 0.1 * timeDelta;
        }
        
        // Health decay if low happiness
        if (this.happiness < 30) {
            this.health -= 0.05 * timeDelta;
        }
        
        // Update score
        this.updateScore();
        
        // Check for game over
        if (this.money <= 0 && this.savings <= 0) {
            return 'BANKRUPTCY';
        }
        
        if (this.health <= 0) {
            return 'HEALTH_FAILURE';
        }
        
        if (this.happiness <= 0) {
            return 'DEPRESSION';
        }
        
        return 'CONTINUE';
    }

    // Advance to next day
    nextDay() {
        this.day++;
        
        // Weekly reset
        if (this.day > 7) {
            this.day = 1;
            this.week++;
            this.processWeeklyExpenses();
        }
        
        // Monthly reset
        if (this.week > 4) {
            this.week = 1;
            this.month++;
            this.processMonthlyIncome();
        }
        
        // Yearly reset
        if (this.month > 12) {
            this.month = 1;
            this.year++;
            this.processYearlyReview();
        }
        
        // Daily expenses
        const dailyCost = 200;
        if (this.money >= dailyCost) {
            this.money -= dailyCost;
            this.stats.money_spent += dailyCost;
        } else if (this.savings >= dailyCost) {
            this.savings -= dailyCost;
        }
        
        // Energy and happiness reset
        this.energy = Math.min(100, this.energy + 30);
        this.happiness = Math.max(0, Math.min(100, this.happiness - 5));
        
        return this;
    }

    // Make a financial decision
    makeDecision(decision, choiceIndex) {
        const option = decision.options[choiceIndex];
        
        // Apply consequences
        if (option.consequences) {
            Object.entries(option.consequences).forEach(([key, value]) => {
                this.applyConsequence(key, value);
            });
        }
        
        // Update stats
        this.stats.decisions_made++;
        if (choiceIndex === decision.correctOption) {
            this.stats.correct_decisions++;
            this.gainKnowledge(10);
            this.changeHappiness(5);
        }
        
        // Record decision
        this.recordDecision(decision, choiceIndex);
        
        // Check achievements
        this.checkAchievements();
        
        return option.result;
    }

    applyConsequence(key, value) {
        switch(key) {
            case 'money':
                if (value > 0) {
                    this.money += value;
                    this.stats.money_earned += value;
                } else {
                    this.money += value; // value is negative
                    this.stats.money_spent -= value;
                }
                break;
            case 'savings':
                this.savings += value;
                break;
            case 'knowledge':
                this.gainKnowledge(value);
                break;
            case 'happiness':
                this.changeHappiness(value);
                break;
            case 'health':
                this.health = Math.max(0, Math.min(100, this.health + value));
                break;
            case 'energy':
                this.energy = Math.max(0, Math.min(100, this.energy + value));
                break;
            case 'skill_financial':
                this.skills.financial_literacy += value;
                break;
            case 'skill_negotiation':
                this.skills.negotiation += value;
                break;
        }
    }

    gainKnowledge(points) {
        this.knowledge = Math.min(100, this.knowledge + points);
        if (this.knowledge >= 100) {
            this.unlockAchievement('KNOWLEDGE_MASTER');
        }
        return this;
    }

    changeHappiness(points) {
        this.happiness = Math.max(0, Math.min(100, this.happiness + points));
        return this;
    }

    updateScore() {
        const financialScore = (this.money + this.savings) * 0.01;
        const knowledgeScore = this.knowledge * 2;
        const happinessScore = this.happiness * 1.5;
        const healthScore = this.health;
        const skillScore = Object.values(this.skills).reduce((a, b) => a + b, 0) * 5;
        const achievementScore = this.achievements.length * 100;
        
        this.score = Math.floor(
            financialScore + knowledgeScore + happinessScore + 
            healthScore + skillScore + achievementScore
        );
        return this.score;
    }

    generateInitialGoals() {
        return [
            {
                id: 'GOAL_SAVE_5000',
                description: 'Save ₹5,000 in bank',
                target: 5000,
                current: this.savings,
                completed: false,
                reward: { money: 500, knowledge: 10 }
            },
            {
                id: 'GOAL_KNOWLEDGE_75',
                description: 'Reach 75 knowledge points',
                target: 75,
                current: this.knowledge,
                completed: false,
                reward: { knowledge: 20, happiness: 15 }
            },
            {
                id: 'GOAL_10_DECISIONS',
                description: 'Make 10 financial decisions',
                target: 10,
                current: 0,
                completed: false,
                reward: { skill_financial: 10 }
            }
        ];
    }

    checkAchievements() {
        const achievements = [
            {
                id: 'FIRST_SAVE',
                condition: () => this.savings >= 2000,
                title: 'First Saver',
                description: 'Saved ₹2,000 for the first time'
            },
            {
                id: 'KNOWLEDGE_MASTER',
                condition: () => this.knowledge >= 100,
                title: 'Knowledge Master',
                description: 'Reached maximum knowledge level'
            },
            {
                id: 'DECISION_MAKER',
                condition: () => this.stats.decisions_made >= 25,
                title: 'Decision Maker',
                description: 'Made 25 financial decisions'
            }
        ];

        achievements.forEach(achievement => {
            if (!this.achievements.includes(achievement.id) && achievement.condition()) {
                this.achievements.push(achievement.id);
                this.unlockAchievement(achievement);
            }
        });
    }

    unlockAchievement(achievement) {
        this.achievements.push(achievement.id || achievement);
        this.gainKnowledge(5);
        this.changeHappiness(10);
        
        // Trigger achievement event
        if (window.gameEvents) {
            window.gameEvents.emit('achievement', {
                title: achievement.title || 'Achievement Unlocked!',
                description: achievement.description || 'You unlocked an achievement!'
            });
        }
    }

    recordDecision(decision, choice) {
        const record = {
            id: decision.id,
            title: decision.title,
            choice: choice,
            correct: choice === decision.correctOption,
            timestamp: new Date().toISOString(),
            day: this.day
        };
        
        if (!this.decisions) this.decisions = [];
        this.decisions.push(record);
        
        return record;
    }

    processWeeklyExpenses() {
        const rent = 1000;
        const food = 500;
        const transport = 300;
        const total = rent + food + transport;
        
        if (this.money >= total) {
            this.money -= total;
            this.stats.money_spent += total;
        } else if (this.savings >= total) {
            this.savings -= total;
        } else {
            this.happiness -= 20;
            this.health -= 10;
        }
    }

    processMonthlyIncome() {
        // Simulate part-time job income
        const income = 3000;
        this.money += income;
        this.stats.money_earned += income;
    }

    processYearlyReview() {
        // Calculate interest on savings
        const interest = Math.floor(this.savings * 0.05); // 5% annual interest
        this.savings += interest;
        
        // Update goals
        this.updateGoals();
    }

    updateGoals() {
        this.goals.forEach(goal => {
            if (!goal.completed) {
                switch(goal.id) {
                    case 'GOAL_SAVE_5000':
                        goal.current = this.savings;
                        break;
                    case 'GOAL_KNOWLEDGE_75':
                        goal.current = this.knowledge;
                        break;
                    case 'GOAL_10_DECISIONS':
                        goal.current = this.stats.decisions_made;
                        break;
                }
                
                if (goal.current >= goal.target && !goal.completed) {
                    goal.completed = true;
                    this.applyConsequence('money', goal.reward.money || 0);
                    this.applyConsequence('knowledge', goal.reward.knowledge || 0);
                    this.applyConsequence('happiness', goal.reward.happiness || 0);
                }
            }
        });
    }

    getFinancialHealth() {
        const netWorth = this.money + this.savings + this.inventory.investments;
        const monthlyExpenses = this.inventory.expenses;
        const savingsRatio = this.savings / (monthlyExpenses * 3); // 3-month emergency fund
        
        let rating = 'POOR';
        if (savingsRatio >= 1) rating = 'GOOD';
        if (savingsRatio >= 2) rating = 'EXCELLENT';
        if (netWorth < 0) rating = 'CRITICAL';
        
        return {
            netWorth,
            monthlyExpenses,
            savingsRatio,
            rating,
            emergencyFundMonths: Math.floor(this.savings / monthlyExpenses)
        };
    }

    save() {
        const saveData = {
            player: {
                id: this.id,
                name: this.name,
                money: this.money,
                savings: this.savings,
                knowledge: this.knowledge,
                happiness: this.happiness,
                health: this.health,
                energy: this.energy,
                day: this.day,
                week: this.week,
                month: this.month,
                year: this.year,
                score: this.score,
                skills: this.skills,
                achievements: this.achievements,
                stats: this.stats
            },
            inventory: this.inventory,
            goals: this.goals,
            decisions: this.decisions,
            lastSaved: new Date().toISOString(),
            version: '1.0'
        };
        
        localStorage.setItem('moneyBuddySave', JSON.stringify(saveData));
        return saveData;
    }

    load(data) {
        if (data.player) {
            Object.assign(this, data.player);
            this.inventory = data.inventory || this.inventory;
            this.goals = data.goals || this.goals;
            this.decisions = data.decisions || this.decisions;
        }
        return this;
    }

    static createFromSave() {
        const saveData = JSON.parse(localStorage.getItem('moneyBuddySave'));
        const player = new Player();
        
        if (saveData && saveData.player) {
            player.load(saveData);
        }
        
        return player;
    }
}