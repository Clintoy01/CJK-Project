import "../styles/components.css";

const segments = [
  { pct: 40, color: "var(--accent-1)", label: "Direct"   },
  { pct: 30, color: "var(--accent-2)", label: "Referral" },
  { pct: 20, color: "var(--accent-3)", label: "Social"   },
  { pct: 10, color: "var(--accent-4)", label: "Other"    },
];

export default function DonutChart() {
  const radius = 40;
  const circ   = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 100 100" className="donut-svg">
        {segments.map((s, i) => {
          const offset = circ - (s.pct / 100) * circ;
          const rotate = (cumulative / 100) * 360;
          cumulative += s.pct;
          return (
            <circle
              key={i}
              cx="50" cy="50" r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth="12"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform={`rotate(${rotate - 90} 50 50)`}
              style={{ transition: "stroke-dashoffset 0.8s ease" }}
            />
          );
        })}
        <text x="50" y="46" textAnchor="middle" className="donut-label-main">73%</text>
        <text x="50" y="58" textAnchor="middle" className="donut-label-sub">Goal</text>
      </svg>

      <div className="donut-legend">
        {segments.map((s, i) => (
          <div key={i} className="legend-item">
            <span className="legend-dot" style={{ background: s.color }} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
