function Analytics({ expenses }) {
  const totalExpense = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const categories = {};

  expenses.forEach((expense) => {
    const category = expense.category || "Other";

    categories[category] =
      (categories[category] || 0) + Number(expense.amount);
  });

  const highestCategory = Object.entries(categories).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const monthlyData = {};

  expenses.forEach((expense) => {
    if (!expense.date) return;

    const month = expense.date.slice(0, 7);

    monthlyData[month] =
      (monthlyData[month] || 0) + Number(expense.amount);
  });

  const months = Object.entries(monthlyData).sort(
    (a, b) => a[0].localeCompare(b[0])
  );

  const averageMonthly =
    months.length > 0 ? totalExpense / months.length : 0;

  return (
    <div className="analytics-page">
      <h1 style={{ color: "#1e293b" }}>Analytics</h1>
      <p>Understand your spending patterns.</p>

      <div className="analytics-cards">
        <div className="analytics-card">
          <h3>Total Spending</h3>
          <h2>₹{totalExpense.toLocaleString("en-IN")}</h2>
        </div>

        <div className="analytics-card">
          <h3>Highest Category</h3>
          <h2>{highestCategory?.[0] || "No Data"}</h2>
        </div>

        <div className="analytics-card">
          <h3>Average Monthly Spending</h3>
          <h2>₹{averageMonthly.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          })}</h2>
        </div>
      </div>

      <div className="analytics-card">
        <h2>Category-wise Spending</h2>

        {Object.entries(categories).map(([category, amount]) => (
          <div key={category} className="analytics-item">
            <div className="analytics-item-heading">
              <span>{category}</span>
              <strong>₹{amount.toLocaleString("en-IN")}</strong>
            </div>

            <div className="analytics-progress">
              <div
                style={{
                  width: `${totalExpense > 0 ? (amount / totalExpense) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="analytics-card">
        <h2>Monthly Spending</h2>

        {months.length === 0 ? (
          <p>No monthly data available.</p>
        ) : (
          months.map(([month, amount]) => (
            <div key={month} className="analytics-item">
              <div className="analytics-item-heading">
                <span>
                  {new Date(month + "-01").toLocaleString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>

                <strong>₹{amount.toLocaleString("en-IN")}</strong>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Analytics;