import "../styles/components.css";

export default function StatCard({ title, value, change, up, icon, color, barWidth }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-title">{title}</span>
        <span className="stat-icon" style={{ color }}>{icon}</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className={`stat-change ${up ? "up" : "down"}`}>
        <span>{up ? "▲" : "▼"}</span> {change} vs last month
      </div>
      <div className="stat-bar">
        <div className="stat-bar-fill" style={{ width: barWidth, background: color }} />
      </div>
    </div>
  );
}
