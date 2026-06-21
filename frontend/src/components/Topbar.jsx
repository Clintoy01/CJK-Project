import "../styles/Topbar.css";

export default function Topbar({ active, dark, onToggleSidebar, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn" onClick={onToggleSidebar}>
          <span>☰</span>
        </button>
        <div className="breadcrumb">
          <span className="breadcrumb-parent">App</span>
          <span className="breadcrumb-sep">◇</span>
          <span className="breadcrumb-current">{active}</span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="search-bar">
          <span>⬡</span>
          <input placeholder="Search anything..." />
        </div>
        <button className="icon-btn notif-btn">
          <span>◈</span>
          <span className="notif-badge">3</span>
        </button>
        <button className="theme-toggle" onClick={onToggleTheme} title="Toggle theme">
          {dark ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}
