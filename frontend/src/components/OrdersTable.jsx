import "../styles/components.css";
import { recentOrders } from "../data/mockData";

export default function OrdersTable() {
  return (
    <div className="card orders-card">
      <div className="card-header">
        <span className="card-title">Recent Orders</span>
        <button className="view-all">View all ◇</button>
      </div>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {recentOrders.map((o, i) => (
            <tr key={i}>
              <td className="order-id">{o.id}</td>
              <td>{o.customer}</td>
              <td className="muted">{o.product}</td>
              <td className="amount">{o.amount}</td>
              <td>
                <span className={`badge badge-${o.status.toLowerCase()}`}>
                  {o.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
