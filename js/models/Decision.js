// Decision.js
class DecisionSystem {
    constructor() {
        this.decisionLibrary = new Map();
        this.initializeDecisions();
        this.difficultyMultipliers = {
            easy: 1.0,
            medium: 1.5,
            hard: 2.0
        };
    }

    initializeDecisions() {
        // Study-related decisions
        this.addDecision({
            id: 'STUDY_001',
            title: 'Exam Preparation',
            category: GameConstants.DECISION_CATEGORIES.STUDY,
            difficulty: 'medium',
            description: 'Your exams are in 2 weeks. You can either study intensively or take it easy.',
            scenario: 'Studying hard will improve your knowledge but reduce happiness and energy. Taking it easy maintains happiness but might affect grades.',
            options: [
                {
                    text: 'Study 4 hours daily (-20 energy, +15 knowledge)',
                    consequences: { energy: -20, knowledge: 15 },
                    result: 'You scored well on exams! Knowledge increased significantly.'
                },
                {
                    text: 'Study 2 hours daily (-10 energy, +8 knowledge)',
                    consequences: { energy: -10, knowledge: 8, happiness: -5 },
                    result: 'Balanced approach. You passed but could have done better.'
                },
                {
                    text: 'Study minimally (risk failing)',
                    consequences: { happiness: 10, knowledge: -10 },
                    result: 'You failed the exam and need to retake it.'
                }
            ],
            correctOption: 0,
            financialLesson: 'Investing time in education yields long-term returns.'
        });

        // Finance-related decisions
        this.addDecision({
            id: 'FINANCE_001',
            title: 'Investment Opportunity',
            category: GameConstants.DECISION_CATEGORIES.FINANCE,
            difficulty: 'hard',
            description: 'A friend offers you an investment opportunity with high returns.',
            scenario: 'The investment promises 20% monthly returns but seems risky. Minimum investment: ₹3,000.',
            options: [
                {
                    text: 'Invest ₹3,000 (high risk, high reward)',
                    consequences: { money: -3000 },
                    result: 'It was a scam! You lost all your money.'
                },
                {
                    text: 'Research first (costs ₹200)',
                    consequences: { money: -200, knowledge: 15, skill_financial: 5 },
                    result: 'Your research revealed it was a scam. Good due diligence!'
                },
                {
                    text: 'Consult financial advisor (costs ₹500)',
                    consequences: { money: -500, knowledge: 20, skill_financial: 10 },
                    result: 'Advisor confirmed it was too risky. You learned about investment red flags.'
                }
            ],
            correctOption: 1,
            financialLesson: 'Always research before investing. If it sounds too good to be true, it probably is.'
        });

        // Social decisions
        this.addDecision({
            id: 'SOCIAL_001',
            title: 'Friend\'s Birthday Party',
            category: GameConstants.DECISION_CATEGORIES.SOCIAL,
            difficulty: 'easy',
            description: 'Your close friend is having a birthday party.',
            scenario: 'The party costs ₹1,500 per person. You\'re short on cash but don\'t want to disappoint your friend.',
            options: [
                {
                    text: 'Attend party (-₹1,500, +20 happiness)',
                    consequences: { money: -1500, happiness: 20 },
                    result: 'Great party! Your friend was happy you came.'
                },
                {
                    text: 'Suggest cheaper alternative',
                    consequences: { money: -500, happiness: 10, skill_negotiation: 5 },
                    result: 'You organized a budget-friendly gathering. Everyone enjoyed!'
                },
                {
                    text: 'Skip party, send gift (-₹300)',
                    consequences: { money: -300, happiness: -10 },
                    result: 'Your friend was disappointed but understood.'
                }
            ],
            correctOption: 1,
            financialLesson: 'Social obligations can be managed within budget with creative solutions.'
        });

        // Health decisions
        this.addDecision({
            id: 'HEALTH_001',
            title: 'Gym Membership',
            category: GameConstants.DECISION_CATEGORIES.HEALTH,
            difficulty: 'medium',
            description: 'Consider joining a gym to improve health.',
            scenario: 'Annual membership: ₹6,000. Monthly: ₹800. Pay-per-visit: ₹100.',
            options: [
                {
                    text: 'Annual membership (best value if regular)',
                    consequences: { money: -6000, health: 30 },
                    result: 'Good investment! Regular exercise improved your health.'
                },
                {
                    text: 'Monthly membership (flexible)',
                    consequences: { money: -800, health: 10 },
                    result: 'Flexible option. You can cancel anytime.'
                },
                {
                    text: 'Pay-per-visit (only when you go)',
                    consequences: { money: -100, health: 5 },
                    result: 'Cost-effective if you go occasionally.'
                }
            ],
            correctOption: 0,
            financialLesson: 'Long-term commitments often provide better value if utilized regularly.'
        });
    }

    addDecision(decisionData) {
        const decision = {
            ...decisionData,
            id: decisionData.id || `DEC_${Date.now()}`,
            timesPresented: 0,
            timesCorrect: 0
        };
        this.decisionLibrary.set(decision.id, decision);
        return decision;
    }

    getDecision(decisionId) {
        return this.decisionLibrary.get(decisionId);
    }

    getRandomDecision(category = null, difficulty = null) {
        let decisions = Array.from(this.decisionLibrary.values());
        
        if (category) {
            decisions = decisions.filter(d => d.category === category);
        }
        
        if (difficulty) {
            decisions = decisions.filter(d => d.difficulty === difficulty);
        }
        
        if (decisions.length === 0) {
            return this.getRandomDecision(); // Fallback to any decision
        }
        
        // Weight by times presented (less presented = higher chance)
        const weights = decisions.map(d => 1 / (d.timesPresented + 1));
        const totalWeight = weights.reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;
        
        for (let i = 0; i < decisions.length; i++) {
            random -= weights[i];
            if (random <= 0) {
                decisions[i].timesPresented++;
                return decisions[i];
            }
        }
        
        return decisions[0];
    }

    getBuildingDecisions(buildingType) {
        const building = GameConstants.BUILDINGS[buildingType.toUpperCase()];
        if (!building) return [];
        
        return Array.from(this.decisionLibrary.values())
            .filter(decision => 
                building.decisions.some(keyword => 
                    decision.id.includes(keyword)
                )
            )
            .slice(0, 3); // Limit to 3 decisions per building
    }

    evaluateDecision(player, decisionId, choiceIndex) {
        const decision = this.getDecision(decisionId);
        if (!decision) return null;
        
        const option = decision.options[choiceIndex];
        if (!option) return null;
        
        // Apply consequences with difficulty multiplier
        const multiplier = this.difficultyMultipliers[decision.difficulty] || 1.0;
        const scaledConsequences = {};
        
        if (option.consequences) {
            Object.entries(option.consequences).forEach(([key, value]) => {
                scaledConsequences[key] = Math.round(value * multiplier);
            });
        }
        
        const result = {
            decisionId: decision.id,
            choiceIndex,
            isCorrect: choiceIndex === decision.correctOption,
            consequences: scaledConsequences,
            result: option.result,
            lesson: decision.financialLesson,
            score: this.calculateDecisionScore(decision, choiceIndex)
        };
        
        if (choiceIndex === decision.correctOption) {
            decision.timesCorrect++;
        }
        
        return result;
    }

    calculateDecisionScore(decision, choiceIndex) {
        const baseScore = 100;
        const difficultyBonus = {
            easy: 50,
            medium: 100,
            hard: 200
        };
        
        let score = baseScore + (difficultyBonus[decision.difficulty] || 0);
        
        if (choiceIndex === decision.correctOption) {
            score *= 1.5;
        }
        
        return Math.round(score);
    }

    getPlayerProgress(player) {
        const allDecisions = Array.from(this.decisionLibrary.values());
        const attempted = player.decisions ? player.decisions.length : 0;
        const correct = player.decisions ? 
            player.decisions.filter(d => d.correct).length : 0;
        
        const categoryStats = {};
        allDecisions.forEach(decision => {
            if (!categoryStats[decision.category]) {
                categoryStats[decision.category] = {
                    total: 0,
                    attempted: 0,
                    correct: 0
                };
            }
            categoryStats[decision.category].total++;
        });
        
        if (player.decisions) {
            player.decisions.forEach(record => {
                const decision = this.getDecision(record.id);
                if (decision && categoryStats[decision.category]) {
                    categoryStats[decision.category].attempted++;
                    if (record.correct) {
                        categoryStats[decision.category].correct++;
                    }
                }
            });
        }
        
        return {
            totalDecisions: allDecisions.length,
            attempted,
            correct,
            accuracy: attempted > 0 ? (correct / attempted) * 100 : 0,
            categoryStats
        };
    }

    getRecommendations(player) {
        const progress = this.getPlayerProgress(player);
        const recommendations = [];
        
        // Find categories with low accuracy
        Object.entries(progress.categoryStats).forEach(([category, stats]) => {
            if (stats.attempted > 0 && (stats.correct / stats.attempted) < 0.5) {
                recommendations.push({
                    type: 'IMPROVE_CATEGORY',
                    category,
                    message: `Improve your ${category} decision-making skills`,
                    priority: 'HIGH'
                });
            }
        });
        
        // Find untried categories
        Object.entries(progress.categoryStats).forEach(([category, stats]) => {
            if (stats.attempted === 0) {
                recommendations.push({
                    type: 'TRY_CATEGORY',
                    category,
                    message: `Try making ${category} decisions`,
                    priority: 'MEDIUM'
                });
            }
        });
        
        return recommendations;
    }
}

// Singleton instance
let decisionSystemInstance = null;

function getDecisionSystem() {
    if (!decisionSystemInstance) {
        decisionSystemInstance = new DecisionSystem();
    }
    return decisionSystemInstance;
}