// Personal Finance App - Financial Overview Dashboard
class FinancialOverview {
    constructor() {
        this.data = null;
        this.incomeExpensesChart = null;
        this.expenseCategoriesChart = null;
        this.init();
    }

    async init() {
        try {
            // Load mock data
            const response = await fetch('./mock/plaid-data.json');
            this.data = await response.json();
            
            // Calculate financial metrics
            this.calculateMetrics();
            
            // Update UI
            this.updateDashboard();
            
            // Initialize charts
            this.initializeCharts();
            
        } catch (error) {
            console.error('Error loading financial data:', error);
            this.showError('Failed to load financial data. Please try again.');
        }
    }

    calculateMetrics() {
        // Calculate monthly income
        this.monthlyIncome = this.data.income.total_monthly_income;
        
        // Calculate monthly expenses from transactions
        this.monthlyExpenses = this.data.transactions
            .filter(t => t.amount < 0)
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);
        
        // Calculate net cash flow
        this.netCashFlow = this.monthlyIncome - this.monthlyExpenses;
        
        // Calculate total savings
        this.totalSavings = this.data.accounts
            .filter(acc => acc.type === 'depository')
            .reduce((sum, acc) => sum + acc.balance.current, 0);
        
        // Calculate total debt
        this.totalDebt = this.data.accounts
            .filter(acc => acc.type === 'credit' || acc.type === 'loan')
            .reduce((sum, acc) => sum + acc.balance.current, 0);
        
        // Calculate debt breakdown
        this.creditCardDebt = this.data.accounts
            .filter(acc => acc.type === 'credit')
            .reduce((sum, acc) => sum + acc.balance.current, 0);
        
        this.studentLoanDebt = this.data.accounts
            .filter(acc => acc.subtype === 'student')
            .reduce((sum, acc) => sum + acc.balance.current, 0);
        
        this.mortgageDebt = this.data.accounts
            .filter(acc => acc.subtype === 'mortgage')
            .reduce((sum, acc) => sum + acc.balance.current, 0);
        
        // Calculate goal progress
        this.emergencyFundProgress = (this.totalSavings / this.data.goals.emergency_fund_target) * 100;
        this.debtPayoffProgress = ((this.data.goals.debt_payoff_target - this.totalDebt) / this.data.goals.debt_payoff_target) * 100;
        
        // Calculate expense categories
        this.expenseCategories = this.calculateExpenseCategories();
    }

    calculateExpenseCategories() {
        const categories = {};
        
        this.data.transactions
            .filter(t => t.amount < 0)
            .forEach(t => {
                const category = t.category[0] || 'Other';
                const amount = Math.abs(t.amount);
                
                if (categories[category]) {
                    categories[category] += amount;
                } else {
                    categories[category] = amount;
                }
            });
        
        return categories;
    }

    updateDashboard() {
        // Update summary cards
        document.getElementById('net-cash-flow').textContent = this.formatCurrency(this.netCashFlow);
        document.getElementById('monthly-income').textContent = this.formatCurrency(this.monthlyIncome);
        document.getElementById('monthly-expenses').textContent = this.formatCurrency(this.monthlyExpenses);
        document.getElementById('savings-balance').textContent = this.formatCurrency(this.totalSavings);
        
        // Update debt summary
        document.getElementById('total-debt').textContent = this.formatCurrency(this.totalDebt);
        document.getElementById('credit-card-debt').textContent = this.formatCurrency(this.creditCardDebt);
        document.getElementById('student-loan-debt').textContent = this.formatCurrency(this.studentLoanDebt);
        document.getElementById('mortgage-debt').textContent = this.formatCurrency(this.mortgageDebt);
        
        // Update goal progress
        document.getElementById('emergency-fund-progress').textContent = `${Math.round(this.emergencyFundProgress)}%`;
        document.getElementById('emergency-fund-bar').style.width = `${Math.min(this.emergencyFundProgress, 100)}%`;
        document.getElementById('emergency-fund-text').textContent = 
            `${this.formatCurrency(this.totalSavings)} / ${this.formatCurrency(this.data.goals.emergency_fund_target)}`;
        
        document.getElementById('debt-payoff-progress').textContent = `${Math.round(this.debtPayoffProgress)}%`;
        document.getElementById('debt-payoff-bar').style.width = `${Math.min(this.debtPayoffProgress, 100)}%`;
        document.getElementById('debt-payoff-text').textContent = 
            `${this.formatCurrency(this.data.goals.debt_payoff_target - this.totalDebt)} / ${this.formatCurrency(this.data.goals.debt_payoff_target)}`;
        
        // Update cash flow trend
        const trendElement = document.getElementById('cash-flow-trend');
        if (this.netCashFlow > 0) {
            trendElement.textContent = 'Positive cash flow';
            trendElement.className = 'text-xs text-green-500 mt-2';
        } else {
            trendElement.textContent = 'Negative cash flow';
            trendElement.className = 'text-xs text-red-500 mt-2';
        }
    }

    initializeCharts() {
        // Income vs Expenses Chart
        const incomeExpensesCtx = document.getElementById('incomeExpensesChart').getContext('2d');
        this.incomeExpensesChart = new Chart(incomeExpensesCtx, {
            type: 'bar',
            data: {
                labels: ['Income', 'Expenses'],
                datasets: [{
                    label: 'Amount ($)',
                    data: [this.monthlyIncome, this.monthlyExpenses],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });

        // Expense Categories Chart
        const expenseCategoriesCtx = document.getElementById('expenseCategoriesChart').getContext('2d');
        const categoryLabels = Object.keys(this.expenseCategories);
        const categoryData = Object.values(this.expenseCategories);
        
        this.expenseCategoriesChart = new Chart(expenseCategoriesCtx, {
            type: 'doughnut',
            data: {
                labels: categoryLabels,
                datasets: [{
                    data: categoryData,
                    backgroundColor: [
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(147, 51, 234, 0.8)',
                        'rgba(236, 72, 153, 0.8)'
                    ],
                    borderColor: [
                        'rgba(239, 68, 68, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(34, 197, 94, 1)',
                        'rgba(59, 130, 246, 1)',
                        'rgba(147, 51, 234, 1)',
                        'rgba(236, 72, 153, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    showError(message) {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="flex items-center justify-center min-h-screen">
                <div class="text-center">
                    <i class="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">Error</h2>
                    <p class="text-gray-600">${message}</p>
                </div>
            </div>
        `;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new FinancialOverview();
});
