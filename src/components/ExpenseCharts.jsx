import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "#7457ED",
  "#36A2EB",
  "#FFB84D",
  "#F16B83",
  "#31B985",
  "#9B7AEF",
];

function ExpenseCharts({ expenses = [] }) {
  // Monthly comparison calculations
  const currentMonth = new Date();
  const previousMonth = new Date();

  previousMonth.setMonth(currentMonth.getMonth() - 1);

  const getMonthTotal = (date) => {
    return expenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date + "T00:00:00");

        return (
          expenseDate.getMonth() === date.getMonth() &&
          expenseDate.getFullYear() === date.getFullYear()
        );
      })
      .reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
      );
  };

  const currentMonthTotal = getMonthTotal(currentMonth);
  const previousMonthTotal = getMonthTotal(previousMonth);

  const monthlyDifference = currentMonthTotal - previousMonthTotal;

  const monthlyChangePercentage =
    previousMonthTotal > 0
      ? ((monthlyDifference / previousMonthTotal) * 100).toFixed(1)
      : null;

  // Last six months chart data
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const total = expenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date + "T00:00:00");

        return (
          expenseDate.getMonth() === month &&
          expenseDate.getFullYear() === year
        );
      })
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

    return {
      month: date.toLocaleString("en-IN", { month: "short" }),
      expenses: total,
    };
  });

  // Category calculations
  const categoryMap = expenses.reduce((result, expense) => {
    const category = expense.category || "Other";

    result[category] =
      (result[category] || 0) + Number(expense.amount || 0);

    return result;
  }, {});

  const categoryData = Object.entries(categoryMap).map(
    ([name, value]) => ({ name, value })
  );

  const sortedCategoryData = [...categoryData].sort(
    (a, b) => b.value - a.value
  );

  const highestCategory = categoryData.reduce(
    (highest, current) =>
      current.value > highest.value ? current : highest,
    { name: "None", value: 0 }
  );

  const totalCategoryExpense = categoryData.reduce(
    (total, category) => total + category.value,
    0
  );

  const highestCategoryPercentage =
    totalCategoryExpense > 0
      ? (
          (highestCategory.value / totalCategoryExpense) *
          100
        ).toFixed(1)
      : 0;

  return (
    <>
      {/* Monthly Spending Comparison */}
      <div className="monthly-comparison">
        <h3>Monthly Spending Comparison</h3>
        <p>Current month vs previous month</p>

        <div className="comparison-values">
          <div>
            <span>Current Month</span>
            <strong>
              ₹{currentMonthTotal.toLocaleString("en-IN")}
            </strong>
          </div>

          <div>
            <span>Previous Month</span>
            <strong>
              ₹{previousMonthTotal.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <p className="comparison-result">
          {monthlyChangePercentage === null
            ? "No previous month data to compare."
            : `${Math.abs(Number(monthlyChangePercentage))}% ${
                monthlyDifference > 0
                  ? "higher"
                  : monthlyDifference < 0
                  ? "lower"
                  : "unchanged"
              } than last month`}
        </p>
      </div>

      {/* Highest Spending Category */}
      <div className="analytics-insight">
        <div>
          <p className="insight-label">Highest Spending Category</p>
          <h3>{highestCategory.name}</h3>
          <span>
            {highestCategoryPercentage}% of your total spending
          </span>
        </div>

        <div className="insight-amount">
          ₹{highestCategory.value.toLocaleString("en-IN")}
        </div>
      </div>

      {/* Category-wise Spending */}
      <div className="category-comparison">
        <h3>Category-wise Spending</h3>
        <p>Your spending by category</p>

        {sortedCategoryData.length === 0 ? (
          <p className="chart-empty">No expense data available yet.</p>
        ) : (
          sortedCategoryData.map((category) => {
            const percentage =
              totalCategoryExpense > 0
                ? (category.value / totalCategoryExpense) * 100
                : 0;

            return (
              <div className="category-row" key={category.name}>
                <div className="category-row-info">
                  <span>{category.name}</span>
                  <strong>
                    ₹{category.value.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="category-progress">
                  <div
                    className="category-progress-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Existing Charts */}
      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-heading">
            <div>
              <h3>Expense Overview</h3>
              <p>Your monthly spending activity</p>
            </div>
            <span className="chart-period">Last 6 Months</span>
          </div>

          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => `₹${value}`} />
                <Bar
                  dataKey="expenses"
                  fill="#7658ed"
                  radius={[7, 7, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-heading">
            <div>
              <h3>Category Breakdown</h3>
              <p>Where your money goes</p>
            </div>
          </div>

          <div className="chart-area">
            {categoryData.length === 0 ? (
              <p className="chart-empty">
                No expense data available yet.
              </p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    outerRadius={85}
                    innerRadius={48}
                    paddingAngle={3}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ExpenseCharts;