# Personal Finance Dashboard - Financial Overview Prototype

A modern, responsive personal finance dashboard that provides users with a clear summary of their financial health through visualizations and key metrics.

## 🎯 Features

### Financial Overview Dashboard
- **Monthly Income vs. Expenses**: Visual comparison with bar charts
- **Total Debt and Savings Balance**: Clear display of financial position
- **Net Cash Flow**: Shows surplus or deficit with color-coded indicators
- **Savings Rate**: Percentage of income being saved
- **Expense Breakdown**: Interactive pie chart showing spending by category
- **Goal Progress Tracking**: Visual progress bars for financial goals including:
  - Emergency fund targets
  - Debt repayment milestones
  - Savings goals

### User Experience Features
- **Color-Coded Indicators**: 
  - 🟢 Green for positive trends (surplus, high savings rate)
  - 🔴 Red for negative trends (deficit, high debt)
  - 🟡 Yellow for neutral/warning states
- **Smart Alerts**: Contextual alerts for budget deficits or savings achievements
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Card-Based Layout**: Clean, organized presentation of financial data
- **Loading States**: Smooth loading experience with skeleton screens

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
lorbichara-hw6/
├── public/
│   └── mock/
│       └── plaid-data.json          # Mock Plaid API data
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx            # Main dashboard container
│   │   ├── Header.jsx               # App header with branding
│   │   ├── MetricCard.jsx           # Reusable metric display card
│   │   ├── CashFlowChart.jsx        # Income/expense visualizations
│   │   └── GoalProgress.jsx         # Goal tracking component
│   ├── App.jsx                      # Root application component
│   ├── main.jsx                     # Application entry point
│   └── index.css                    # Global styles with Tailwind
├── package.json                     # Dependencies and scripts
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
└── README.md                        # This file
```

## 🎨 Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Data Source**: Mock JSON (simulating Plaid API)

## 📊 Mock Data Structure

The application uses mock Plaid API data located in `/public/mock/plaid-data.json`. The data includes:

### Accounts
- Checking accounts
- Savings accounts
- Credit cards
- Loans

### Transactions
- Income (payroll deposits)
- Expenses (categorized by type)
- Date, amount, and merchant information

### Goals
- Savings goals (e.g., emergency fund)
- Debt payoff goals (e.g., credit card, student loans)
- Target amounts and dates
- Priority levels

## 🎯 Key Metrics Calculated

1. **Monthly Income**: Sum of all positive transactions
2. **Monthly Expenses**: Sum of all negative transactions
3. **Net Cash Flow**: Income - Expenses
4. **Savings Rate**: (Net Cash Flow / Income) × 100
5. **Total Savings**: Sum of all depository account balances
6. **Total Debt**: Sum of all credit and loan balances
7. **Goal Progress**: Percentage toward each financial goal

## 🎨 Design Principles

### Usability
- **Simple Numbers**: Large, easy-to-read figures
- **Clear Hierarchy**: Most important metrics displayed prominently
- **Contextual Colors**: Intuitive color coding for financial health
- **Minimal Cognitive Load**: Information organized in digestible chunks

### Visual Design
- **Modern UI**: Clean, contemporary design using Tailwind CSS
- **Consistent Spacing**: Uniform padding and margins throughout
- **Responsive Grid**: Adapts to different screen sizes
- **Accessible**: High contrast ratios and clear typography

## 🔄 Future Enhancements

- **Real Plaid Integration**: Connect to actual Plaid API
- **Historical Trends**: Show financial data over time
- **Budget Planning**: Set and track monthly budgets
- **Bill Reminders**: Notifications for upcoming payments
- **Export Reports**: Download financial summaries as PDF
- **Multi-Currency Support**: Handle different currencies
- **Dark Mode**: Toggle between light and dark themes
- **Personalized Recommendations**: AI-driven financial advice

## 📝 Customization

### Modifying Mock Data
Edit `/public/mock/plaid-data.json` to change:
- Account balances
- Transaction history
- Financial goals
- Categories and amounts

### Styling
- **Colors**: Update `tailwind.config.js` to change the color scheme
- **Layout**: Modify component files in `/src/components/`
- **Typography**: Adjust font sizes and weights in Tailwind classes

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is occupied, Vite will automatically try the next available port.

### Mock Data Not Loading
Ensure the file path is correct: `/public/mock/plaid-data.json`

### Charts Not Rendering
Check that Recharts is properly installed:
```bash
npm install recharts
```

## 📄 License

This is a prototype project for educational purposes.

## 👤 Author

Created as a personal finance app prototype demonstrating financial overview features.

---

**Note**: This prototype uses mock data. In a production environment, you would integrate with the actual Plaid API and implement proper authentication, data security, and error handling.
