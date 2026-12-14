function Navbar({ user, onLogout }) {
  return (
    <nav className="top-navbar">
      <div>
        <h2>ExpenseFlow</h2>
        <p>Personal Finance Dashboard</p>
      </div>

      <div className="navbar-user">
        <span>
          Welcome, {user?.name || "User"}
        </span>

        <button onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;