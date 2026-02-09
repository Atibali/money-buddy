class UIManager {
    constructor() {
        this.modals = {};
        this.notifications = [];
        this.init();
    }

    init() {
        // Initialize all UI components
        this.initModals();
        this.initButtons();
        this.initEventListeners();
    }

    initModals() {
        this.modals = {
            decision: document.getElementById('decision-modal'),
            inventory: document.getElementById('inventory-modal'),
            settings: document.createElement('div')
        };
    }

    initButtons() {
        // Inventory button
        document.getElementById('btn-inventory').addEventListener('click', () => {
            this.showInventory();
        });

        // Jobs button
        document.getElementById('btn-jobs').addEventListener('click', () => {
            this.showJobMarket();
        });

        // Education button
        document.getElementById('btn-education').addEventListener('click', () => {
            this.showLearningResources();
        });

        // Settings button
        document.getElementById('btn-settings').addEventListener('click', () => {
            this.showSettings();
        });

        // Close buttons for modals
        document.querySelectorAll('.close-modal').forEach(button => {
            button.addEventListener('click', () => {
                this.closeAllModals();
            });
        });
    }

    initEventListeners() {
        // Escape key closes modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });

        // Click outside modal to close
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });
    }

    showInventory() {
        this.closeAllModals();
        this.modals.inventory.classList.remove('hidden');
        
        // Update inventory data
        if (window.gameManager && window.gameManager.player) {
            const player = window.gameManager.player;
            const financialStatus = player.getFinancialStatus();
            
            // Update inventory items
            document.getElementById('cash-amount').textContent = `₹${player.money}`;
            document.getElementById('bank-amount').textContent = `₹${player.savings}`;
            document.getElementById('investment-amount').textContent = `₹${player.inventory.investments}`;
            document.getElementById('expenses-amount').textContent = `₹${player.inventory.expenses}`;
            
            // Add financial health indicator
            let healthElement = document.querySelector('.financial-health');
            if (!healthElement) {
                healthElement = document.createElement('div');
                healthElement.className = 'financial-health';
                document.querySelector('.inventory-grid').appendChild(healthElement);
            }
            
            const healthScore = financialStatus.financialHealth;
            let healthClass = 'poor';
            if (healthScore > 70) healthClass = 'excellent';
            else if (healthScore > 50) healthClass = 'good';
            else if (healthScore > 30) healthClass = 'fair';
            
            healthElement.innerHTML = `
                <h4><i class="fas fa-heartbeat"></i> Financial Health</h4>
                <div class="health-bar">
                    <div class="health-fill ${healthClass}" style="width: ${healthScore}%"></div>
                </div>
                <p>Score: ${healthScore}/100</p>
            `;
        }
    }

    showJobMarket() {
        this.showModal('job-market', `
            <h3>Available Jobs</h3>
            <div class="job-list">
                <div class="job-item">
                    <h4><i class="fas fa-coffee"></i> Cafe Assistant</h4>
                    <p>Pay: ₹150/hour</p>
                    <p>Time: 4 hours/day</p>
                    <button class="apply-job" data-job="cafe">Apply</button>
                </div>
                <div class="job-item">
                    <h4><i class="fas fa-book"></i> Library Helper</h4>
                    <p>Pay: ₹120/hour</p>
                    <p>Time: 3 hours/day</p>
                    <button class="apply-job" data-job="library">Apply</button>
                </div>
                <div class="job-item">
                    <h4><i class="fas fa-laptop"></i> Freelance Tutor</h4>
                    <p>Pay: ₹200/hour</p>
                    <p>Flexible hours</p>
                    <button class="apply-job" data-job="tutor">Apply</button>
                </div>
            </div>
        `);
        
        // Add job application handlers
        document.querySelectorAll('.apply-job').forEach(button => {
            button.addEventListener('click', (e) => {
                const job = e.target.dataset.job;
                this.applyForJob(job);
            });
        });
    }

    showLearningResources() {
        this.showModal('learning-resources', `
            <h3>Financial Learning Resources</h3>
            <div class="resource-list">
                <div class="resource-item" onclick="UIManager.studyTopic('budgeting')">
                    <h4><i class="fas fa-chart-pie"></i> Budgeting Basics</h4>
                    <p>Learn how to create and manage a budget</p>
                    <span class="time">30 mins</span>
                </div>
                <div class="resource-item" onclick="UIManager.studyTopic('saving')">
                    <h4><i class="fas fa-piggy-bank"></i> Smart Saving</h4>
                    <p>Techniques to build your savings</p>
                    <span class="time">45 mins</span>
                </div>
                <div class="resource-item" onclick="UIManager.studyTopic('investing')">
                    <h4><i class="fas fa-chart-line"></i> Investment Basics</h4>
                    <p>Introduction to stocks and mutual funds</p>
                    <span class="time">60 mins</span>
                </div>
                <div class="resource-item" onclick="UIManager.studyTopic('scams')">
                    <h4><i class="fas fa-shield-alt"></i> Avoiding Scams</h4>
                    <p>How to identify and avoid financial scams</p>
                    <span class="time">40 mins</span>
                </div>
            </div>
        `);
    }

    showSettings() {
        this.showModal('settings', `
            <h3>Game Settings</h3>
            <div class="settings-grid">
                <div class="setting-item">
                    <label for="volume">Volume</label>
                    <input type="range" id="volume" min="0" max="100" value="50">
                </div>
                <div class="setting-item">
                    <label for="game-speed">Game Speed</label>
                    <select id="game-speed">
                        <option value="0.5">Slow</option>
                        <option value="1" selected>Normal</option>
                        <option value="2">Fast</option>
                    </select>
                </div>
                <div class="setting-item">
                    <button id="save-game">Save Game</button>
                    <button id="load-game">Load Game</button>
                </div>
                <div class="setting-item">
                    <button id="reset-game">Reset Game</button>
                    <button id="export-data">Export Data</button>
                </div>
            </div>
        `);
        
        // Add settings handlers
        document.getElementById('save-game').addEventListener('click', () => {
            if (window.gameManager) window.gameManager.saveGame();
            this.showNotification('Game saved successfully!', 'success');
        });
        
        document.getElementById('reset-game').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset the game? All progress will be lost.')) {
                if (window.gameManager) window.gameManager.resetGame();
                this.showNotification('Game reset', 'info');
                this.closeAllModals();
            }
        });
    }

    showModal(id, content) {
        this.closeAllModals();
        
        let modal = this.modals[id];
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal';
            modal.id = `${id}-modal`;
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="close-modal">×</button>
                    ${content}
                </div>
            `;
            document.body.appendChild(modal);
            this.modals[id] = modal;
            
            // Add close button listener
            modal.querySelector('.close-modal').addEventListener('click', () => {
                this.closeAllModals();
            });
        }
        
        modal.classList.remove('hidden');
    }

    closeAllModals() {
        Object.values(this.modals).forEach(modal => {
            if (modal && modal.classList) {
                modal.classList.add('hidden');
            }
        });
        
        // Also hide any other modals
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <p>${message}</p>
            <button class="close-notification">×</button>
        `;
        
        notification.querySelector('.close-notification').addEventListener('click', () => {
            notification.remove();
        });
        
        document.getElementById('game-container').appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
        
        this.notifications.push(notification);
    }

    updatePlayerStats(player) {
        const stats = [
            { id: 'money', value: `₹${player.money}` },
            { id: 'savings', value: `₹${player.savings}` },
            { id: 'knowledge', value: player.knowledge },
            { id: 'happiness', value: player.happiness }
        ];
        
        stats.forEach(stat => {
            const element = document.getElementById(stat.id);
            if (element) {
                element.textContent = stat.value;
            }
        });
    }

    showDecision(decisionData) {
        const modal = this.modals.decision;
        const title = document.getElementById('decision-title');
        const text = document.getElementById('decision-text');
        const options = document.getElementById('decision-options');
        
        title.textContent = decisionData.title;
        text.textContent = decisionData.description || decisionData.scenario;
        options.innerHTML = '';
        
        if (decisionData.options) {
            decisionData.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'decision-option';
                button.innerHTML = `
                    <h4>${option.text}</h4>
                    ${option.consequences ? 
                        `<p>${Object.entries(option.consequences)
                            .map(([key, value]) => `<span class="consequence ${key}">${key}: ${value > 0 ? '+' : ''}${value}</span>`)
                            .join(' ')}</p>` : 
                        ''
                    }
                `;
                
                button.addEventListener('click', () => {
                    if (window.gameManager && decisionData.evaluateChoice) {
                        const result = decisionData.evaluateChoice(index, window.gameManager.player);
                        this.showNotification(result.result, result.isCorrect ? 'success' : 'warning');
                        this.updatePlayerStats(window.gameManager.player);
                    }
                    this.closeAllModals();
                });
                
                options.appendChild(button);
            });
        }
        
        modal.classList.remove('hidden');
    }

    static studyTopic(topic) {
        const topics = {
            'budgeting': { knowledge: +15, time: 30 },
            'saving': { knowledge: +20, time: 45 },
            'investing': { knowledge: +25, time: 60 },
            'scams': { knowledge: +30, time: 40 }
        };
        
        if (window.gameManager && topics[topic]) {
            const gain = topics[topic];
            window.gameManager.player.gainKnowledge(gain.knowledge);
            window.gameManager.nextDay(); // Time passes
            window.UIManager.showNotification(`Studied ${topic}! Gained ${gain.knowledge} knowledge points.`, 'success');
            window.UIManager.updatePlayerStats(window.gameManager.player);
        }
    }

    applyForJob(job) {
        const jobs = {
            'cafe': { pay: 600, hours: 4, happiness: -5 },
            'library': { pay: 360, hours: 3, happiness: 0 },
            'tutor': { pay: 400, hours: 2, happiness: +5 }
        };
        
        if (window.gameManager && jobs[job]) {
            const jobDetails = jobs[job];
            window.gameManager.player.addMoney(jobDetails.pay);
            window.gameManager.player.changeHappiness(jobDetails.happiness);
            window.gameManager.nextDay(); // Time passes for work
            
            this.showNotification(
                `Worked as ${job}! Earned ₹${jobDetails.pay} for ${jobDetails.hours} hours of work.`,
                'success'
            );
            this.updatePlayerStats(window.gameManager.player);
            this.closeAllModals();
        }
    }
}

// Create global UI manager instance
window.UIManager = new UIManager();