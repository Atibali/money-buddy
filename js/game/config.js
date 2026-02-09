// config.js - Updated version
// Game Constants
const GameConstants = {
    PLAYER: {
        INITIAL_MONEY: 5000,
        INITIAL_SAVINGS: 1000,
        INITIAL_KNOWLEDGE: 50,
        INITIAL_HAPPINESS: 70,
        SPEED: 160
    },
    BUILDINGS: {
        LIBRARY: {
            name: 'Library',
            color: 0x87CEEB,
            decisions: ['STUDY', 'RESEARCH', 'READ']
        },
        BANK: {
            name: 'Bank',
            color: 0xFFD700,
            decisions: ['SAVE', 'WITHDRAW', 'INVEST']
        },
        MARKET: {
            name: 'Market',
            color: 0xFFB6C1,
            decisions: ['SHOP', 'SELL', 'BARGAIN']
        },
        HOSTEL: {
            name: 'Hostel',
            color: 0x98FB98,
            decisions: ['REST', 'COOK', 'CLEAN']
        }
    },
    DECISION_CATEGORIES: {
        STUDY: 'Study',
        FINANCE: 'Finance',
        SOCIAL: 'Social',
        HEALTH: 'Health',
        CAREER: 'Career'
    }
};

// Game Events
const GameEvents = {
    PLAYER_UPDATE: 'player-update',
    DAY_ADVANCE: 'day-advance',
    DECISION_TRIGGER: 'decision-trigger',
    GAME_OVER: 'game-over',
    ACHIEVEMENT_UNLOCKED: 'achievement-unlocked'
};

// Game Config - scenes will be added in main.js
const GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'phaser-game',
    backgroundColor: '#87CEEB',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [], // Empty array, will be populated in main.js
    pixelArt: true
};