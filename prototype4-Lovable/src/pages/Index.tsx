import { useEffect, useState } from "react";
import { FinancialMetricCard } from "@/components/FinancialMetricCard";
import { GoalProgressCard } from "@/components/GoalProgressCard";
import { IncomeExpenseChart } from "@/components/IncomeExpenseChart";
import { ExpenseBreakdownChart } from "@/components/ExpenseBreakdownChart";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";

interface FinancialData {
  income: {
    monthly_average: number;
  };
  expenses: {
    monthly_average: number;
    categories: Array<{
      name: string;
      amount: number;
      percentage: number;
    }>;
  };
  debts: Array<{
    balance: number;
  }>;
  accounts: Array<{
    type: string;
    subtype: string;
    balance: number;
  }>;
  goals: Array<{
    id: string;
    name: string;
    type: string;
    target_amount: number;
    current_amount: number;
    monthly_contribution: number;
  }>;
  financial_health: {
    net_cash_flow: number;
  };
}

const Index = () => {
  const [financialData, setFinancialData] = useState<FinancialData | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data from Plaid API
    const fetchFinancialData = async () => {
      try {
        const response = await fetch("/mock/plaid-data.json");
        const data = await response.json();
        setFinancialData(data);
        toast.success("Financial data loaded successfully!");
      } catch (error) {
        console.error("Error loading financial data:", error);
        toast.error("Failed to load financial data");
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  if (!financialData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-destructive">Failed to load financial data</p>
      </div>
    );
  }

  const totalDebt = financialData.debts.reduce(
    (sum, debt) => sum + debt.balance,
    0
  );

  const totalSavings = financialData.accounts
    .filter((acc) => acc.subtype === "savings")
    .reduce((sum, acc) => sum + acc.balance, 0);

  const netCashFlow = financialData.financial_health.net_cash_flow;
  const cashFlowTrend = netCashFlow > 0 ? "positive" : "negative";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">
            Financial Overview
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your financial snapshot.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Key Metrics Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <FinancialMetricCard
            title="Monthly Income"
            value={`$${financialData.income.monthly_average.toLocaleString()}`}
            subtitle="Average per month"
            icon={DollarSign}
            trend="positive"
          />
          <FinancialMetricCard
            title="Monthly Expenses"
            value={`$${financialData.expenses.monthly_average.toLocaleString()}`}
            subtitle="Average per month"
            icon={TrendingDown}
            trend="negative"
          />
          <FinancialMetricCard
            title="Net Cash Flow"
            value={`$${Math.abs(netCashFlow).toLocaleString()}`}
            subtitle={netCashFlow > 0 ? "Surplus this month" : "Deficit this month"}
            icon={netCashFlow > 0 ? TrendingUp : TrendingDown}
            trend={cashFlowTrend}
          />
          <FinancialMetricCard
            title="Total Debt"
            value={`$${totalDebt.toLocaleString()}`}
            subtitle={`${financialData.debts.length} active debts`}
            icon={CreditCard}
            trend="negative"
          />
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          <IncomeExpenseChart
            income={financialData.income.monthly_average}
            expenses={financialData.expenses.monthly_average}
          />
          <ExpenseBreakdownChart
            categories={financialData.expenses.categories}
          />
        </div>

        {/* Goals Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Your Goals</h2>
              <p className="text-muted-foreground">
                Track your progress toward financial freedom
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {financialData.goals.map((goal) => (
              <GoalProgressCard
                key={goal.id}
                name={goal.name}
                currentAmount={goal.current_amount}
                targetAmount={goal.target_amount}
                monthlyContribution={goal.monthly_contribution}
                type={goal.type as "savings" | "debt_payoff"}
              />
            ))}
          </div>
        </div>

        {/* Savings Summary */}
        <div className="mt-8">
          <Card className="shadow-md bg-gradient-to-br from-success-light to-success-light/50">
            <CardContent className="py-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-success/10">
                  <Wallet className="h-6 w-6 text-success" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Total Savings
                  </h3>
                  <p className="text-3xl font-bold text-success mt-1">
                    ${totalSavings.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Keep building your emergency fund!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;

// Import Card component that was missing
import { Card, CardContent } from "@/components/ui/card";
