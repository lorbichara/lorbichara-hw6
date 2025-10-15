import { useMemo } from 'react'
import MetricCard from './MetricCard'
import CashFlowChart from './CashFlowChart'
import GoalProgress from './GoalProgress'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  PiggyBank,
  AlertCircle
} from 'lucide-react'

function Dashboard({ data }) {
  const metrics = useMemo(() => {
    const { accounts, transactions, goals } = data

    // Calculate total savings (checking + savings accounts)
    const totalSavings = accounts
      .filter(acc => acc.type === 'depository')
      .reduce((sum, acc) => sum + acc.balance.current, 0)

    // Calculate total debt (credit cards + loans)
    const totalDebt = Math.abs(
      accounts
        .filter(acc => acc.type === 'credit' || acc.type === 'loan')
        .reduce((sum, acc) => sum + acc.balance.current, 0)
    )

    // Calculate monthly income (positive transactions)
    const monthlyIncome = transactions
      .filter(txn => txn.amount > 0)
      .reduce((sum, txn) => sum + txn.amount, 0)

    // Calculate monthly expenses (negative transactions)
    const monthlyExpenses = Math.abs(
      transactions
        .filter(txn => txn.amount < 0)
        .reduce((sum, txn) => sum + txn.amount, 0)
    )

    // Calculate net cash flow
    const netCashFlow = monthlyIncome - monthlyExpenses

    // Calculate expense breakdown
    const expensesByCategory = transactions
      .filter(txn => txn.amount < 0)
      .reduce((acc, txn) => {
        const category = txn.category[0] || 'Other'
        acc[category] = (acc[category] || 0) + Math.abs(txn.amount)
        return acc
      }, {})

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

  const cashFlowStatus = metrics.netCashFlow >= 0 ? 'surplus' : 'deficit'
  const savingsRate = ((metrics.netCashFlow / metrics.monthlyIncome) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {metrics.netCashFlow < 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-red-900">Budget Alert</h3>
            <p className="text-sm text-red-700 mt-1">
              You're spending more than you earn this month. Consider reviewing your expenses.
            </p>
          </div>
        </div>
      )}

      {metrics.netCashFlow >= 0 && parseFloat(savingsRate) >= 20 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3">
          <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-green-900">Great Job!</h3>
            <p className="text-sm text-green-700 mt-1">
              You're saving {savingsRate}% of your income. Keep up the excellent work!
            </p>
          </div>
        </div>
      )}

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Monthly Income"
          value={metrics.monthlyIncome}
          icon={DollarSign}
          trend="positive"
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <MetricCard
          title="Monthly Expenses"
          value={metrics.monthlyExpenses}
          icon={CreditCard}
          trend="neutral"
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <MetricCard
          title="Net Cash Flow"
          value={metrics.netCashFlow}
          icon={cashFlowStatus === 'surplus' ? TrendingUp : TrendingDown}
          trend={cashFlowStatus === 'surplus' ? 'positive' : 'negative'}
          subtitle={cashFlowStatus === 'surplus' ? 'Surplus' : 'Deficit'}
          iconBgColor={cashFlowStatus === 'surplus' ? 'bg-green-100' : 'bg-red-100'}
          iconColor={cashFlowStatus === 'surplus' ? 'text-green-600' : 'text-red-600'}
        />
        <MetricCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          icon={PiggyBank}
          trend={parseFloat(savingsRate) >= 20 ? 'positive' : parseFloat(savingsRate) >= 10 ? 'neutral' : 'negative'}
          subtitle={`of income`}
          iconBgColor="bg-purple-100"
          iconColor="text-purple-600"
          isPercentage
        />
      </div>

      {/* Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Total Savings</h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-green-600">
              ${metrics.totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">Across all deposit accounts</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Total Debt</h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-red-600">
              ${metrics.totalDebt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">Credit cards and loans</p>
        </div>
      </div>

      {/* Cash Flow Visualization */}
      <CashFlowChart 
        income={metrics.monthlyIncome}
        expenses={metrics.monthlyExpenses}
        expensesByCategory={metrics.expensesByCategory}
      />

      {/* Goals Progress */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Financial Goals</h3>
        <div className="space-y-6">
          {metrics.goals.map(goal => (
            <GoalProgress key={goal.goal_id} goal={goal} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
