import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Wallet,
  FileText,
  UserRound,
  Settings,
  CircleHelp,
  LogOut,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Transactions", icon: ArrowLeftRight },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Budget", icon: Wallet },
  { name: "Reports", icon: FileText },
];

function Sidebar({ activePage, onNavigate, onLogout  }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Wallet size={23} />
        </div>
        <span>ExpenseFlow</span>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-menu">
  {menuItems.map((item) => {
    const Icon = item.icon;

    return (
      <div
        key={item.name}
        className={`sidebar-link ${activePage === item.name ? "active" : ""}`}
        onClick={() => onNavigate(item.name)}
      >
        <Icon size={19} />
        <span>{item.name}</span>
      </div>
    );
  })}
</nav>

      <p className="sidebar-heading preferences-heading">PREFERENCES</p>

      <div className="sidebar-menu">
        <div
  className={`sidebar-link ${activePage === "Profile" ? "active" : ""}`}
  onClick={() => onNavigate("Profile")}
>
  <UserRound size={19} />
  <span>Profile</span>
</div>

       <div
  className={`sidebar-link ${activePage === "Settings" ? "active" : ""}`}
  onClick={() => onNavigate("Settings")}
>
  <Settings size={19} />
  <span>Settings</span>
</div>
<div
  className={`sidebar-link ${activePage === "Help & Support" ? "active" : ""}`}
  onClick={() => onNavigate("Help & Support")}
>
  <CircleHelp size={19} />
  <span>Help & Support</span>
</div>
        </div>

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <div className="upgrade-icon">
            <Sparkles size={20} />
          </div>
          <h3>Upgrade to Pro</h3>
          <p>Get advanced insights and unlimited tracking.</p>
          <button>Upgrade Now</button>
        </div>

        <div className="sidebar-link logout-link" onClick={onLogout}>
          <LogOut size={19} />
          <span>Log Out</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;