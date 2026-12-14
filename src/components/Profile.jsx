function Profile({ user, onLogout }) {
  return (
    <div className="reports-page">
      <h1 style={{ color: "#1e293b" }}>My Profile</h1>
      <p>Your account information</p>

      <div className="reports-card">
        <h2>Personal Information</h2>

        <p>
          <strong>Name:</strong> {user?.name || "Not available"}
        </p>

        <p>
          <strong>Email:</strong> {user?.email || "Not available"}
        </p>

        <button onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;