function HelpSupport() {
  return (
    <div className="reports-page">
      <h1 style={{ color: "#1e293b" }}>Help & Support</h1>
      <p>Find answers to common questions about ExpenseFlow.</p>

      <div className="reports-card">
        <h2>Frequently Asked Questions</h2>

        <div>
          <h3>1. How do I add an expense?</h3>
          <p>Go to Dashboard, fill in the expense details and click Add Expense.</p>
        </div>

        <div>
          <h3>2. How can I edit an expense?</h3>
          <p>Open Transactions and click the Edit button.</p>
        </div>

        <div>
          <h3>3. How can I delete an expense?</h3>
          <p>Open Transactions and click Delete.</p>
        </div>

        <div>
          <h3>4. Can I download my reports?</h3>
          <p>Yes! Visit Reports and choose CSV or PDF.</p>
        </div>

        <div>
          <h3>5. Are my expenses saved?</h3>
          <p>Yes, your expenses are stored in the connected database.</p>
        </div>
      </div>

      <div className="reports-card">
        <h2>Need More Help?</h2>
        <p>For technical issues, contact your application administrator.</p>
      </div>
    </div>
  );
}

export default HelpSupport;