import { useEffect, useState } from "react";

function Settings() {
  const [currency, setCurrency] = useState(
    localStorage.getItem("expenseCurrency") || "INR"
  );

  const [dateFormat, setDateFormat] = useState(
    localStorage.getItem("expenseDateFormat") || "DD/MM/YYYY"
  );

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem("expenseCurrency", currency);
    localStorage.setItem("expenseDateFormat", dateFormat);
    setSaved(true);
  };

  useEffect(() => {
    if (saved) {
      const timer = setTimeout(() => setSaved(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [saved]);

  return (
    <div className="reports-page">
      <h1 style={{ color: "#1e293b" }}>Settings</h1>
      <p>Manage your application preferences.</p>

      <div className="reports-card">
        <h2>General Preferences</h2>

        <div style={{ marginBottom: "20px" }}>
          <label>Currency</label>
          <br />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="INR">Indian Rupee (₹)</option>
            <option value="USD">US Dollar ($)</option>
            <option value="EUR">Euro (€)</option>
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Date Format</label>
          <br />
          <select
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <button onClick={handleSave}>Save Settings</button>

        {saved && (
          <p style={{ color: "green" }}>
            Settings saved successfully!
          </p>
        )}
      </div>
    </div>
  );
}

export default Settings;