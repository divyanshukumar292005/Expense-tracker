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

function Sidebar() {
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
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`sidebar-link ${index === 0 ? "active" : ""}`}
              key={item.name}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      <p className="sidebar-heading preferences-heading">PREFERENCES</p>

      <div className="sidebar-menu">
        <div className="sidebar-link">
          <UserRound size={19} />
          <span>Profile</span>
        </div>

        <div className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </div>

        <div className="sidebar-link">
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

        <div className="sidebar-link logout-link">
          <LogOut size={19} />
          <span>Log Out</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;