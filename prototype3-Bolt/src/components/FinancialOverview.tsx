import React from 'react';
import { DollarSign, TrendingUp, CreditCard, PiggyBank, Target } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { ProgressBar } from './ProgressBar';
import { FinancialSummary } from '../types/financial';

interface FinancialOverviewProps {
  data: FinancialSummary;
}

export const FinancialOverview: React.FC<FinancialOverviewProps> = ({ data }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getCashFlowTrend = (): 'positive' | 'negative' | 'neutral' => {
    if (data.netCashFlow > 0) return 'positive';
    if (data.netCashFlow < 0) return 'negative';
    return 'neutral';
  };

  const getCashFlowSubtitle = () => {
    const percentage = ((data.netCashFlow / data.monthlyIncome) * 100).toFixed(1);
    if (data.netCashFlow > 0) {
      return `${percentage}% surplus this month`;
    } else if (data.netCashFlow < 0) {
      return `${Math.abs(parseFloat(percentage))}% deficit this month`;
    }
    return 'Breaking even';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Financial Overview</h1>
          <p className="text-slate-600">Your complete financial health summary</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Monthly Income"
            value={formatCurrency(data.monthlyIncome)}
            trend="positive"
            icon={<DollarSign className="w-5 h-5" />}
          />
          <MetricCard
            title="Monthly Expenses"
            value={formatCurrency(data.monthlyExpenses)}
            subtitle={`${((data.monthlyExpenses / data.monthlyIncome) * 100).toFixed(0)}% of income`}
            trend="neutral"
            icon={<CreditCard className="w-5 h-5" />}
          />
          <MetricCard
            title="Total Savings"
            value={formatCurrency(data.totalSavings)}
            trend="positive"
            icon={<PiggyBank className="w-5 h-5" />}
          />
          <MetricCard
            title="Total Debt"
            value={formatCurrency(data.totalDebt)}
            trend="negative"
            icon={<CreditCard className="w-5 h-5" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <MetricCard
              title="Net Cash Flow"
              value={formatCurrency(data.netCashFlow)}
              subtitle={getCashFlowSubtitle()}
              trend={getCashFlowTrend()}
              icon={<TrendingUp className="w-5 h-5" />}
            />
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-slate-600" />
              <h2 className="text-lg font-semibold text-slate-900">Financial Goals</h2>
            </div>
            <div className="space-y-6">
              {data.goals.map((goal) => (
                <ProgressBar
                  key={goal.id}
                  label={goal.name}
                  current={goal.currentAmount}
                  target={goal.targetAmount}
                  color={goal.name.includes('Emergency') ? 'emerald' : 'blue'}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Account Balances</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.accounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div>
                  <p className="font-medium text-slate-900">{account.name}</p>
                  <p className="text-sm text-slate-500">{account.institution}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      account.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {formatCurrency(Math.abs(account.balance))}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">{account.type.replace('_', ' ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Financial Health Summary</h3>
          <div className="space-y-2 text-sm text-blue-800">
            {data.netCashFlow > 0 ? (
              <p>✓ You have a positive cash flow of {formatCurrency(data.netCashFlow)} per month. Great job!</p>
            ) : (
              <p>⚠ You have a negative cash flow of {formatCurrency(Math.abs(data.netCashFlow))} per month. Consider reducing expenses.</p>
            )}
            {data.totalSavings >= data.monthlyExpenses * 3 ? (
              <p>✓ Your emergency fund covers {(data.totalSavings / data.monthlyExpenses).toFixed(1)} months of expenses.</p>
            ) : (
              <p>⚠ Build your emergency fund to cover at least 3-6 months of expenses.</p>
            )}
            {data.totalDebt > 0 && (
              <p>
                • Your debt-to-savings ratio is {(data.totalDebt / data.totalSavings).toFixed(1)}:1.
                {data.totalDebt / data.totalSavings > 2 ? ' Focus on debt reduction.' : ' Keep up the good work!'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
