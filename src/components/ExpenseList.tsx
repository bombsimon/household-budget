import { SortableList } from './SortableList';
import type { Expense } from '../types';
import { getMonthlyAmount } from '../utils/expenseCalculations';

interface ExpenseListProps {
  expenses: Expense[];
  renderExpenseItem: (expense: Expense) => React.ReactNode;
  showSorting?: boolean;
}

export function ExpenseList({
  expenses,
  renderExpenseItem,
  showSorting = true,
}: ExpenseListProps) {
  return (
    <SortableList
      items={expenses}
      amount={getMonthlyAmount}
      renderItem={renderExpenseItem}
      showSorting={showSorting}
    />
  );
}
