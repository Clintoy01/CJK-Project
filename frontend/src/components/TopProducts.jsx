import "../styles/components.css";
import { topProducts } from "../data/mockData";

export default function TopProducts() {
  return (
    <div className="card products-card">
      <div className="card-header">
        <span className="card-title">Top Products</span>
        <button className="view-all">View all ◇</button>
      </div>
      <div className="products-list">
        {topProducts.map((p, i) => (
          <div key={i} className="product-row">
            <div className="product-rank">0{i + 1}</div>
            <div className="product-info">
              <span className="product-name">{p.name}</span>
              <div className="product-bar-bg">
                <div
                  className="product-bar-fill"
                  style={{
                    width: `${p.pct}%`,
                    background: `var(--accent-${i + 1})`,
                  }}
                />
              </div>
            </div>
            <span className="product-sales">{p.sales} sold</span>
          </div>
        ))}
      </div>
    </div>
  );
}
