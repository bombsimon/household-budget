export interface OtherIncome {
  name: string;
  amount: number;
  taxRate: number;
}

export interface User {
  id: string;
  name: string;
  monthlyIncome: number; // Gross monthly salary
  otherIncomes?: OtherIncome[];
  color: string;
  municipalityCode: string; // Swedish municipality code for tax calculation
  municipalityName: string; // Swedish municipality name for display
  // Firebase integration fields
  firebaseUid?: string;
  email?: string;
  photoURL?: string;
  role?: 'owner' | 'member';
}

export interface ExpenseCategory {
  id: string;
  name: string;
  expenses: Expense[];
}

export interface PersonalExpenseCategory {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  categoryId?: string;
  userId?: string;
  isShared: boolean;
  splitType: 'percentage' | 'equal';
  paidBy?: string;
  isVariable?: boolean;
  isYearly?: boolean; // True if this is a yearly expense
  isBudgeted?: boolean; // True if this is a budgeted/variable expense
  personalCategoryId?: string; // Link to personal expense category (optional)
}

export interface Loan {
  id: string;
  name: string;
  category?: string; // Optional label used to group related loans (e.g. "Housing", "Car")
  originalAmount: number;
  currentAmount: number;
  interestRate: number;
  monthlyPayment: number;
  testInterestRate?: number;
  paidBy?: string; // Which user pays the loan

  // Interest splitting
  isInterestShared: boolean;
  interestSplitType: 'percentage' | 'equal';

  // Repayment splitting
  isRepaymentShared: boolean;
  repaymentSplitType: 'percentage' | 'equal';
}

export interface Asset {
  id: string;
  name: string;
  expenses: Expense[];
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface BudgetSummary {
  householdNetIncome: number;
  totalIncome: number;
  totalSharedExpenses: number;
  totalPersonalExpenses: number;
  totalBudgetedSharedExpenses: number;
  totalBudgetedPersonalExpenses: number;
  afterTaxIncome: number;
  afterSharedExpenses: number;
  afterPersonalExpenses: number;
  remainingIncome: number;
  percentageRemaining: number;
}

export interface PersonalExpenseBreakdown {
  categoryId: string;
  categoryName: string;
  amount: number;
  percentage: number;
}

export interface UserBudgetBreakdown {
  userId: string;
  income: number;
  sharedExpensesOwed: number;
  personalExpenses: number;
  netPosition: number;
  remainingAfterExpenses: number;
  personalExpenseBreakdown: PersonalExpenseBreakdown[];
  sharedExpensePercentage: number;
  householdExpenses: number;
  assetCosts: { name: string; amount: number }[];
  loanInterest: number;
  loanRepayment: number;
}

export interface AppState {
  householdIncomes?: OtherIncome[];
  users: User[];
  categories: ExpenseCategory[];
  personalCategories: PersonalExpenseCategory[];
  loans: Loan[];
  assets: Asset[];
  version: string;
  lastUpdated: string;
}
