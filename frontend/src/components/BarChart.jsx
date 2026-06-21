import "../styles/components.css";
import { weekData, days } from "../data/mockData";

export default function BarChart() {
  const max = Math.max(...weekData);
  return (
    <div className="bar-chart">
      {weekData.map((val, i) => (
        <div key={i} className="bar-col">
          <div
            className="bar-fill"
            style={{ height: `${(val / max) * 100}%` }}
          />
          <span className="bar-label">{days[i]}</span>
        </div>
      ))}
    </div>
  );
}
