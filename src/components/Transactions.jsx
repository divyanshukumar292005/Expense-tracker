function Transactions({
  expenses,
  filteredExpenses,
  search,
  setSearch,
  filterCategory,
  setFilterCategory,
  filterMonth,
  setFilterMonth,
  handleEdit,
  handleDelete,
  loading,
}) {
  const months = [
    ...new Set(
      expenses
        .filter((expense) => expense.date)
        .map((expense) => expense.date.slice(0, 7))
    ),
  ].sort().reverse();

  return (
    <div className="expense-list">
      <h1 style={{ color: "#1e293b" }}>Transactions</h1>
      <p>Manage all your expenses in one place.</p>

      <input
        type="text"
        placeholder="Search expenses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Education">Education</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
      </select>

      <select
        value={filterMonth}
        onChange={(e) => setFilterMonth(e.target.value)}
      >
        <option value="All">All Months</option>

        {months.map((monthValue) => (
          <option key={monthValue} value={monthValue}>
            {new Date(monthValue + "-01").toLocaleString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </option>
        ))}
      </select>

      <div className="transactions-header">
        <div>
          <h2>All Transactions</h2>
          <p>Manage your latest expenses</p>
        </div>

        <span>{filteredExpenses.length} Transactions</span>
      </div>

      <div className="transactions-table-wrapper">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Expense</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.length === 0 ? (
              <tr>
                <td colSpan="5">No transactions found.</td>
              </tr>
            ) : (
              [...filteredExpenses]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((expense) => (
                  <tr key={expense._id}>
                    <td>{expense.date}</td>
                    <td>{expense.title}</td>
                    <td>
                      <span className="transaction-category">
                        {expense.category}
                      </span>
                    </td>
                    <td className="transaction-amount">
                      ₹{Number(expense.amount).toLocaleString("en-IN")}
                    </td>
                    <td>
                      <button
                        onClick={() => handleEdit(expense)}
                        disabled={loading}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(expense._id)}
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;