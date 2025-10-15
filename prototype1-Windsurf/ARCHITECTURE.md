# Application Architecture

## 🏗️ Component Hierarchy

```
App
├── Header
│   ├── Logo/Branding
│   └── Last Updated Date
│
└── Dashboard
    ├── Alert Banners (conditional)
    │   ├── Budget Alert (if deficit)
    │   └── Success Alert (if high savings)
    │
    ├── Metric Cards Grid (4 cards)
    │   ├── MetricCard: Monthly Income
    │   ├── MetricCard: Monthly Expenses
    │   ├── MetricCard: Net Cash Flow
    │   └── MetricCard: Savings Rate
    │
    ├── Balance Overview (2 cards)
    │   ├── Total Savings Card
    │   └── Total Debt Card
    │
    ├── CashFlowChart
    │   ├── Income vs Expenses Bar Chart
    │   ├── Expense Breakdown Pie Chart
    │   └── Top Spending Categories List
    │
    └── Financial Goals Section
        ├── GoalProgress: Emergency Fund
        ├── GoalProgress: Credit Card Payoff
        └── GoalProgress: Student Loan
```

## 📊 Data Flow

```
1. App Component (Entry Point)
   ↓
2. Fetch Mock Data (/public/mock/plaid-data.json)
   ↓
3. Pass Data to Dashboard
   ↓
4. Dashboard Calculates Metrics (useMemo)
   ├── Total Savings
   ├── Total Debt
   ├── Monthly Income
   ├── Monthly Expenses
   ├── Net Cash Flow
   ├── Savings Rate
   └── Expenses by Category
   ↓
5. Render Child Components with Calculated Data
   ├── MetricCard (receives individual metrics)
   ├── CashFlowChart (receives income, expenses, categories)
   └── GoalProgress (receives goal data)
```

## 🔄 State Management

```javascript
// App.jsx
const [financialData, setFinancialData] = useState(null)
const [loading, setLoading] = useState(true)

// Dashboard.jsx
const metrics = useMemo(() => {
  // Calculate all metrics from raw data
  return {
    totalSavings,
    totalDebt,
    monthlyIncome,
    monthlyExpenses,
    netCashFlow,
    expensesByCategory,
    goals
  }
}, [data])
```

## 📁 File Structure & Responsibilities

### `/src/App.jsx`
**Purpose**: Root component, data fetching, loading state
- Fetches mock Plaid data
- Manages loading state
- Renders Header and Dashboard

### `/src/components/Header.jsx`
**Purpose**: Application header with branding
- Displays app logo and title
- Shows last updated date
- Provides visual identity

### `/src/components/Dashboard.jsx`
**Purpose**: Main dashboard logic and layout
- Calculates all financial metrics
- Determines alert conditions
- Orchestrates child components
- Manages data flow

### `/src/components/MetricCard.jsx`
**Purpose**: Reusable metric display card
**Props**:
- `title`: Metric name
- `value`: Metric value
- `icon`: Icon component
- `trend`: 'positive', 'negative', or 'neutral'
- `subtitle`: Optional subtitle
- `iconBgColor`: Background color for icon
- `iconColor`: Icon color
- `isPercentage`: Boolean for percentage formatting

### `/src/components/CashFlowChart.jsx`
**Purpose**: Visualizations for income, expenses, and categories
**Props**:
- `income`: Total monthly income
- `expenses`: Total monthly expenses
- `expensesByCategory`: Object with category breakdowns
**Features**:
- Bar chart (income vs expenses)
- Pie chart (expense categories)
- Top categories list
- Net cash flow indicator

### `/src/components/GoalProgress.jsx`
**Purpose**: Individual goal tracking component
**Props**:
- `goal`: Goal object with all details
**Features**:
- Progress bar
- Priority badge
- Target date
- Current vs target amounts
- Debt vs savings goal handling

## 🎨 Styling Architecture

### Tailwind CSS Utility Classes
```
Component Level Styling:
├── Layout: flex, grid, space-x, space-y
├── Spacing: p-*, m-*, gap-*
├── Colors: bg-*, text-*, border-*
├── Typography: font-*, text-*
├── Effects: shadow-*, rounded-*, hover:*
└── Responsive: sm:*, md:*, lg:*
```

### Color Palette
```javascript
Primary: Blue (#0ea5e9)
Success: Green (#10b981)
Danger: Red (#ef4444)
Warning: Yellow (#f59e0b)
Info: Purple (#8b5cf6)
Neutral: Gray (#6b7280)
```

## 🔧 Configuration Files

### `package.json`
- Dependencies list
- Scripts (dev, build, preview)
- Project metadata

### `vite.config.js`
- React plugin configuration
- Dev server settings (port 3000)
- Build optimization

### `tailwind.config.js`
- Content paths for purging
- Custom color extensions
- Theme customization

### `postcss.config.js`
- Tailwind CSS plugin
- Autoprefixer plugin

## 📦 Dependencies

### Production Dependencies
```json
{
  "react": "^18.2.0",           // UI framework
  "react-dom": "^18.2.0",       // DOM rendering
  "lucide-react": "^0.294.0",   // Icon library
  "recharts": "^2.10.3"         // Chart library
}
```

### Development Dependencies
```json
{
  "@vitejs/plugin-react": "^4.2.1",  // Vite React plugin
  "vite": "^5.0.8",                   // Build tool
  "tailwindcss": "^3.4.0",            // CSS framework
  "autoprefixer": "^10.4.16",         // CSS vendor prefixing
  "postcss": "^8.4.32"                // CSS processing
}
```

## 🔄 Build Process

```
Development:
npm run dev
  ↓
Vite Dev Server
  ↓
Hot Module Replacement
  ↓
Browser (localhost:3000)

Production:
npm run build
  ↓
Vite Build
  ↓
Optimize & Bundle
  ↓
/dist folder
  ↓
npm run preview (test production build)
```

## 🎯 Component Communication

```
Parent → Child (Props)
App → Dashboard: financialData
Dashboard → MetricCard: title, value, icon, trend
Dashboard → CashFlowChart: income, expenses, categories
Dashboard → GoalProgress: goal

Child → Parent (Callbacks)
(Not used in this prototype - read-only display)

Sibling → Sibling
(No direct communication - all through parent)
```

## 🧮 Calculation Logic

### Total Savings
```javascript
accounts
  .filter(acc => acc.type === 'depository')
  .reduce((sum, acc) => sum + acc.balance.current, 0)
```

### Total Debt
```javascript
Math.abs(
  accounts
    .filter(acc => acc.type === 'credit' || acc.type === 'loan')
    .reduce((sum, acc) => sum + acc.balance.current, 0)
)
```

### Monthly Income
```javascript
transactions
  .filter(txn => txn.amount > 0)
  .reduce((sum, txn) => sum + txn.amount, 0)
```

### Monthly Expenses
```javascript
Math.abs(
  transactions
    .filter(txn => txn.amount < 0)
    .reduce((sum, txn) => sum + txn.amount, 0)
)
```

### Net Cash Flow
```javascript
monthlyIncome - monthlyExpenses
```

### Savings Rate
```javascript
((netCashFlow / monthlyIncome) * 100).toFixed(1)
```

### Expenses by Category
```javascript
transactions
  .filter(txn => txn.amount < 0)
  .reduce((acc, txn) => {
    const category = txn.category[0] || 'Other'
    acc[category] = (acc[category] || 0) + Math.abs(txn.amount)
    return acc
  }, {})
```

## 🎨 Responsive Breakpoints

```css
/* Mobile First Approach */
Default: < 640px (mobile)
sm: 640px  (large mobile)
md: 768px  (tablet)
lg: 1024px (desktop)
xl: 1280px (large desktop)
```

### Layout Adaptations
- **Mobile**: Single column, stacked cards
- **Tablet**: 2-column grid for metrics
- **Desktop**: 4-column grid, side-by-side charts

## 🔐 Security Considerations (for production)

### Current Prototype
- ❌ No authentication
- ❌ No data encryption
- ❌ No API security
- ✅ Client-side only (no backend)

### Production Requirements
- ✅ User authentication (OAuth, JWT)
- ✅ HTTPS encryption
- ✅ API key management
- ✅ Data encryption at rest
- ✅ Rate limiting
- ✅ Input validation
- ✅ XSS protection
- ✅ CSRF protection

## 📈 Performance Optimizations

### Current Implementation
- ✅ `useMemo` for expensive calculations
- ✅ Component code splitting (Vite)
- ✅ Lazy loading potential
- ✅ Optimized bundle size
- ✅ Fast dev server (Vite)

### Future Optimizations
- Virtual scrolling for large transaction lists
- Data pagination
- Service worker for offline support
- Image optimization
- Code splitting by route

## 🧪 Testing Strategy (recommended)

```
Unit Tests:
├── Calculation functions
├── Component rendering
└── Props handling

Integration Tests:
├── Data flow
├── Component interactions
└── User interactions

E2E Tests:
├── Full user flows
├── Data loading
└── Responsive behavior
```

## 📱 Browser Support

### Target Browsers
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

### Features Used
- ES6+ JavaScript
- CSS Grid & Flexbox
- SVG icons
- Modern React hooks

## 🚀 Deployment Options

### Static Hosting (recommended for prototype)
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Build Command
```bash
npm run build
```

### Output
```
/dist
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
└── mock/
    └── plaid-data.json
```

---

This architecture provides a solid foundation for a production-ready personal finance application while maintaining simplicity and clarity in the prototype phase.
