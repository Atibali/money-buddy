class Helpers {
    static formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    }

    static calculateInterest(principal, rate, time) {
        return principal * Math.pow(1 + rate / 100, time);
    }

    static generateRandomEvent() {
        const events = [
            {
                type: 'windfall',
                message: 'You received a scholarship of ₹10,000!',
                effect: { money: 10000 }
            },
            {
                type: 'emergency',
                message: 'Medical emergency! Cost: ₹5,000',
                effect: { money: -5000 }
            },
            {
                type: 'investment',
                message: 'Your mutual fund investment grew by 15%!',
                effect: { investments: 0.15 }
            },
            {
                type: 'scam',
                message: 'You almost fell for a phishing scam! Be more careful.',
                effect: { knowledge: 10 }
            }
        ];
        
        return events[Math.floor(Math.random() * events.length)];
    }

    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    static saveToLocalStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            return false;
        }
    }

    static loadFromLocalStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            return null;
        }
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static calculateAge(dob) {
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    static formatDate(date) {
        return new Intl.DateTimeFormat('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(new Date(date));
    }

    static calculateEMI(principal, annualRate, months) {
        const monthlyRate = annualRate / 12 / 100;
        const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
                   (Math.pow(1 + monthlyRate, months) - 1);
        return Math.round(emi);
    }

    static createUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    static shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    static deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    static isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    static getQueryParam(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    static setQueryParam(name, value) {
        const url = new URL(window.location);
        url.searchParams.set(name, value);
        window.history.pushState({}, '', url);
    }

    static async fetchJSON(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching JSON:', error);
            return null;
        }
    }

    static async postJSON(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error('Error posting JSON:', error);
            return null;
        }
    }

    static calculateNetWorth(assets, liabilities) {
        return assets - liabilities;
    }

    static calculateSavingsRate(income, expenses) {
        return ((income - expenses) / income) * 100;
    }

    static getFinancialTip() {
        const tips = [
            "Start investing early to benefit from compound interest.",
            "Always maintain an emergency fund of 3-6 months of expenses.",
            "Avoid taking on high-interest debt like credit card debt.",
            "Diversify your investments to reduce risk.",
            "Track your expenses to identify saving opportunities.",
            "Set clear financial goals and review them regularly.",
            "Don't invest in something you don't understand.",
            "Automate your savings to make it a habit.",
            "Review your insurance coverage annually.",
            "Educate yourself continuously about personal finance."
        ];
        
        return tips[Math.floor(Math.random() * tips.length)];
    }

    static simulateStockMarket(initial, days, volatility = 0.02) {
        const prices = [initial];
        for (let i = 1; i < days; i++) {
            const change = (Math.random() - 0.5) * 2 * volatility;
            prices.push(prices[i - 1] * (1 + change));
        }
        return prices;
    }
}