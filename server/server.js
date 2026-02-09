const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../')));

// Data file path
const DATA_FILE = path.join(__dirname, 'data/saves.json');

// Ensure data directory exists
if (!fs.existsSync(path.dirname(DATA_FILE))) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ saves: [] }));
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../index.html'));
});

// Get all saves for a user
app.get('/api/saves/:userId', (req, res) => {
    const { userId } = req.params;
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const userSaves = data.saves.filter(save => save.userId === userId);
    res.json(userSaves);
});

// Save game data
app.post('/api/save', (req, res) => {
    const { userId, saveData } = req.body;
    
    if (!userId || !saveData) {
        return res.status(400).json({ error: 'Missing userId or saveData' });
    }
    
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const existingIndex = data.saves.findIndex(save => save.userId === userId);
    
    const saveRecord = {
        userId,
        data: saveData,
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
    };
    
    if (existingIndex >= 0) {
        data.saves[existingIndex] = saveRecord;
    } else {
        data.saves.push(saveRecord);
    }
    
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json({ success: true, id: saveRecord.id });
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    
    const leaderboard = data.saves
        .map(save => ({
            userId: save.userId,
            score: save.data.player?.score || 0,
            day: save.data.player?.day || 1,
            financialHealth: save.data.player?.getFinancialStatus?.().financialHealth || 0
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
    
    res.json(leaderboard);
});

// Get financial tips
app.get('/api/tips', (req, res) => {
    const tips = [
        "Start an emergency fund with at least 3 months of expenses.",
        "Invest in yourself - education is the best investment.",
        "Avoid impulse buying - wait 24 hours before major purchases.",
        "Use budgeting apps to track your spending.",
        "Pay your credit card bills in full every month.",
        "Start investing early to benefit from compound interest.",
        "Diversify your investments across different asset classes.",
        "Review your insurance policies annually.",
        "Set up automatic transfers to your savings account.",
        "Negotiate your salary - don't be afraid to ask for what you're worth."
    ];
    
    res.json(tips);
});

// Get decision scenarios
app.get('/api/scenarios', (req, res) => {
    const scenarios = [
        {
            id: 'SCEN001',
            title: 'Festival Spending',
            description: 'Manage your budget during Diwali celebrations',
            category: 'budgeting',
            difficulty: 'medium',
            content: {
                scenario: 'Diwali is coming and you want to buy gifts, clothes, and sweets. Your total budget is ₹5,000.',
                options: [
                    { id: 'A', text: 'Spend all on gifts for family', budget: 5000, happiness: 30 },
                    { id: 'B', text: 'Spend half, save half', budget: 2500, happiness: 20 },
                    { id: 'C', text: 'Make homemade gifts', budget: 1000, happiness: 25 }
                ],
                correctOption: 'B',
                lesson: 'Festivals are important, but financial discipline should continue.'
            }
        },
        {
            id: 'SCEN002',
            title: 'Part-time Job Decision',
            description: 'Choose between different job opportunities',
            category: 'income',
            difficulty: 'easy',
            content: {
                scenario: 'You have three job offers with different pay and time commitments.',
                options: [
                    { id: 'A', text: 'Cafe: ₹150/hr, 20 hrs/week', income: 12000, time: 20 },
                    { id: 'B', text: 'Tutoring: ₹200/hr, 10 hrs/week', income: 8000, time: 10 },
                    { id: 'C', text: 'Internship: ₹100/hr, 30 hrs/week', income: 12000, time: 30 }
                ],
                correctOption: 'B',
                lesson: 'Consider both pay rate and time commitment when choosing jobs.'
            }
        }
    ];
    
    res.json(scenarios);
});

// Start server
app.listen(PORT, () => {
    console.log(`Money Buddy server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
});

module.exports = app;