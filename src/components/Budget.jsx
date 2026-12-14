import { useState } from "react";

function Budget({ expenses }) {
  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem("monthlyBudget")) || 10000;
  });

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyExpenses = expenses.filter(
    (expense) => expense.date?.slice(0, 7) === currentMonth
  );

  const spent = monthlyExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const remaining = budget - spent;

  const percentage =
    budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;

  const handleBudgetChange = (e) => {
    const value = Math.max(0, Number(e.target.value));
    setBudget(value);
    localStorage.setItem("monthlyBudget", value);
  };

  return (
    <div className="budget-page">
      <h1 style={{ color: "#1e293b" }}>Monthly Budget</h1>
      <p>Manage your monthly spending limit.</p>

      <div className="budget-card">
        <h2>Set Monthly Budget</h2>

        <input
          type="number"
          min="0"
          value={budget}
          onChange={handleBudgetChange}
          placeholder="Enter budget"
        />

        <h2>₹{budget.toLocaleString("en-IN")}</h2>

        <div className="budget-details">
          <div>
            <p>Total Spent</p>
            <h3>₹{spent.toLocaleString("en-IN")}</h3>
          </div>

          <div>
            <p>Remaining</p>
            <h3 style={{ color: remaining < 0 ? "#dc2626" : "#16a34a" }}>
              ₹{remaining.toLocaleString("en-IN")}
            </h3>
          </div>
        </div>

        <div className="budget-progress">
          <div style={{ width: `${percentage}%` }} />
        </div>

        <p>{percentage.toFixed(1)}% budget used</p>

        {remaining < 0 && (
          <p style={{ color: "#dc2626" }}>
            You have exceeded your monthly budget.
          </p>
        )}
      </div>
    </div>
  );
}

export default Budget;