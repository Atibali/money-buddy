// Main game initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize game
    initGame();
    
    // Add CSS for notifications
    addNotificationStyles();
});

function initGame() {
    // Check if Phaser is available
    if (typeof Phaser === 'undefined') {
        console.error('Phaser not loaded!');
        return;
    }
    
    // Define scenes in the correct order
    const scenes = [BootScene, PreloadScene, MenuScene, CampusScene, DecisionScene];
    
    // Create a new config object with scenes
    const finalConfig = {
        ...GameConfig,
        scene: scenes
    };
    
    // Create game instance
    window.game = new Phaser.Game(finalConfig);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.game) {
            window.game.scale.resize(window.innerWidth, window.innerHeight);
        }
    });
    
    // Initialize game managers
    setTimeout(() => {
        if (window.gameManager) {
            window.gameManager.updateAllUI();
        }
    }, 1000);
}


function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            border-left: 5px solid #2196F3;
        }
        
        .notification.success {
            border-left-color: #4CAF50;
        }
        
        .notification.warning {
            border-left-color: #FF9800;
        }
        
        .notification.error {
            border-left-color: #F44336;
        }
        
        .notification.info {
            border-left-color: #2196F3;
        }
        
        .notification .close-notification {
            background: none;
            border: none;
            position: absolute;
            top: 5px;
            right: 5px;
            cursor: pointer;
            font-size: 1.2rem;
            color: #666;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .event-notification {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 2000;
            text-align: center;
            max-width: 400px;
            width: 90%;
            animation: popIn 0.3s ease;
        }
        
        @keyframes popIn {
            from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        .health-bar {
            width: 100%;
            height: 10px;
            background: #eee;
            border-radius: 5px;
            margin: 10px 0;
            overflow: hidden;
        }
        
        .health-fill {
            height: 100%;
            transition: width 0.3s;
        }
        
        .health-fill.poor { background: #F44336; }
        .health-fill.fair { background: #FF9800; }
        .health-fill.good { background: #4CAF50; }
        .health-fill.excellent { background: #2196F3; }
        
        .consequence {
            display: inline-block;
            margin-right: 5px;
            padding: 2px 5px;
            border-radius: 3px;
            font-size: 0.8rem;
        }
        
        .consequence.money { background: #E8F5E8; color: #2E7D32; }
        .consequence.savings { background: #E3F2FD; color: #1565C0; }
        .consequence.knowledge { background: #FFF3E0; color: #EF6C00; }
        .consequence.happiness { background: #F3E5F5; color: #7B1FA2; }
        
        .job-list, .resource-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
            margin-top: 20px;
        }
        
        .job-item, .resource-item {
            background: #f5f5f5;
            padding: 15px;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .job-item:hover, .resource-item:hover {
            background: #e3f2fd;
            transform: translateY(-2px);
        }
        
        .apply-job {
            background: #4CAF50;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 10px;
        }
        
        .time {
            float: right;
            background: #2196F3;
            color: white;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 0.8rem;
        }
    `;
    document.head.appendChild(style);
}

// Global functions for HTML onclick events
window.showDecision = function(decisionId) {
    const decisions = Decision.getSampleDecisions();
    const decision = decisions.find(d => d.id === decisionId) || decisions[0];
    window.UIManager.showDecision(decision);
};

window.nextDay = function() {
    if (window.gameManager) {
        const day = window.gameManager.nextDay();
        window.UIManager.showNotification(`Day ${day} completed!`, 'info');
    }
};

window.saveGame = function() {
    if (window.gameManager) {
        window.gameManager.saveGame();
        window.UIManager.showNotification('Game saved!', 'success');
    }
};

window.showTip = function() {
    const tip = Helpers.getFinancialTip();
    window.UIManager.showNotification(`💡 Tip: ${tip}`, 'info');
};

// Export data function
window.exportGameData = function() {
    if (window.gameManager) {
        const data = window.gameManager.getGameStats();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `money-buddy-save-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

// Import data function
window.importGameData = function(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (window.gameManager && data.player) {
                window.gameManager.player.load(data);
                window.gameManager.updateAllUI();
                window.UIManager.showNotification('Game data imported!', 'success');
            }
        } catch (error) {
            window.UIManager.showNotification('Error importing data!', 'error');
        }
    };
    reader.readAsText(file);
};

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // I - Inventory
    if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        window.UIManager.showInventory();
    }
    
    // S - Save
    if (e.key === 's' && e.ctrlKey) {
        e.preventDefault();
        window.saveGame();
    }
    
    // D - Next Day
    if (e.key === 'd' && e.ctrlKey) {
        e.preventDefault();
        window.nextDay();
    }
    
    // T - Show Tip
    if (e.key === 't' && e.ctrlKey) {
        e.preventDefault();
        window.showTip();
    }
    
    // Escape - Close all modals
    if (e.key === 'Escape') {
        window.UIManager.closeAllModals();
    }
});