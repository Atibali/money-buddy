// DecisionScene.js
class DecisionScene extends Phaser.Scene {
    constructor() {
        super({ key: 'DecisionScene' });
        this.decisionData = null;
        this.selectedOption = null;
        this.optionButtons = [];
        this.consequences = null;
    }

    init(data) {
        this.decisionData = data;
        this.player = data.player;
    }

    create() {
        const { width, height } = this.cameras.main;

        // Dark background overlay
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);

        // Decision panel
        this.createDecisionPanel();

        // Options
        this.createOptions();

        // Close button
        this.createCloseButton();

        // Financial lesson display
        this.createLessonDisplay();

        // Player stats preview
        this.createStatsPreview();
    }

    createDecisionPanel() {
        const { width, height } = this.cameras.main;

        // Panel background
        const panel = this.add.rectangle(width / 2, height / 2, 700, 500, 0xFFFFFF)
            .setStrokeStyle(4, 0x4CAF50);

        // Title with icon based on category
        const icon = this.getCategoryIcon(this.decisionData.category);
        this.add.text(width / 2, height / 2 - 220, `${icon} ${this.decisionData.title}`, {
            font: '28px Arial',
            fill: this.getCategoryColor(this.decisionData.category),
            fontStyle: 'bold',
            align: 'center'
        }).setOrigin(0.5);

        // Difficulty badge
        this.add.text(width / 2 + 250, height / 2 - 220, this.decisionData.difficulty.toUpperCase(), {
            font: '14px Arial',
            fill: '#FFFFFF',
            backgroundColor: this.getDifficultyColor(this.decisionData.difficulty),
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        // Description
        this.add.text(width / 2, height / 2 - 170, this.decisionData.description, {
            font: '18px Arial',
            fill: '#333333',
            align: 'center',
            wordWrap: { width: 650 }
        }).setOrigin(0.5);

        // Scenario box
        const scenarioBox = this.add.rectangle(width / 2, height / 2 - 110, 650, 80, 0xF5F5F5)
            .setStrokeStyle(2, 0xDDDDDD);
        
        this.add.text(width / 2, height / 2 - 110, this.decisionData.scenario, {
            font: '16px Arial',
            fill: '#555555',
            align: 'center',
            fontStyle: 'italic',
            wordWrap: { width: 630 }
        }).setOrigin(0.5);
    }

    createOptions() {
        const { width, height } = this.cameras.main;
        const options = this.decisionData.options;

        // Options title
        this.add.text(width / 2, height / 2 - 40, 'Choose your action:', {
            font: '20px Arial',
            fill: '#2196F3',
            align: 'center'
        }).setOrigin(0.5);

        // Create option buttons
        options.forEach((option, index) => {
            const yPos = height / 2 + (index * 90) + 10;
            
            // Option button background
            const buttonBg = this.add.rectangle(width / 2, yPos, 550, 70, 0x2196F3)
                .setInteractive()
                .on('pointerover', () => {
                    if (!this.selectedOption) {
                        buttonBg.setFillColor(0x1976D2);
                        this.highlightOption(index);
                    }
                })
                .on('pointerout', () => {
                    if (!this.selectedOption) {
                        buttonBg.setFillColor(0x2196F3);
                        this.unhighlightOption(index);
                    }
                })
                .on('pointerdown', () => {
                    if (!this.selectedOption) {
                        this.selectOption(index);
                    }
                });

            // Option text
            this.add.text(width / 2, yPos, option.text, {
                font: '16px Arial',
                fill: '#FFFFFF',
                align: 'center',
                wordWrap: { width: 530 }
            }).setOrigin(0.5);

            // Option number
            this.add.text(width / 2 - 260, yPos, `${String.fromCharCode(65 + index)}.`, {
                font: '18px Arial',
                fill: '#FFFFFF',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            this.optionButtons.push({
                bg: buttonBg,
                index: index
            });
        });
    }

    highlightOption(index) {
        const option = this.decisionData.options[index];
        
        // Show consequences preview
        if (option.consequences) {
            this.showConsequencesPreview(option.consequences);
        }
    }

    unhighlightOption(index) {
        // Hide consequences preview
        if (this.consequences) {
            this.consequences.destroy();
            this.consequences = null;
        }
    }

    showConsequencesPreview(consequences) {
        const { width, height } = this.cameras.main;
        
        // Remove previous preview
        if (this.consequences) {
            this.consequences.destroy();
        }
        
        // Create consequences display
        const consText = Object.entries(consequences)
            .map(([key, value]) => {
                const icon = this.getConsequenceIcon(key);
                const sign = value > 0 ? '+' : '';
                const color = value > 0 ? '#4CAF50' : '#F44336';
                return `${icon} ${this.formatConsequenceKey(key)}: ${sign}${value}`;
            })
            .join('   ');
        
        this.consequences = this.add.text(width / 2, 450, consText, {
            font: '14px Arial',
            fill: '#FFFFFF',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            padding: { x: 10, y: 5 },
            align: 'center'
        }).setOrigin(0.5);
    }

    selectOption(index) {
        this.selectedOption = index;
        
        // Highlight selected option
        this.optionButtons.forEach(button => {
            if (button.index === index) {
                button.bg.setFillColor(0x4CAF50); // Green for selected
            } else {
                button.bg.setFillColor(0xCCCCCC); // Grey for others
                button.bg.disableInteractive();
            }
        });
        
        // Process decision
        this.processDecision(index);
    }

    async processDecision(choiceIndex) {
        const decisionSystem = getDecisionSystem();
        const result = decisionSystem.evaluateDecision(this.player, this.decisionData.id, choiceIndex);
        
        if (result) {
            // Apply consequences to player
            this.player.makeDecision(this.decisionData, choiceIndex);
            
            // Show result
            this.showDecisionResult(result);
            
            // Update game data
            this.saveGameData();
            
            // Return to campus after delay
            this.time.delayedCall(3000, () => {
                this.scene.resume('CampusScene');
                this.scene.stop();
            });
        }
    }

    showDecisionResult(result) {
        const { width, height } = this.cameras.main;
        
        // Result overlay
        const resultOverlay = this.add.rectangle(width / 2, height / 2, 700, 500, 0x000000, 0.9);
        
        // Result icon
        const resultIcon = result.isCorrect ? '✅' : '❌';
        const resultColor = result.isCorrect ? '#4CAF50' : '#F44336';
        
        this.add.text(width / 2, height / 2 - 150, resultIcon, {
            font: '64px Arial',
            fill: resultColor
        }).setOrigin(0.5);
        
        // Result title
        this.add.text(width / 2, height / 2 - 80, result.isCorrect ? 'Good Decision!' : 'Could Be Better', {
            font: '32px Arial',
            fill: resultColor,
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        // Result text
        this.add.text(width / 2, height / 2 - 20, result.result, {
            font: '18px Arial',
            fill: '#FFFFFF',
            align: 'center',
            wordWrap: { width: 600 }
        }).setOrigin(0.5);
        
        // Applied consequences
        if (result.consequences) {
            const consText = Object.entries(result.consequences)
                .map(([key, value]) => {
                    const icon = this.getConsequenceIcon(key);
                    const sign = value > 0 ? '+' : '';
                    const color = value > 0 ? '#4CAF50' : '#F44336';
                    return `${icon} ${sign}${Math.abs(value)} ${this.formatConsequenceKey(key)}`;
                })
                .join('   ');
            
            this.add.text(width / 2, height / 2 + 40, consText, {
                font: '16px Arial',
                fill: '#FFFFFF',
                align: 'center'
            }).setOrigin(0.5);
        }
        
        // Financial lesson
        this.add.text(width / 2, height / 2 + 90, `💡 ${this.decisionData.financialLesson}`, {
            font: '16px Arial',
            fill: '#FFD700',
            align: 'center',
            fontStyle: 'italic',
            wordWrap: { width: 600 }
        }).setOrigin(0.5);
        
        // Score gained
        this.add.text(width / 2, height / 2 + 140, `Score: +${result.score}`, {
            font: '20px Arial',
            fill: '#FFD700',
            align: 'center'
        }).setOrigin(0.5);
        
        // Continue prompt
        this.add.text(width / 2, height / 2 + 190, 'Returning to campus in 3 seconds...', {
            font: '14px Arial',
            fill: '#AAAAAA',
            align: 'center'
        }).setOrigin(0.5);
    }

    createCloseButton() {
        const { width } = this.cameras.main;
        
        const closeButton = this.add.text(width - 100, 100, '✕', {
            font: '32px Arial',
            fill: '#FFFFFF'
        })
        .setInteractive()
        .on('pointerover', () => closeButton.setScale(1.2))
        .on('pointerout', () => closeButton.setScale(1))
        .on('pointerdown', () => {
            this.scene.resume('CampusScene');
            this.scene.stop();
        });
    }

    createLessonDisplay() {
        const { width, height } = this.cameras.main;
        
        // Lesson box at bottom
        const lessonBox = this.add.rectangle(width / 2, height - 50, 700, 60, 0xFFF3CD)
            .setStrokeStyle(2, 0xFFA000);
        
        this.add.text(width / 2, height - 50, `Financial Lesson: ${this.decisionData.financialLesson}`, {
            font: '16px Arial',
            fill: '#856404',
            align: 'center',
            wordWrap: { width: 680 }
        }).setOrigin(0.5);
    }

    createStatsPreview() {
        const { width } = this.cameras.main;
        
        // Player stats on side
        const statsBox = this.add.rectangle(width - 150, 200, 200, 200, 0x000000, 0.5)
            .setStrokeStyle(2, 0x4CAF50);
        
        this.add.text(width - 150, 140, 'Your Stats', {
            font: '18px Arial',
            fill: '#4CAF50',
            align: 'center'
        }).setOrigin(0.5);
        
        const stats = [
            `💰 ₹${this.player.money}`,
            `🏦 ₹${this.player.savings}`,
            `📚 ${this.player.knowledge}%`,
            `😊 ${this.player.happiness}%`,
            `⚡ ${this.player.energy}%`
        ];
        
        stats.forEach((stat, index) => {
            this.add.text(width - 150, 170 + (index * 25), stat, {
                font: '14px Arial',
                fill: '#FFFFFF',
                align: 'center'
            }).setOrigin(0.5);
        });
    }

    getCategoryIcon(category) {
        const icons = {
            'Study': '📚',
            'Finance': '💰',
            'Social': '👥',
            'Health': '🏥',
            'Career': '💼'
        };
        return icons[category] || '❓';
    }

    getCategoryColor(category) {
        const colors = {
            'Study': '#2196F3',
            'Finance': '#4CAF50',
            'Social': '#9C27B0',
            'Health': '#F44336',
            'Career': '#FF9800'
        };
        return colors[category] || '#333333';
    }

    getDifficultyColor(difficulty) {
        const colors = {
            'easy': '#4CAF50',
            'medium': '#FF9800',
            'hard': '#F44336'
        };
        return colors[difficulty] || '#757575';
    }

    getConsequenceIcon(key) {
        const icons = {
            'money': '💰',
            'savings': '🏦',
            'knowledge': '📚',
            'happiness': '😊',
            'health': '❤️',
            'energy': '⚡',
            'skill_financial': '💹',
            'skill_negotiation': '🤝'
        };
        return icons[key] || '📊';
    }

    formatConsequenceKey(key) {
        const names = {
            'money': 'Money',
            'savings': 'Savings',
            'knowledge': 'Knowledge',
            'happiness': 'Happiness',
            'health': 'Health',
            'energy': 'Energy',
            'skill_financial': 'Financial Skill',
            'skill_negotiation': 'Negotiation'
        };
        return names[key] || key;
    }

    saveGameData() {
        // Update game data in localStorage
        const saveData = {
            player: this.player,
            lastUpdated: new Date().toISOString()
        };
        
        localStorage.setItem('moneyBuddySave', JSON.stringify(saveData));
    }
}