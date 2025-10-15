export interface FinancialAccount {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit_card' | 'loan';
  balance: number;
  institution: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export interface FinancialSummary {
  monthlyIncome: number;
  monthlyExpenses: number;
  totalDebt: number;
  totalSavings: number;
  netCashFlow: number;
  accounts: FinancialAccount[];
  goals: FinancialGoal[];
}
