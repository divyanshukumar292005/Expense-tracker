import { useEffect, useState } from "react";
import {
  Wallet,
  CreditCard,
  Scale,
  Target,
} from "lucide-react";

function SummaryCards({ totalExpense }) {
  const [totalIncome, setTotalIncome] = useState(() => {
    return localStorage.getItem("expenseIncome") || "0";
  });

  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    return localStorage.getItem("expenseBudget") || "0";
  });

  useEffect(() => {
    localStorage.setItem("expenseIncome", totalIncome);
  }, [totalIncome]);

  useEffect(() => {
    localStorage.setItem("expenseBudget", monthlyBudget);
  }, [monthlyBudget]);

  const income = Number(totalIncome);
  const budget = Number(monthlyBudget);
  const remainingBalance = income - totalExpense;

  const budgetUsed =
    budget > 0 ? Math.round((totalExpense / budget) * 100) : 0;
   const budgetPercentage = budgetUsed;
const remainingBudget = budget - totalExpense;
const progressWidth = Math.min(budgetPercentage, 100);

  budgetPercentage >= 100 ? "#e33d58" : "#7657ed";
  const cards = [
    
    {
      title: "Total Income",
      amount: income,
      icon: Wallet,
      color: "income",
      subtitle: "Monthly income",
    },
    {
      title: "Total Expenses",
      amount: totalExpense,
      icon: CreditCard,
      color: "expenses",
      subtitle: "Your spending",
    },
    {
      title: "Remaining Balance",
      amount: remainingBalance,
      icon: Scale,
      color: "balance",
      subtitle: "Available balance",
    },
    {
      title: "Monthly Budget",
      amount: budget,
      icon: Target,
      color: "budget",
      subtitle: budget > 0 ? `${budgetUsed}% used` : "Set your budget",
    },
  ];
const budgetProgressColor =
  budgetPercentage >= 100 ? "#e33d58" : "#7657ed";
  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            className={`summary-card ${card.color}`}
            key={card.title}
          >
            <div className="summary-icon">
              <Icon size={25} />
            </div>

            <div className="summary-info">
              <p>{card.title}</p>

              <h2>
                ₹{Number(card.amount).toLocaleString("en-IN")}
              </h2>

              <span>{card.subtitle}</span>

              {card.title === "Total Income" && (
                <input
                  className="summary-edit-input"
                  type="number"
                  min="0"
                  placeholder="Enter income"
                  value={totalIncome}
                  onChange={(e) => setTotalIncome(e.target.value)}
                />
              )}

              {card.title === "Monthly Budget" && (
                <input
                  className="summary-edit-input"
                  type="number"
                  min="0"
                  placeholder="Enter budget"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                />
              )}
            </div>
          </div>
        );
      })}
      <div className="budget-progress-card">
  <div className="budget-progress-heading">
    <h3>Monthly Budget Progress</h3>
    <span>{budgetPercentage}% Used</span>
  </div>

  <div className="budget-progress-track">
    <div
      className="budget-progress-fill"
      style={{
        width: `${progressWidth}%`,
        backgroundColor: budgetProgressColor,
      }}
    />
  </div>

  <p>
    {budget > 0
      ? remainingBudget >= 0
        ? `₹${remainingBudget.toLocaleString("en-IN")} budget remaining`
        : `₹${Math.abs(remainingBudget).toLocaleString("en-IN")} over budget`
      : "Please set your monthly budget"}
  </p>
</div>
    </section>
  );
}

export default SummaryCards;