# Personal Finance App - Financial Overview

A prototype personal finance application featuring a comprehensive Financial Overview dashboard that displays key financial metrics and visualizations.

## Features

### Financial Overview Dashboard
- **Net Cash Flow**: Shows monthly surplus or deficit with color-coded indicators
- **Monthly Income vs Expenses**: Clear comparison with visual charts
- **Total Debt and Savings**: Complete balance overview across all accounts
- **Progress Tracking**: Visual progress bars for financial goals (emergency fund, debt payoff)
- **Expense Breakdown**: Pie chart showing spending by category

### Key Metrics Displayed
- Monthly income and expenses
- Net cash flow (positive/negative with trend indicators)
- Total savings balance across all accounts
- Debt breakdown by type (credit cards, student loans, mortgage)
- Progress toward financial goals
- Expense categorization

## Project Structure

```
prototype2-Cursor/
├── index.html          # Main HTML file with dashboard layout
├── app.js             # JavaScript application logic
├── package.json       # Project dependencies
├── mock/
│   └── plaid-data.json # Mock Plaid API data
└── README.md          # This file
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## Mock Data

The app uses mock Plaid API data located in `mock/plaid-data.json` which includes:
- Account balances (checking, savings, credit cards, loans)
- Transaction history with categories
- Income data
- Financial goals

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Tailwind CSS for styling
- **JavaScript**: ES6+ with Chart.js for visualizations
- **Chart.js**: Interactive charts and graphs
- **Font Awesome**: Icons for better UX
- **Vite**: Fast development server

## Dashboard Components

### Summary Cards
- Net Cash Flow (green for positive, red for negative)
- Monthly Income (blue)
- Monthly Expenses (red)
- Savings Balance (purple)

### Financial Health Indicators
- Color-coded trends (green = good, red = concerning)
- Progress bars for goal tracking
- Clear numerical displays with currency formatting

### Visualizations
- Bar chart: Income vs Expenses comparison
- Doughnut chart: Expense breakdown by category

## Customization

To modify the financial data, edit `mock/plaid-data.json`:
- Update account balances
- Add/remove transactions
- Modify income amounts
- Adjust financial goals

The dashboard will automatically recalculate and display updated metrics.
