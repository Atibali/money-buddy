class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Display loading screen
        this.createLoadingScreen();
        
        // No external images here; keep preload lightweight and offline-safe
        
        // Initialize game data - don't try to load JSON files
        this.initGameData();
    }

    createLoadingScreen() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Loading text
        const loadingText = this.add.text(width / 2, height / 2 - 50, 'Loading Money Buddy...', {
            font: '24px Arial',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Progress bar background
        const progressBarBg = this.add.graphics();
        progressBarBg.fillStyle(0x222222, 0.8);
        progressBarBg.fillRoundedRect(width / 2 - 150, height / 2, 300, 30, 10);

        // Progress bar
        const progressBar = this.add.graphics();

        // Update progress bar
        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0x4CAF50, 1);
            progressBar.fillRoundedRect(width / 2 - 150, height / 2, 300 * value, 30, 10);
            
            // Update HTML progress bar
            const htmlProgress = document.querySelector('.progress');
            if (htmlProgress) {
                htmlProgress.style.width = `${value * 100}%`;
            }
        });

        // Complete loading
        this.load.on('complete', () => {
            this.scene.start('PreloadScene');
        });
    }

    create() {
        // Scene initialization complete
        console.log('BootScene: Game data initialized');
    }

    initGameData() {
        // Set up initial game state
        const gameData = {
            player: {
                name: 'Vikram Varma',
                money: 5000,
                savings: 1000,
                knowledge: 50,
                happiness: 70,
                day: 1,
                score: 0
            },
            inventory: {
                cash: 4000,
                bank: 1000,
                investments: 0,
                expenses: 2000
            }
        };

        localStorage.setItem('moneyBuddySave', JSON.stringify(gameData));
    }
}
