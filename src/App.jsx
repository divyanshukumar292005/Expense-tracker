import { useEffect, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCard";
import ExpenseCharts from "./components/ExpenseCharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Auth from "./components/Auth";
import Transactions from "./components/Transactions";
import Analytics from "./components/Analytics";
import Budget from "./components/Budget";
import Reports from "./components/Reports";
import Profile from "./components/Profile";
import Settings from "./components/Settings";
import HelpSupport from "./components/Help&Support";

const API_URL = "https://expense-tracker-divyanshu.onrender.com/api/expenses";
function App() {
  const [token, setToken] = useState(
    sessionStorage.getItem("expenseToken") || ""
  );

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("expenseUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [activePage, setActivePage] = useState("Dashboard");

  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const [date, setDate] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  });

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterMonth, setFilterMonth] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Login function
  const handleLogin = ({ token, user }) => {
    sessionStorage.setItem("expenseToken", token);
    sessionStorage.setItem("expenseUser", JSON.stringify(user));

    setToken(token);
    setUser(user);
  };

  // Authentication headers
  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("expenseToken");
    sessionStorage.removeItem("expenseUser");

    setToken("");
    setUser(null);
    setExpenses([]);
    setEditingId(null);
    setTitle("");
    setAmount("");
  };

  // Database se expenses load karna
  const fetchExpenses = async () => {
    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        const errorText = await response.text();

        console.log("Expense API Status:", response.status);
        console.log("Expense API Error:", errorText);

        throw new Error("Expenses load nahi hue");
      }

      const data = await response.json();
      setExpenses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Expenses load nahi hue. Backend check karo.");
    }
  };

  useEffect(() => {
    if (token) {
      fetchExpenses();
    } else {
      setExpenses([]);
    }
  }, [token]);

  // Form clear karna
  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("Food");

    const today = new Date();

    setDate(
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
    );

    setEditingId(null);
  };

  // Add aur Update dono
  const handleSubmit = async () => {
    if (!title.trim() || amount === "" || Number(amount) < 0 || !date) {
      alert("Title, valid amount aur date bharo.");
      return;
    }

    setLoading(true);

    try {
      const expenseData = {
        title: title.trim(),
        amount: Number(amount),
        category,
        date,
      };

      const isEditing = editingId !== null;

      const url = isEditing
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(expenseData),
      });

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Save/update error:",
          response.status,
          errorText
        );

        alert(
          isEditing
            ? "Expense update nahi hua."
            : "Expense save nahi hua."
        );

        return;
      }

      await fetchExpenses();
      resetForm();
    } catch (error) {
      console.error("Submit error:", error);
      alert("Server se connection nahi ho raha.");
    } finally {
      setLoading(false);
    }
  };

  // Edit ke liye form mein data bharna
  const handleEdit = (expense) => {
    setTitle(expense.title ?? "");
    setAmount(String(expense.amount ?? ""));
    setCategory(expense.category || "Food");
    setDate(expense.date || "");
    setEditingId(expense._id);
  };

  // Database se expense delete karna
  const handleDelete = async (id) => {
    if (!id) {
      alert("Expense ID nahi mili.");
      return;
    }

    const confirmed = window.confirm(
      "Kya tum ye expense delete karna chahte ho?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        const errorText = await response.text();

        console.error(
          "Delete error:",
          response.status,
          errorText
        );

        alert("Expense delete nahi hua.");
        return;
      }

      await fetchExpenses();

      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Server se connection nahi ho raha.");
    }
  };

  // Search aur filters
  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = (expense.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      filterCategory === "All" ||
      expense.category === filterCategory;

    const expenseMonth = expense.date
      ? expense.date.slice(0, 7)
      : "";

    const matchesMonth =
      filterMonth === "All" ||
      expenseMonth === filterMonth;

    return matchesSearch && matchesCategory && matchesMonth;
  });

  // CSV Export
  const handleExportCSV = () => {
    if (filteredExpenses.length === 0) {
      alert("No expenses available to export!");
      return;
    }

    const headers = ["Date", "Title", "Category", "Amount"];

    const csvRows = filteredExpenses.map((expense) => [
      expense.date,
      `"${String(expense.title || "").replace(/"/g, '""')}"`,
      expense.category,
      expense.amount,
    ]);

    const csvContent = [
      headers.join(","),
      ...csvRows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ExpenseFlow-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // PDF Export
  const handleExportPDF = () => {
    if (filteredExpenses.length === 0) {
      alert("No expenses available to export!");
      return;
    }

    const doc = new jsPDF();

    const reportTotal = filteredExpenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    );

    doc.setFontSize(20);
    doc.text("ExpenseFlow Report", 14, 20);

    doc.setFontSize(11);

    doc.text(
      `Generated: ${new Date().toLocaleDateString("en-IN")}`,
      14,
      30
    );

    doc.text(
      `Total Transactions: ${filteredExpenses.length}`,
      14,
      40
    );

    doc.text(
      `Total Expenses: Rs. ${reportTotal.toLocaleString("en-IN")}`,
      14,
      48
    );

    autoTable(doc, {
      startY: 58,
      head: [["Date", "Title", "Category", "Amount"]],
      body: filteredExpenses.map((expense) => [
        expense.date || "-",
        expense.title || "-",
        expense.category || "-",
        `Rs. ${Number(expense.amount).toLocaleString("en-IN")}`,
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [37, 99, 235],
      },
      styles: {
        fontSize: 9,
      },
    });

    doc.save("ExpenseFlow-Report.pdf");
  };

  // Total expense
  const totalExpense = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Monthly summary
  const monthlyExpenses = expenses.filter((expense) => {
    if (filterMonth === "All") return true;

    return expense.date?.slice(0, 7) === filterMonth;
  });

  const monthlyTotal = monthlyExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const monthlyCount = monthlyExpenses.length;

  const monthlyAverage =
    monthlyCount > 0 ? monthlyTotal / monthlyCount : 0;

  const formattedMonthlyTotal =
    monthlyTotal.toLocaleString("en-IN");

  const formattedMonthlyAverage = monthlyAverage.toLocaleString(
    "en-IN",
    {
      maximumFractionDigits: 2,
    }
  );

  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      
<Sidebar
  activePage={activePage}
  onNavigate={setActivePage}
  onLogout={handleLogout}
/>
      <main className="main-content">
        <Navbar user={user} onLogout={handleLogout} />
        {activePage === "Transactions" ? (
  <Transactions
    expenses={expenses}
    filteredExpenses={filteredExpenses}
    search={search}
    setSearch={setSearch}
    filterCategory={filterCategory}
    setFilterCategory={setFilterCategory}
    filterMonth={filterMonth}
    setFilterMonth={setFilterMonth}
    handleEdit={handleEdit}
    handleDelete={handleDelete}
    loading={loading}
  />
) : activePage === "Analytics" ? (
  <Analytics expenses={expenses} />
) : activePage === "Budget" ? (
  <Budget expenses={expenses} />
  ) : activePage === "Profile" ? (
  <Profile user={user} onLogout={handleLogout} />
  ) : activePage === "Settings" ? (
  <Settings />
  ) : activePage === "Help & Support" ? (
  <HelpSupport />
) : activePage === "Reports" ? (
  <Reports
    expenses={filteredExpenses}
    handleExportCSV={handleExportCSV}
    handleExportPDF={handleExportPDF}
  />
) : (
  <>  

        <div className="dashboard-heading">
          <button className="export-btn" onClick={handleExportCSV}>
            ↓ Export CSV
          </button>

          <button className="export-btn" onClick={handleExportPDF}>
            ↓ Export PDF
          </button>

          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's your financial summary.</p>
          </div>

          <span>
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        <SummaryCards totalExpense={totalExpense} />

        <div className="monthly-summary">
          <div className="monthly-summary-header">
            <h2>Monthly Summary</h2>

            <span>
              {filterMonth === "All"
                ? "All Months"
                : new Date(filterMonth + "-01").toLocaleString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
            </span>
          </div>

          <div className="monthly-summary-grid">
            <div className="monthly-summary-item">
              <p>Total Expense</p>
              <h3>₹{formattedMonthlyTotal}</h3>
            </div>

            <div className="monthly-summary-item">
              <p>Transactions</p>
              <h3>{monthlyCount}</h3>
            </div>

            <div className="monthly-summary-item">
              <p>Average Expense</p>
              <h3>₹{formattedMonthlyAverage}</h3>
            </div>
          </div>
        </div>

        <ExpenseCharts expenses={expenses} />

        {/* Existing Expense Tracker content */}
        <h1>Expense Tracker</h1>
        <p>Track your daily expenses</p>

        <div className="expense-container">
          <div className="total-expense">
            <p>Total Expense</p>
            <h2>₹{totalExpense}</h2>
          </div>

          <div className="expense-form-card">
            <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>

            <input
              type="text"
              placeholder="Expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="number"
              min="0"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Education">Education</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button onClick={handleSubmit} disabled={loading}>
              {loading
                ? "Please wait..."
                : editingId
                  ? "Update Expense"
                  : "Add Expense"}
            </button>

            {editingId && (
              <button onClick={resetForm} disabled={loading}>
                Cancel Edit
              </button>
            )}
          </div>

          <div className="expense-list">
            {/* Search */}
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

              {[
                ...new Set(
                  expenses
                    .filter((expense) => expense.date)
                    .map((expense) => expense.date.slice(0, 7))
                ),
              ]
                .sort()
                .reverse()
                .map((monthValue) => (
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
                <h2>Recent Transactions</h2>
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

            <h2>Your Expenses</h2>
          </div>
        </div>
        </>
                )}
      </main>
      
    </div>
  );
}

export default App;