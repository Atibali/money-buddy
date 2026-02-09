class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        // Load local assets so the game works offline
        this.load.image('campus', 'assets/images/backgrounds/campus.png');
        this.load.image('vikram', 'assets/images/characters/vikram.png');
        
        // Create colored rectangles for animations (no sprite sheets needed)
        this.createPlaceholderAssets();
        
        // Don't load audio for now to avoid errors
        console.log('PreloadScene: Using local assets + generated placeholders');
    }

    createPlaceholderAssets() {
        // Create simple colored rectangle textures
        this.createColoredTexture('player-red', 32, 48, '#FF0000');
        this.createColoredTexture('player-blue', 32, 48, '#2196F3');
        this.createColoredTexture('player-green', 32, 48, '#4CAF50');

        // UI placeholders
        this.createColoredTexture('button', 200, 50, '#2196F3');
        this.createColoredTexture('panel', 400, 300, '#FFFFFF');
        this.createColoredTexture('icon-money', 32, 32, '#FFD700');
        this.createColoredTexture('icon-savings', 32, 32, '#FFB6C1');

        // Character/background placeholders
        this.createColoredTexture('friend', 64, 96, '#9C27B0');
        this.createColoredTexture('home', 800, 600, '#C8E6C9');
        this.createColoredTexture('market', 800, 600, '#FFE0B2');
        this.createColoredTexture('bank', 800, 600, '#BBDEFB');
    }
    
    createColoredTexture(key, width, height, color) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.strokeRect(0, 0, width, height);
        
        // Add to textures
        this.textures.addCanvas(key, canvas);
    }

    createAnimations() {
        // Simple animation using colored rectangles
        this.anims.create({
            key: 'player-walk',
            frames: [
                { key: 'player-red' },
                { key: 'player-blue' },
                { key: 'player-green' },
                { key: 'player-blue' }
            ],
            frameRate: 5,
            repeat: -1
        });
    }

    create() {
        // Create animations
        this.createAnimations();
        
        // Hide loading screen
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('game-ui').classList.remove('hidden');
        
        // Start main menu
        this.scene.start('MenuScene');
    }
}
