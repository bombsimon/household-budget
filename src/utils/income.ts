import type { User, OtherIncome } from '../types';

export function grossIncome(user: User) {
  return (user.otherIncomes ?? []).reduce(
    (total, source) => total + source.amount,
    user.monthlyIncome
  );
}

export function netIncome(user: User, netSalary: number) {
  return netSalary + netOtherIncome(user.otherIncomes);
}

export function netOtherIncome(sources: OtherIncome[] = []) {
  return sources.reduce(
    (total, source) => total + (source.amount * (100 - source.taxRate)) / 100,
    0
  );
}

export function incomeTotals(
  users: User[],
  householdIncomes: OtherIncome[],
  monthlyNetIncome: (user: User) => number
) {
  const householdNetIncome = netOtherIncome(householdIncomes);
  const totalIncome =
    householdIncomes.reduce((sum, item) => sum + item.amount, 0) +
    users.reduce((sum, user) => sum + grossIncome(user), 0);

  const afterTaxIncome = users.reduce(
    (sum, user) => sum + monthlyNetIncome(user),
    householdNetIncome
  );
  return { totalIncome, afterTaxIncome, householdNetIncome };
}

export function readOtherIncome(form: HTMLFormElement): OtherIncome[] {
  const data = new FormData(form);
  const amounts = data.getAll('otherAmount');
  const rates = data.getAll('otherRate');
  return data.getAll('otherName').map((name, i) => ({
    name: String(name).trim(),
    amount: Number(amounts[i]),
    taxRate: Number(rates[i]),
  }));
}

export const blankIncome = { name: '', amount: 0, taxRate: 0 };
