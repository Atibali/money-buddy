// GameManager.js
class GameManager {
    constructor() {
        this.game = null;
        this.player = null;
        this.decisionSystem = getDecisionSystem();
        this.currentScene = null;
        this.gameState = 'MENU';
        this.events = new Phaser.Events.EventEmitter();
        this.achievements = [];
        this.initialize();
    }

    initialize() {
        // Setup event listeners
        this.setupEventListeners();
        
        // Load saved game
        this.loadGame();
        
        // Initialize achievements
        this.initializeAchievements();
    }

    setupEventListeners() {
        // Player update events
        this.events.on('player-update', (player) => {
            this.updateUI(player);
            this.checkGameState(player);
        });
        
        // Decision events
        this.events.on('decision-made', (decision, result) => {
            this.recordDecision(decision, result);
            this.checkAchievements();
        });
        
        // Achievement events
        this.events.on('achievement-unlocked', (achievement) => {
            this.unlockAchievement(achievement);
        });
        
        // Game state events
        this.events.on('game-over', (reason) => {
            this.handleGameOver(reason);
        });
        
        this.events.on('day-advanced', (day) => {
            this.handleDayAdvance(day);
        });
    }

    loadGame() {
        try {
            const saveData = JSON.parse(localStorage.getItem('moneyBuddySave'));
            if (saveData) {
                this.player = new Player().load(saveData);
                console.log('Game loaded successfully');
            } else {
                this.startNewGame();
            }
        } catch (error) {
            console.error('Error loading game:', error);
            this.startNewGame();
        }
    }

    startNewGame() {
        this.player = new Player('Vikram Varma');
        console.log('New game started');
        this.saveGame();
    }

    saveGame() {
        if (this.player) {
            const saveData = this.player.save();
            localStorage.setItem('moneyBuddySave', JSON.stringify(saveData));
            console.log('Game saved');
        }
    }

    updateUI(player) {
        // Update HTML UI elements
        if (document.getElementById('money')) {
            document.getElementById('money').textContent = `₹${player.money}`;
            document.getElementById('savings').textContent = `₹${player.savings}`;
            document.getElementById('knowledge').textContent = player.knowledge;
            document.getElementById('happiness').textContent = player.happiness;
        }
        
        // Update inventory modal if open
        this.updateInventoryModal(player);
    }

    updateInventoryModal(player) {
        const cashElement = document.getElementById('cash-amount');
        const bankElement = document.getElementById('bank-amount');
        const investmentElement = document.getElementById('investment-amount');
        const expensesElement = document.getElementById('expenses-amount');
        
        if (cashElement) cashElement.textContent = `₹${player.inventory.cash}`;
        if (bankElement) bankElement.textContent = `₹${player.inventory.bank}`;
        if (investmentElement) investmentElement.textContent = `₹${player.inventory.investments}`;
        if (expensesElement) expensesElement.textContent = `₹${player.inventory.expenses}`;
    }

    checkGameState(player) {
        // Check for game over conditions
        if (player.money <= 0 && player.savings <= 0) {
            this.events.emit('game-over', 'BANKRUPTCY');
        } else if (player.health <= 0) {
            this.events.emit('game-over', 'HEALTH_FAILURE');
        } else if (player.happiness <= 0) {
            this.events.emit('game-over', 'DEPRESSION');
        }
    }

    handleGameOver(reason) {
        console.log(`Game Over: ${reason}`);
        
        // Calculate final score
        const finalScore = this.player.score;
        const daysSurvived = this.player.day;
        
        // Save high score
        this.saveHighScore(finalScore, daysSurvived);
        
        // Show game over screen
        this.showGameOverScreen(reason, finalScore, daysSurvived);
    }

    saveHighScore(score, days) {
        const highScores = JSON.parse(localStorage.getItem('moneyBuddyHighScores')) || [];
        highScores.push({
            score,
            days,
            date: new Date().toISOString(),
            playerName: this.player.name
        });
        
        // Sort by score (descending)
        highScores.sort((a, b) => b.score - a.score);
        
        // Keep only top 10
        const topScores = highScores.slice(0, 10);
        
        localStorage.setItem('moneyBuddyHighScores', JSON.stringify(topScores));
    }

    showGameOverScreen(reason, score, days) {
        // This would typically be handled by a GameOverScene
        // For now, we'll just alert
        alert(`Game Over!\nReason: ${reason}\nScore: ${score}\nDays Survived: ${days}\n\nPress OK to restart.`);
        
        // Restart game
        this.restartGame();
    }

    restartGame() {
        localStorage.removeItem('moneyBuddySave');
        this.startNewGame();
        
        // Reload page or restart scene
        if (this.currentScene) {
            this.currentScene.scene.restart();
        }
    }

    handleDayAdvance(day) {
        console.log(`Day ${day} started`);
        
        // Trigger random events
        this.triggerRandomEvents();
        
        // Update player goals
        this.player.updateGoals();
        
        // Save game
        this.saveGame();
    }

    triggerRandomEvents() {
        const events = [
            {
                probability: 0.15,
                type: 'OPPORTUNITY',
                message: 'Special scholarship opportunity available!',
                action: () => {
                    this.player.money += 3000;
                    this.player.gainKnowledge(10);
                }
            },
            {
                probability: 0.1,
                type: 'CHALLENGE',
                message: 'Unexpected expense! Car repair needed.',
                action: () => {
                    if (this.player.money >= 2000) {
                        this.player.money -= 2000;
                    } else {
                        this.player.happiness -= 20;
                    }
                }
            },
            {
                probability: 0.05,
                type: 'WINDFALL',
                message: 'You won a small lottery!',
                action: () => {
                    this.player.money += 5000;
                }
            }
        ];
        
        events.forEach(event => {
            if (Math.random() < event.probability) {
                event.action();
                this.showNotification(event.message);
            }
        });
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #2196F3;
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    initializeAchievements() {
        this.achievements = [
            {
                id: 'FIRST_SAVE',
                title: 'First Saver',
                description: 'Save your first ₹1,000',
                icon: '💰',
                unlocked: false,
                check: (player) => player.savings >= 1000
            },
            {
                id: 'KNOWLEDGE_SEEKER',
                title: 'Knowledge Seeker',
                description: 'Reach 75 knowledge points',
                icon: '📚',
                unlocked: false,
                check: (player) => player.knowledge >= 75
            },
            {
                id: 'DECISION_MAKER',
                title: 'Decision Maker',
                description: 'Make 25 decisions',
                icon: '✅',
                unlocked: false,
                check: (player) => player.stats.decisions_made >= 25
            },
            {
                id: 'FINANCIAL_GURU',
                title: 'Financial Guru',
                description: 'Maintain 90% financial health for 7 days',
                icon: '💹',
                unlocked: false,
                check: (player) => player.getFinancialHealth().rating === 'EXCELLENT'
            }
        ];
    }

    checkAchievements() {
        this.achievements.forEach(achievement => {
            if (!achievement.unlocked && achievement.check(this.player)) {
                this.unlockAchievement(achievement);
            }
        });
    }

    unlockAchievement(achievement) {
        achievement.unlocked = true;
        this.player.achievements.push(achievement.id);
        
        // Show achievement notification
        this.showAchievementNotification(achievement);
        
        // Save game
        this.saveGame();
        
        // Emit event
        this.events.emit('achievement-unlocked', achievement);
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">${achievement.icon}</span>
                <div>
                    <strong>Achievement Unlocked!</strong>
                    <div>${achievement.title}</div>
                    <small>${achievement.description}</small>
                </div>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #333;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: achievementPop 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'achievementFade 0.5s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
    }

    recordDecision(decision, result) {
        // This would record decision in analytics or database
        console.log('Decision recorded:', decision.id, result);
        
        // Update player stats
        this.player.stats.decisions_made++;
        if (result.isCorrect) {
            this.player.stats.correct_decisions++;
        }
    }

    getGameStats() {
        return {
            player: this.player,
            decisions: this.decisionSystem.getPlayerProgress(this.player),
            achievements: this.achievements.filter(a => a.unlocked),
            financialHealth: this.player.getFinancialHealth(),
            recommendations: this.decisionSystem.getRecommendations(this.player)
        };
    }

    exportSaveData() {
        const saveData = this.player.save();
        const dataStr = JSON.stringify(saveData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `money-buddy-save-${Date.now()}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    importSaveData(file) {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const saveData = JSON.parse(event.target.result);
                this.player.load(saveData);
                this.saveGame();
                this.showNotification('Game imported successfully!');
                
                // Restart scene if needed
                if (this.currentScene) {
                    this.currentScene.scene.restart();
                }
            } catch (error) {
                console.error('Error importing save:', error);
                this.showNotification('Error importing save file');
            }
        };
        
        reader.readAsText(file);
    }
}

// Singleton instance
let gameManagerInstance = null;

function getGameManager() {
    if (!gameManagerInstance) {
        gameManagerInstance = new GameManager();
    }
    return gameManagerInstance;
}