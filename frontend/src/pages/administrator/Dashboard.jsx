import "../../styles/Dashboard.css";
import "../../styles/components.css";

import StatCard from "../../components/StatCard";
import BarChart from "../../components/BarChart";
import DonutChart from "../../components/DonutChart";
import OrdersTable from "../../components/OrdersTable";
import TopProducts from "../../components/TopProducts";

import { stats } from "../../data/mockData";

export default function Dashboard() {
  return (
    <section className="page-body">
      <div className="page-title">
        <h1>Dashboard Overview</h1>
        <span className="page-date">Friday, June 5, 2026</span>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        {stats.map((s, i) => (
          <StatCard
            key={i}
            title={s.title}
            value={s.value}
            change={s.change}
            up={s.up}
            icon={s.icon}
            color={s.color}
            barWidth={`${60 + i * 10}%`}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="charts-row">
        <div className="card chart-card">
          <div className="card-header">
            <span className="card-title">Weekly Revenue</span>
            <span className="card-badge">This Week</span>
          </div>
          <BarChart />
        </div>
        <div className="card donut-card">
          <div className="card-header">
            <span className="card-title">Traffic Sources</span>
            <span className="card-badge">Live</span>
          </div>
          <DonutChart />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bottom-row">
        <OrdersTable />
        <TopProducts />
      </div>
    </section>
  );
}
