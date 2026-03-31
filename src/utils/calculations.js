export function calculateTotalExpenses(expenses = []) {
  return expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
}

export function calculateBalance(income = 0, expenses = []) {
  return Number(income) - calculateTotalExpenses(expenses);
}

export function calculateDailyAllowance(income = 0, expenses = [], daysLeft = 1) {
  const currentDate = new Date();
  const passedDays = currentDate.getDate() - 1;
  const totalEffectiveDays = daysLeft > 0 ? (daysLeft + passedDays) : 1;
  return Number(income) / totalEffectiveDays;
}

export function calculateCategoryBreakdown(expenses = []) {
  const totals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0);
    return acc;
  }, {});

  const total = calculateTotalExpenses(expenses);
  if (total === 0) return [];

  return Object.entries(totals).map(([name, amount]) => ({
    name,
    amount,
    percentage: (amount / total) * 100
  })).sort((a, b) => b.amount - a.amount);
}

export function calculateSpentPercentage(income = 0, expenses = []) {
  if (income === 0) return 0;
  return (calculateTotalExpenses(expenses) / income) * 100;
}
