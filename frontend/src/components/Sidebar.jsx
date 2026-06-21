import "../styles/Sidebar.css";
import { menuItems } from "../data/mockData";
import { LayoutDashboard, BarChart2, Users, Package, ShoppingCart, FileText, Settings, LogOut } from "lucide-react";

const iconMap = {
  "Dashboard": LayoutDashboard,
  "Analytics": BarChart2,
  "Users": Users,
  "Products": Package,
  "Orders": ShoppingCart,
  "Reports": FileText,
  "Settings": Settings,
};

export default function Sidebar({ open, active, onNavigate, user, onLogout }) {
  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      <div className="sidebar-logo">
        <span className="logo-diamond">👑</span>
        {open && (
          <span className="logo-text">
            KING BEBOY
          </span>
        )}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = iconMap[item.label];
          return (
            <button
              key={item.label}
              className={`nav-item ${active === item.label ? "nav-active" : ""}`}
              onClick={() => onNavigate(item.label)}
            >
              <span className="nav-icon">{Icon ? <Icon size={20} /> : item.icon}</span>
              {open && <span className="nav-label">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">{user?.avatar ?? "KB"}</div>
        {open && (
          <div className="user-info">
            <span className="user-name">{user?.username ?? "King Beboy"}</span>
            <span className="user-role">{user?.role ?? "Administrator"}</span>
          </div>
        )}
        {open && (
          <button className="logout-btn" onClick={onLogout} title="Logout">
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  );
}
