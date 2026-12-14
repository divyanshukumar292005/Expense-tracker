function Reports({
  expenses,
  handleExportCSV,
  handleExportPDF,
}) {
  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="reports-page">
      <h1 style={{ color: "#1e293b" }}>Reports</h1>
      <p>Generate and download your expense reports.</p>

      <div className="reports-summary">
        <div className="reports-card">
          <h3>Total Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>

        <div className="reports-card">
          <h3>Total Expenses</h3>
          <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="reports-card">
        <h2>Download Reports</h2>
        <p>Choose your preferred report format.</p>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
  <button onClick={handleExportCSV}>
    Download CSV
  </button>

  <button onClick={handleExportPDF}>
    Download PDF
  </button>
</div>
      </div>

      <p>
        Generated on: {new Date().toLocaleDateString("en-IN")}
      </p>
    </div>
  );
}

export default Reports;