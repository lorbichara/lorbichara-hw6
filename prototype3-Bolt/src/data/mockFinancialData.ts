import { FinancialSummary } from '../types/financial';

export const mockFinancialData: FinancialSummary = {
  monthlyIncome: 5500,
  monthlyExpenses: 4200,
  totalDebt: 15000,
  totalSavings: 8500,
  netCashFlow: 1300,
  accounts: [
    {
      id: '1',
      name: 'Primary Checking',
      type: 'checking',
      balance: 3200,
      institution: 'Chase Bank'
    },
    {
      id: '2',
      name: 'Emergency Fund',
      type: 'savings',
      balance: 5300,
      institution: 'Ally Bank'
    },
    {
      id: '3',
      name: 'Credit Card',
      type: 'credit_card',
      balance: -2500,
      institution: 'Capital One'
    },
    {
      id: '4',
      name: 'Student Loan',
      type: 'loan',
      balance: -12500,
      institution: 'Nelnet'
    }
  ],
  goals: [
    {
      id: '1',
      name: 'Emergency Fund',
      targetAmount: 10000,
      currentAmount: 5300,
      deadline: '2026-12-31'
    },
    {
      id: '2',
      name: 'Debt Repayment',
      targetAmount: 15000,
      currentAmount: 7500,
      deadline: '2026-06-30'
    }
  ]
};
