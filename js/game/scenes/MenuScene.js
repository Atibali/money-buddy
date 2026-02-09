class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const { width, height } = this.cameras.main;

        // Background - Use the loaded campus image
        if (this.textures.exists('campus')) {
            this.add.image(width / 2, height / 2, 'campus').setScale(2);
        } else {
            // Fallback if image didn't load
            this.add.rectangle(width / 2, height / 2, width, height, 0x87CEEB);
        }

        // Title
        const title = this.add.text(width / 2, height / 4, 'MONEY BUDDY', {
            font: '64px Arial',
            fill: '#4CAF50',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Subtitle
        const subtitle = this.add.text(width / 2, height / 4 + 70, 'Financial Literacy Adventure', {
            font: '24px Arial',
            fill: '#FFFFFF',
            stroke: '#000',
            strokeThickness: 4
        }).setOrigin(0.5);

        // Buttons - Don't use sound since we're not loading audio
        const buttonStyle = {
            font: '24px Arial',
            fill: '#FFFFFF',
            backgroundColor: '#2196F3',
            padding: { x: 20, y: 10 },
            borderRadius: 10
        };

        // Start Button
        const startButton = this.add.text(width / 2, height / 2, 'START GAME', buttonStyle)
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerover', () => startButton.setStyle({ fill: '#FFEB3B' }))
            .on('pointerout', () => startButton.setStyle({ fill: '#FFFFFF' }))
            .on('pointerdown', () => {
                // Don't play sound
                this.scene.start('CampusScene');
            });

        // Load Game Button
        const loadButton = this.add.text(width / 2, height / 2 + 70, 'CONTINUE', {
            ...buttonStyle,
            backgroundColor: '#4CAF50'
        })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerover', () => loadButton.setStyle({ fill: '#FFEB3B' }))
            .on('pointerout', () => loadButton.setStyle({ fill: '#FFFFFF' }))
            .on('pointerdown', () => {
                this.loadGame();
            });

        // Settings Button
        const settingsButton = this.add.text(width / 2, height / 2 + 140, 'SETTINGS', {
            ...buttonStyle,
            backgroundColor: '#FF9800'
        })
            .setOrigin(0.5)
            .setInteractive()
            .on('pointerover', () => settingsButton.setStyle({ fill: '#FFEB3B' }))
            .on('pointerout', () => settingsButton.setStyle({ fill: '#FFFFFF' }))
            .on('pointerdown', () => {
                this.showSettings();
            });

        // Player info display
        this.displayPlayerInfo();
    }

    displayPlayerInfo() {
        const saveData = JSON.parse(localStorage.getItem('moneyBuddySave'));
        if (saveData) {
            const { width, height } = this.cameras.main;
            
            const infoText = `Player: ${saveData.player.name}\nDay: ${saveData.player.day}\nScore: ${saveData.player.score}`;
            
            this.add.text(width - 200, 50, infoText, {
                font: '18px Arial',
                fill: '#FFFFFF',
                backgroundColor: 'rgba(0,0,0,0.5)',
                padding: { x: 10, y: 10 }
            }).setOrigin(0.5);
        }
    }

    loadGame() {
        const saveData = localStorage.getItem('moneyBuddySave');
        if (saveData) {
            this.scene.start('CampusScene');
        } else {
            alert('No saved game found! Starting new game.');
            this.scene.start('CampusScene');
        }
    }

    showSettings() {
        // Create settings modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Settings</h3>
                <div class="setting-item">
                    <label>Sound Effects: </label>
                    <input type="checkbox" id="sound-toggle" checked>
                </div>
                <div class="setting-item">
                    <button id="close-settings">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listener
        document.getElementById('close-settings').onclick = () => {
            document.body.removeChild(modal);
        };
    }
}