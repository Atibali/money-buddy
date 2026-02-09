// CampusScene.js
class CampusScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CampusScene' });
        this.player = null;
        this.cursors = null;
        this.buildings = [];
        this.npcs = [];
        this.dayNightCycle = null;
        this.timeScale = 60; // 1 real second = 1 game minute
        this.gameTime = { hour: 8, minute: 0, day: 1 };
        this.events = new Phaser.Events.EventEmitter();
        this.decisionSystem = getDecisionSystem();
    }

    create() {
        // Initialize game data
        this.initializeGameData();
        
        // Create game world
        this.createWorld();
        
        // Create player
        this.createPlayer();
        
        // Create NPCs
        this.createNPCs();
        
        // Setup controls
        this.setupControls();
        
        // Setup UI
        this.setupUI();
        
        // Setup time system
        this.setupTimeSystem();
        
        // Start game loop
        this.startGameLoop();
        
        // Show tutorial
        this.showTutorial();
    }

    initializeGameData() {
        // Try to load saved game
        try {
            const saveData = JSON.parse(localStorage.getItem('moneyBuddySave'));
            if (saveData) {
                this.gameData = saveData;
                this.playerData = new Player().load(saveData);
            } else {
                this.createNewGame();
            }
        } catch (error) {
            console.error('Error loading save:', error);
            this.createNewGame();
        }
    }

    createNewGame() {
        this.playerData = new Player('Vikram Varma');
        this.gameData = {
            player: this.playerData,
            gameTime: this.gameTime,
            version: '1.0'
        };
        
        localStorage.setItem('moneyBuddySave', JSON.stringify(this.gameData));
    }

    createWorld() {
        const { width, height } = this.cameras.main;
        
        // Create ground
        this.add.rectangle(width / 2, height / 2, width, height, 0x90EE90);
        
        // Create paths
        this.createPaths();
        
        // Create buildings
        this.createBuildings();
        
        // Add environmental details
        this.addEnvironment();
    }

    createPaths() {
        const graphics = this.add.graphics();
        graphics.lineStyle(4, 0x8B4513, 1);
        
        // Main horizontal path
        graphics.beginPath();
        graphics.moveTo(100, 300);
        graphics.lineTo(700, 300);
        graphics.strokePath();
        
        // Vertical paths
        graphics.beginPath();
        graphics.moveTo(400, 100);
        graphics.lineTo(400, 500);
        graphics.strokePath();
    }

    createBuildings() {
        const buildingConfigs = [
            {
                type: 'LIBRARY',
                x: 200,
                y: 150,
                width: 120,
                height: 80,
                color: 0x87CEEB,
                label: 'Library',
                description: 'Study and gain knowledge'
            },
            {
                type: 'BANK',
                x: 600,
                y: 150,
                width: 120,
                height: 80,
                color: 0xFFD700,
                label: 'Bank',
                description: 'Manage your finances'
            },
            {
                type: 'MARKET',
                x: 200,
                y: 450,
                width: 120,
                height: 80,
                color: 0xFFB6C1,
                label: 'Market',
                description: 'Buy and sell items'
            },
            {
                type: 'HOSTEL',
                x: 600,
                y: 450,
                width: 120,
                height: 80,
                color: 0x98FB98,
                label: 'Hostel',
                description: 'Rest and recover'
            },
            {
                type: 'GYM',
                x: 400,
                y: 300,
                width: 100,
                height: 60,
                color: 0xFF6B6B,
                label: 'Gym',
                description: 'Improve health'
            }
        ];
        
        this.buildings = buildingConfigs.map(config => {
            const building = this.add.rectangle(
                config.x, config.y, 
                config.width, config.height, 
                config.color
            );
            
            building.setStrokeStyle(3, 0x000000);
            building.type = config.type;
            
            // Add label
            const label = this.add.text(
                config.x, 
                config.y - config.height / 2 - 15, 
                config.label,
                {
                    font: '16px Arial',
                    fill: '#000000',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    padding: { x: 5, y: 2 }
                }
            ).setOrigin(0.5);
            
            // Make interactive
            building.setInteractive();
            
            building.on('pointerover', () => {
                building.setStrokeStyle(3, 0xFFD700);
                label.setStyle({ fill: '#FF0000' });
                
                // Show tooltip
                this.showBuildingTooltip(config);
            });
            
            building.on('pointerout', () => {
                building.setStrokeStyle(3, 0x000000);
                label.setStyle({ fill: '#000000' });
                this.hideBuildingTooltip();
            });
            
            building.on('pointerdown', () => {
                this.enterBuilding(config);
            });
            
            return {
                sprite: building,
                config: config
            };
        });
    }

    showBuildingTooltip(config) {
        if (this.currentTooltip) {
            this.currentTooltip.destroy();
        }
        
        this.currentTooltip = this.add.text(
            config.x,
            config.y + config.height / 2 + 20,
            config.description,
            {
                font: '14px Arial',
                fill: '#FFFFFF',
                backgroundColor: '#000000',
                padding: { x: 10, y: 5 }
            }
        ).setOrigin(0.5);
    }

    hideBuildingTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.destroy();
            this.currentTooltip = null;
        }
    }

    createPlayer() {
        this.player = this.physics.add.sprite(400, 300, 'player');
        this.player.setDisplaySize(32, 48);
        this.player.setCollideWorldBounds(true);
        this.player.speed = GameConstants.PLAYER.SPEED;
        
        // Add player animations
        this.createPlayerAnimations();
        
        // Setup camera
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(1.2);
    }

    createPlayerAnimations() {
        if (!this.anims.exists('player-walk')) {
            this.anims.create({
                key: 'player-walk',
                frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
                frameRate: 10,
                repeat: -1
            });
        }
        
        this.player.anims.play('player-walk');
    }

    createNPCs() {
        const npcConfigs = [
            {
                name: 'Professor',
                x: 180,
                y: 120,
                color: 0x8B4513,
                dialogue: 'Education is the best investment you can make.',
                offers: ['STUDY_ADVICE', 'EXAM_TIPS']
            },
            {
                name: 'Banker',
                x: 620,
                y: 120,
                color: 0x2E8B57,
                dialogue: 'Start saving early to benefit from compound interest.',
                offers: ['SAVING_TIPS', 'INVESTMENT_ADVICE']
            },
            {
                name: 'Shopkeeper',
                x: 180,
                y: 420,
                color: 0xDC143C,
                dialogue: 'Buy quality items that last longer, not just cheap ones.',
                offers: ['BARGAINING_TIPS', 'QUALITY_ADVICE']
            }
        ];
        
        this.npcs = npcConfigs.map(config => {
            const npc = this.add.circle(config.x, config.y, 15, config.color);
            
            // Add name tag
            const nameTag = this.add.text(
                config.x,
                config.y - 25,
                config.name,
                {
                    font: '12px Arial',
                    fill: '#FFFFFF',
                    backgroundColor: '#000000',
                    padding: { x: 5, y: 2 }
                }
            ).setOrigin(0.5);
            
            // Make interactive
            npc.setInteractive();
            
            npc.on('pointerover', () => {
                npc.setStrokeStyle(2, 0xFFD700);
                nameTag.setStyle({ fill: '#FFD700' });
            });
            
            npc.on('pointerout', () => {
                npc.setStrokeStyle(0);
                nameTag.setStyle({ fill: '#FFFFFF' });
            });
            
            npc.on('pointerdown', () => {
                this.talkToNPC(config);
            });
            
            return {
                sprite: npc,
                config: config
            };
        });
    }

    setupControls() {
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Add WASD controls
        this.keys = {
            W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
            SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
            E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E)
        };
        
        // Add mobile touch controls if needed
        if (this.sys.game.device.input.touch) {
            this.setupTouchControls();
        }
    }

    setupTouchControls() {
        // Virtual joystick implementation would go here
        // For simplicity, we'll skip in this example
    }

    setupUI() {
        // Update HTML UI
        this.updateUI();
        
        // Setup UI event listeners
        this.setupUIEvents();
        
        // Create in-game UI elements
        this.createInGameUI();
    }

    createInGameUI() {
        // Day/time display
        this.timeDisplay = this.add.text(20, 20, `Day ${this.gameTime.day} | 08:00`, {
            font: '18px Arial',
            fill: '#FFFFFF',
            stroke: '#000000',
            strokeThickness: 4
        });
        
        // Player status indicators
        this.createStatusIndicators();
        
        // Notification system
        this.notificationQueue = [];
        this.isShowingNotification = false;
    }

    createStatusIndicators() {
        const statusX = 20;
        const statusY = 60;
        const spacing = 40;
        
        // Money indicator
        this.moneyIndicator = this.add.text(statusX, statusY, `₹${this.playerData.money}`, {
            font: '16px Arial',
            fill: '#FFD700',
            stroke: '#000000',
            strokeThickness: 2
        });
        
        // Happiness indicator
        this.happinessIndicator = this.add.text(statusX, statusY + spacing, `😊 ${this.playerData.happiness}%`, {
            font: '16px Arial',
            fill: '#FF69B4',
            stroke: '#000000',
            strokeThickness: 2
        });
        
        // Knowledge indicator
        this.knowledgeIndicator = this.add.text(statusX, statusY + spacing * 2, `📚 ${this.playerData.knowledge}%`, {
            font: '16px Arial',
            fill: '#4CAF50',
            stroke: '#000000',
            strokeThickness: 2
        });
        
        // Energy indicator
        this.energyIndicator = this.add.text(statusX, statusY + spacing * 3, `⚡ ${this.playerData.energy}%`, {
            font: '16px Arial',
            fill: '#2196F3',
            stroke: '#000000',
            strokeThickness: 2
        });
    }

    setupTimeSystem() {
        this.dayNightCycle = this.time.addEvent({
            delay: 1000 / this.timeScale, // Update every second
            callback: this.updateGameTime,
            callbackScope: this,
            loop: true
        });
    }

    updateGameTime() {
        this.gameTime.minute++;
        
        if (this.gameTime.minute >= 60) {
            this.gameTime.minute = 0;
            this.gameTime.hour++;
            
            // Update player state hourly
            this.updatePlayerHourly();
        }
        
        if (this.gameTime.hour >= 24) {
            this.gameTime.hour = 8; // Start next day at 8 AM
            this.gameTime.day++;
            
            // Start new day
            this.startNewDay();
        }
        
        // Update time display
        const hourStr = this.gameTime.hour.toString().padStart(2, '0');
        const minuteStr = this.gameTime.minute.toString().padStart(2, '0');
        this.timeDisplay.setText(`Day ${this.gameTime.day} | ${hourStr}:${minuteStr}`);
        
        // Update lighting based on time
        this.updateLighting();
    }

    updatePlayerHourly() {
        // Natural energy regeneration
        if (this.gameTime.hour >= 23 || this.gameTime.hour < 6) {
            // Sleeping hours - faster regeneration
            this.playerData.energy = Math.min(100, this.playerData.energy + 20);
        } else {
            // Awake hours - slower regeneration
            this.playerData.energy = Math.min(100, this.playerData.energy + 5);
        }
        
        // Natural happiness decay during stressful hours
        if (this.gameTime.hour >= 9 && this.gameTime.hour <= 17) {
            this.playerData.happiness = Math.max(0, this.playerData.happiness - 1);
        }
        
        this.updateUI();
    }

    startNewDay() {
        // Advance player day
        this.playerData.nextDay();
        
        // Check for random events
        this.triggerRandomEvent();
        
        // Update goals
        this.playerData.updateGoals();
        
        // Show day summary
        this.showDaySummary();
        
        // Save game
        this.saveGame();
    }

    triggerRandomEvent() {
        const events = [
            {
                probability: 0.1,
                type: 'WINDFALL',
                message: 'You received a scholarship award of ₹2,000!',
                effect: () => {
                    this.playerData.money += 2000;
                    this.showNotification('💰 Scholarship Award: +₹2,000');
                }
            },
            {
                probability: 0.08,
                type: 'EMERGENCY',
                message: 'Unexpected medical expense: ₹1,500',
                effect: () => {
                    if (this.playerData.money >= 1500) {
                        this.playerData.money -= 1500;
                        this.showNotification('🏥 Medical Expense: -₹1,500');
                    } else {
                        this.playerData.happiness -= 20;
                        this.showNotification('😟 Couldn\'t pay medical bill. Happiness decreased.');
                    }
                }
            },
            {
                probability: 0.05,
                type: 'INVESTMENT_GROWTH',
                message: 'Your mutual fund investment grew by 8%!',
                effect: () => {
                    const growth = Math.floor(this.playerData.inventory.investments * 0.08);
                    this.playerData.inventory.investments += growth;
                    this.showNotification(`📈 Investment Growth: +₹${growth}`);
                }
            }
        ];
        
        events.forEach(event => {
            if (Math.random() < event.probability) {
                event.effect();
                this.showNotification(event.message);
            }
        });
    }

    updateLighting() {
        // Adjust lighting based on time of day
        let brightness = 1.0;
        
        if (this.gameTime.hour >= 18 || this.gameTime.hour < 6) {
            // Night time
            brightness = 0.3;
        } else if (this.gameTime.hour >= 6 && this.gameTime.hour < 8) {
            // Morning
            brightness = 0.7;
        } else if (this.gameTime.hour >= 17 && this.gameTime.hour < 18) {
            // Evening
            brightness = 0.5;
        }
        
        this.cameras.main.setAlpha(brightness);
    }

    update() {
        if (!this.player) return;
        
        // Handle player movement
        this.handlePlayerMovement();
        
        // Check for NPC interactions
        this.checkNPCInteractions();
        
        // Check for building proximity
        this.checkBuildingProximity();
        
        // Update player animation
        this.updatePlayerAnimation();
    }

    handlePlayerMovement() {
        let velocityX = 0;
        let velocityY = 0;
        
        // Keyboard controls
        if (this.cursors.left.isDown || this.keys.A.isDown) {
            velocityX = -this.player.speed;
        } else if (this.cursors.right.isDown || this.keys.D.isDown) {
            velocityX = this.player.speed;
        }
        
        if (this.cursors.up.isDown || this.keys.W.isDown) {
            velocityY = -this.player.speed;
        } else if (this.cursors.down.isDown || this.keys.S.isDown) {
            velocityY = this.player.speed;
        }
        
        // Normalize diagonal movement
        if (velocityX !== 0 && velocityY !== 0) {
            velocityX *= 0.7071; // 1/√2
            velocityY *= 0.7071;
        }
        
        this.player.setVelocity(velocityX, velocityY);
        
        // Consume energy based on movement
        if (velocityX !== 0 || velocityY !== 0) {
            this.playerData.energy = Math.max(0, this.playerData.energy - 0.1);
            this.updateUI();
        }
    }

    updatePlayerAnimation() {
        if (this.player.body.velocity.x !== 0 || this.player.body.velocity.y !== 0) {
            this.player.anims.play('player-walk', true);
            
            // Flip sprite based on direction
            if (this.player.body.velocity.x < 0) {
                this.player.setFlipX(true);
            } else if (this.player.body.velocity.x > 0) {
                this.player.setFlipX(false);
            }
        } else {
            this.player.anims.stop();
        }
    }

    checkNPCInteractions() {
        const interactionDistance = 50;
        
        this.npcs.forEach(npc => {
            const distance = Phaser.Math.Distance.Between(
                this.player.x, this.player.y,
                npc.sprite.x, npc.sprite.y
            );
            
            if (distance < interactionDistance) {
                // Show interaction prompt
                if (!npc.interactionPrompt) {
                    npc.interactionPrompt = this.add.text(
                        npc.sprite.x,
                        npc.sprite.y - 40,
                        'Press E to talk',
                        {
                            font: '12px Arial',
                            fill: '#FFFF00',
                            backgroundColor: 'rgba(0,0,0,0.5)',
                            padding: { x: 5, y: 2 }
                        }
                    ).setOrigin(0.5);
                }
                
                // Check for interaction key
                if (Phaser.Input.Keyboard.JustDown(this.keys.E)) {
                    this.talkToNPC(npc.config);
                }
            } else if (npc.interactionPrompt) {
                npc.interactionPrompt.destroy();
                npc.interactionPrompt = null;
            }
        });
    }

    checkBuildingProximity() {
        const interactionDistance = 60;
        
        this.buildings.forEach(building => {
            const distance = Phaser.Math.Distance.Between(
                this.player.x, this.player.y,
                building.sprite.x, building.sprite.y
            );
            
            if (distance < interactionDistance) {
                // Show interaction prompt
                if (!building.interactionPrompt) {
                    building.interactionPrompt = this.add.text(
                        building.sprite.x,
                        building.sprite.y - building.config.height / 2 - 30,
                        'Press SPACE to enter',
                        {
                            font: '12px Arial',
                            fill: '#FFFF00',
                            backgroundColor: 'rgba(0,0,0,0.5)',
                            padding: { x: 5, y: 2 }
                        }
                    ).setOrigin(0.5);
                }
                
                // Check for interaction key
                if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) {
                    this.enterBuilding(building.config);
                }
            } else if (building.interactionPrompt) {
                building.interactionPrompt.destroy();
                building.interactionPrompt = null;
            }
        });
    }

    talkToNPC(npc) {
        // Check if player has enough energy
        if (this.playerData.energy < 10) {
            this.showNotification('😴 Too tired to talk. Rest first.');
            return;
        }
        
        // Consume energy
        this.playerData.energy -= 10;
        
        // Show dialogue
        this.showDialogue(npc.name, npc.dialogue);
        
        // Gain knowledge from talking to professor
        if (npc.name === 'Professor') {
            this.playerData.gainKnowledge(5);
            this.showNotification('📚 Gained knowledge from professor');
        }
        
        this.updateUI();
    }

    enterBuilding(building) {
        // Check if player has enough energy
        if (this.playerData.energy < 20) {
            this.showNotification('😴 Too tired to go inside. Rest first.');
            return;
        }
        
        // Consume energy
        this.playerData.energy -= 20;
        
        // Show building entry effect
        this.showBuildingEntryEffect(building);
        
        // Get building-specific decisions
        const decisions = this.decisionSystem.getBuildingDecisions(building.type);
        
        if (decisions.length > 0) {
            // Randomly select a decision
            const randomDecision = decisions[Math.floor(Math.random() * decisions.length)];
            
            // Show decision after delay
            this.time.delayedCall(500, () => {
                this.showDecision(randomDecision);
            });
        } else {
            // Generic building interaction
            switch(building.type) {
                case 'HOSTEL':
                    this.restAtHostel();
                    break;
                case 'GYM':
                    this.exerciseAtGym();
                    break;
                default:
                    this.showNotification(`Entered ${building.label}`);
            }
        }
        
        this.updateUI();
    }

    showBuildingEntryEffect(building) {
        // Create entry effect
        const effect = this.add.graphics();
        effect.fillStyle(building.color, 0.3);
        effect.fillCircle(building.x, building.y, 50);
        
        // Animate effect
        this.tweens.add({
            targets: effect,
            scale: 2,
            alpha: 0,
            duration: 500,
            onComplete: () => effect.destroy()
        });
    }

    showDecision(decision) {
        // Pause game
        this.scene.pause();
        
        // Create decision data for DecisionScene
        const decisionData = {
            id: decision.id,
            title: decision.title,
            description: decision.description,
            scenario: decision.scenario,
            options: decision.options,
            category: decision.category,
            difficulty: decision.difficulty,
            returnScene: 'CampusScene',
            player: this.playerData
        };
        
        // Launch DecisionScene
        this.scene.launch('DecisionScene', decisionData);
    }

    restAtHostel() {
        // Rest restores energy and happiness
        const energyGain = 40;
        const happinessGain = 15;
        
        this.playerData.energy = Math.min(100, this.playerData.energy + energyGain);
        this.playerData.happiness = Math.min(100, this.playerData.happiness + happinessGain);
        
        // Advance time by 2 hours
        this.gameTime.hour += 2;
        if (this.gameTime.hour >= 24) {
            this.gameTime.hour -= 24;
            this.gameTime.day++;
        }
        
        this.showNotification(`💤 Rested at hostel: +${energyGain} Energy, +${happinessGain} Happiness`);
        this.updateUI();
    }

    exerciseAtGym() {
        // Exercise improves health but consumes energy
        const healthGain = 10;
        const energyCost = 30;
        
        if (this.playerData.energy >= energyCost) {
            this.playerData.energy -= energyCost;
            this.playerData.health = Math.min(100, this.playerData.health + healthGain);
            this.showNotification(`🏋️ Exercised: +${healthGain} Health, -${energyCost} Energy`);
        } else {
            this.showNotification('😫 Too tired to exercise');
        }
        
        this.updateUI();
    }

    showDialogue(character, text) {
        // Create dialogue box
        const dialogueBox = this.add.rectangle(400, 500, 700, 150, 0x000000, 0.8)
            .setStrokeStyle(2, 0x4CAF50);
        
        const characterName = this.add.text(100, 450, character + ':', {
            font: '20px Arial',
            fill: '#4CAF50',
            fontStyle: 'bold'
        });
        
        const dialogueText = this.add.text(100, 480, text, {
            font: '18px Arial',
            fill: '#FFFFFF',
            wordWrap: { width: 600 }
        });
        
        const closeButton = this.add.text(700, 450, '✕', {
            font: '24px Arial',
            fill: '#FFFFFF'
        })
        .setInteractive()
        .on('pointerdown', () => {
            dialogueBox.destroy();
            characterName.destroy();
            dialogueText.destroy();
            closeButton.destroy();
        });
    }

    showNotification(message) {
        // Add to queue
        this.notificationQueue.push(message);
        
        // Show if not already showing
        if (!this.isShowingNotification) {
            this.showNextNotification();
        }
    }

    showNextNotification() {
        if (this.notificationQueue.length === 0) {
            this.isShowingNotification = false;
            return;
        }
        
        this.isShowingNotification = true;
        const message = this.notificationQueue.shift();
        
        // Create notification
        const notification = this.add.text(400, 100, message, {
            font: '16px Arial',
            fill: '#FFFFFF',
            backgroundColor: '#2196F3',
            padding: { x: 20, y: 10 },
            align: 'center'
        }).setOrigin(0.5);
        
        // Animate notification
        this.tweens.add({
            targets: notification,
            y: 150,
            alpha: 0,
            delay: 2000,
            duration: 500,
            onComplete: () => {
                notification.destroy();
                this.showNextNotification();
            }
        });
    }

    showDaySummary() {
        const summary = `
            Day ${this.gameTime.day - 1} Summary:
            Money: ₹${this.playerData.money}
            Savings: ₹${this.playerData.savings}
            Knowledge: ${this.playerData.knowledge}%
            Happiness: ${this.playerData.happiness}%
            Score: ${this.playerData.score}
        `;
        
        this.showDialogue('Daily Report', summary);
    }

    showTutorial() {
        if (!localStorage.getItem('moneyBuddyTutorialShown')) {
            const tutorial = `
                Welcome to Money Buddy!
                
                Controls:
                • Arrow Keys or WASD: Move
                • SPACE: Enter buildings
                • E: Talk to NPCs
                
                Gameplay:
                • Manage money, happiness, knowledge, and energy
                • Enter buildings for financial decisions
                • Talk to NPCs for advice
                • Rest at hostel to recover energy
                
                Goal: Make wise financial decisions and survive!
            `;
            
            this.showDialogue('Tutorial', tutorial);
            localStorage.setItem('moneyBuddyTutorialShown', 'true');
        }
    }

    updateUI() {
        // Update HTML UI
        document.getElementById('money').textContent = `₹${this.playerData.money}`;
        document.getElementById('savings').textContent = `₹${this.playerData.savings}`;
        document.getElementById('knowledge').textContent = this.playerData.knowledge;
        document.getElementById('happiness').textContent = this.playerData.happiness;
        
        // Update in-game indicators
        if (this.moneyIndicator) {
            this.moneyIndicator.setText(`₹${this.playerData.money}`);
            this.happinessIndicator.setText(`😊 ${this.playerData.happiness}%`);
            this.knowledgeIndicator.setText(`📚 ${this.playerData.knowledge}%`);
            this.energyIndicator.setText(`⚡ ${this.playerData.energy}%`);
        }
    }

    saveGame() {
        this.gameData.player = this.playerData;
        this.gameData.gameTime = this.gameTime;
        this.gameData.lastSaved = new Date().toISOString();
        
        localStorage.setItem('moneyBuddySave', JSON.stringify(this.gameData));
        
        // Show save confirmation
        this.showNotification('💾 Game saved');
    }

    startGameLoop() {
        // Main game loop
        this.time.addEvent({
            delay: 1000, // Update every second
            callback: this.gameLoop,
            callbackScope: this,
            loop: true
        });
    }

    gameLoop() {
        // Update player state
        const gameState = this.playerData.update(1); // 1 second delta
        
        // Check for game over
        if (gameState !== 'CONTINUE') {
            this.gameOver(gameState);
        }
        
        // Update UI
        this.updateUI();
    }

    gameOver(reason) {
        // Pause game
        this.scene.pause();
        
        // Calculate final score
        const finalScore = this.playerData.score;
        const daysSurvived = this.gameTime.day;
        
        // Show game over screen
        const gameOverText = `
            GAME OVER - ${reason}
            
            Final Score: ${finalScore}
            Days Survived: ${daysSurvived}
            Money: ₹${this.playerData.money}
            Savings: ₹${this.playerData.savings}
            
            Press R to restart
        `;
        
        const gameOverBox = this.add.rectangle(400, 300, 600, 400, 0x000000, 0.9)
            .setStrokeStyle(4, 0xFF0000);
        
        const gameOverTitle = this.add.text(400, 200, 'GAME OVER', {
            font: '48px Arial',
            fill: '#FF0000',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        const gameOverMessage = this.add.text(400, 300, gameOverText, {
            font: '20px Arial',
            fill: '#FFFFFF',
            align: 'center'
        }).setOrigin(0.5);
        
        // Restart on R key
        this.input.keyboard.once('keydown-R', () => {
            this.scene.restart();
        });
    }

    setupUIEvents() {
        // Inventory button
        document.getElementById('btn-inventory').addEventListener('click', () => {
            this.showInventory();
        });
        
        // Jobs button
        document.getElementById('btn-jobs').addEventListener('click', () => {
            this.showJobOpportunities();
        });
        
        // Education button
        document.getElementById('btn-education').addEventListener('click', () => {
            this.showLearningOpportunities();
        });
        
        // Settings button
        document.getElementById('btn-settings').addEventListener('click', () => {
            this.showSettings();
        });
    }

    showInventory() {
        // Create inventory modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Financial Status</h3>
                <div class="inventory-grid">
                    <div class="inventory-item">
                        <h4><i class="fas fa-money-bill-wave"></i> Cash</h4>
                        <p>₹${this.playerData.money}</p>
                    </div>
                    <div class="inventory-item">
                        <h4><i class="fas fa-university"></i> Savings</h4>
                        <p>₹${this.playerData.savings}</p>
                    </div>
                    <div class="inventory-item">
                        <h4><i class="fas fa-chart-line"></i> Investments</h4>
                        <p>₹${this.playerData.inventory.investments}</p>
                    </div>
                    <div class="inventory-item">
                        <h4><i class="fas fa-credit-card"></i> Expenses</h4>
                        <p>₹${this.playerData.inventory.expenses}/month</p>
                    </div>
                </div>
                <div class="financial-health">
                    <h4>Financial Health: ${this.playerData.getFinancialHealth().rating}</h4>
                    <p>Emergency Fund: ${this.playerData.getFinancialHealth().emergencyFundMonths} months</p>
                </div>
                <button id="close-inventory">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        document.getElementById('close-inventory').onclick = () => {
            document.body.removeChild(modal);
        };
    }

    showJobOpportunities() {
        const jobs = [
            {
                title: 'Library Assistant',
                pay: '₹100/hour',
                hours: '10 hours/week',
                requirement: 'Knowledge > 60',
                description: 'Help organize books and assist students'
            },
            {
                title: 'Tutor',
                pay: '₹200/hour',
                hours: '5 hours/week',
                requirement: 'Knowledge > 80',
                description: 'Tutor first-year students'
            },
            {
                title: 'Cafe Server',
                pay: '₹80/hour',
                hours: '15 hours/week',
                requirement: 'None',
                description: 'Part-time work at campus cafe'
            }
        ];
        
        const availableJobs = jobs.filter(job => {
            if (job.requirement === 'None') return true;
            if (job.requirement.includes('Knowledge')) {
                const required = parseInt(job.requirement.match(/\d+/)[0]);
                return this.playerData.knowledge >= required;
            }
            return false;
        });
        
        let jobsHTML = '<h3>Job Opportunities</h3>';
        availableJobs.forEach(job => {
            jobsHTML += `
                <div class="job-item">
                    <h4>${job.title}</h4>
                    <p>${job.description}</p>
                    <p><strong>Pay:</strong> ${job.pay}</p>
                    <p><strong>Hours:</strong> ${job.hours}</p>
                    <button class="apply-job" data-job="${job.title}">Apply</button>
                </div>
            `;
        });
        
        if (availableJobs.length === 0) {
            jobsHTML += '<p>No jobs available. Improve your skills!</p>';
        }
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                ${jobsHTML}
                <button id="close-jobs">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners for apply buttons
        modal.querySelectorAll('.apply-job').forEach(button => {
            button.addEventListener('click', (e) => {
                const jobTitle = e.target.dataset.job;
                this.applyForJob(jobTitle);
                document.body.removeChild(modal);
            });
        });
        
        document.getElementById('close-jobs').onclick = () => {
            document.body.removeChild(modal);
        };
    }

    applyForJob(jobTitle) {
        let income = 0;
        let message = '';
        
        switch(jobTitle) {
            case 'Library Assistant':
                income = 1000; // Weekly income
                message = 'Congratulations! You got the Library Assistant job. Earn ₹1,000/week.';
                break;
            case 'Tutor':
                income = 1000; // Weekly income
                message = 'Congratulations! You got the Tutor job. Earn ₹1,000/week.';
                break;
            case 'Cafe Server':
                income = 1200; // Weekly income
                message = 'Congratulations! You got the Cafe Server job. Earn ₹1,200/week.';
                break;
        }
        
        this.playerData.money += income;
        this.showNotification(message);
        this.updateUI();
    }

    showLearningOpportunities() {
        const opportunities = [
            {
                title: 'Financial Literacy Workshop',
                cost: 'Free',
                time: '2 hours',
                benefit: '+10 Knowledge, +5 Financial Skill',
                description: 'Learn basic financial management'
            },
            {
                title: 'Investment Seminar',
                cost: '₹500',
                time: '3 hours',
                benefit: '+15 Knowledge, +10 Financial Skill',
                description: 'Learn about stock market investing'
            },
            {
                title: 'Online Course',
                cost: '₹1,000',
                time: '10 hours',
                benefit: '+25 Knowledge, +15 Financial Skill',
                description: 'Comprehensive personal finance course'
            }
        ];
        
        let opportunitiesHTML = '<h3>Learning Opportunities</h3>';
        opportunities.forEach(opp => {
            opportunitiesHTML += `
                <div class="learning-item">
                    <h4>${opp.title}</h4>
                    <p>${opp.description}</p>
                    <p><strong>Cost:</strong> ${opp.cost}</p>
                    <p><strong>Time:</strong> ${opp.time}</p>
                    <p><strong>Benefit:</strong> ${opp.benefit}</p>
                    <button class="enroll-learning" data-title="${opp.title}">Enroll</button>
                </div>
            `;
        });
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                ${opportunitiesHTML}
                <button id="close-learning">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelectorAll('.enroll-learning').forEach(button => {
            button.addEventListener('click', (e) => {
                const title = e.target.dataset.title;
                this.enrollInLearning(title);
                document.body.removeChild(modal);
            });
        });
        
        document.getElementById('close-learning').onclick = () => {
            document.body.removeChild(modal);
        };
    }

    enrollInLearning(title) {
        let cost = 0;
        let knowledgeGain = 0;
        let skillGain = 0;
        let message = '';
        
        switch(title) {
            case 'Financial Literacy Workshop':
                cost = 0;
                knowledgeGain = 10;
                skillGain = 5;
                message = 'Workshop completed! Gained knowledge and financial skills.';
                break;
            case 'Investment Seminar':
                cost = 500;
                knowledgeGain = 15;
                skillGain = 10;
                message = 'Seminar completed! Better understanding of investments.';
                break;
            case 'Online Course':
                cost = 1000;
                knowledgeGain = 25;
                skillGain = 15;
                message = 'Course completed! Significant improvement in financial knowledge.';
                break;
        }
        
        if (this.playerData.money >= cost) {
            this.playerData.money -= cost;
            this.playerData.gainKnowledge(knowledgeGain);
            this.playerData.skills.financial_literacy += skillGain;
            this.showNotification(message);
        } else {
            this.showNotification('Not enough money to enroll.');
        }
        
        this.updateUI();
    }

    showSettings() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Settings</h3>
                <div class="setting-item">
                    <label>Sound Effects:</label>
                    <input type="checkbox" id="sound-toggle" checked>
                </div>
                <div class="setting-item">
                    <label>Music:</label>
                    <input type="checkbox" id="music-toggle" checked>
                </div>
                <div class="setting-item">
                    <label>Game Speed:</label>
                    <select id="game-speed">
                        <option value="1">Slow</option>
                        <option value="2" selected>Normal</option>
                        <option value="3">Fast</option>
                    </select>
                </div>
                <div class="setting-item">
                    <button id="save-game">Save Game</button>
                    <button id="load-game">Load Game</button>
                    <button id="reset-game">Reset Game</button>
                </div>
                <div class="setting-item">
                    <button id="close-settings">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Event listeners
        document.getElementById('save-game').onclick = () => {
            this.saveGame();
            this.showNotification('Game saved successfully!');
        };
        
        document.getElementById('load-game').onclick = () => {
            this.initializeGameData();
            this.showNotification('Game loaded!');
        };
        
        document.getElementById('reset-game').onclick = () => {
            if (confirm('Are you sure? This will delete all progress.')) {
                localStorage.removeItem('moneyBuddySave');
                this.scene.restart();
            }
        };
        
        document.getElementById('close-settings').onclick = () => {
            document.body.removeChild(modal);
        };
    }

    addEnvironment() {
        // Add trees
        for (let i = 0; i < 10; i++) {
            const x = Phaser.Math.Between(50, 750);
            const y = Phaser.Math.Between(50, 550);
            this.add.circle(x, y, 20, 0x228B22);
        }
        
        // Add benches
        const benches = [
            { x: 300, y: 250 },
            { x: 500, y: 250 },
            { x: 300, y: 350 },
            { x: 500, y: 350 }
        ];
        
        benches.forEach(bench => {
            this.add.rectangle(bench.x, bench.y, 60, 10, 0x8B4513);
        });
        
        // Add street lamps
        const lamps = [
            { x: 150, y: 300 },
            { x: 650, y: 300 },
            { x: 400, y: 100 },
            { x: 400, y: 500 }
        ];
        
        lamps.forEach(lamp => {
            this.add.rectangle(lamp.x, lamp.y, 5, 40, 0x696969);
            this.add.circle(lamp.x, lamp.y - 25, 10, 0xFFD700);
        });
    }
}