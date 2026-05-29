import { Link } from "react-router";

export default function AdminDashboard() {
  return (
    <div className="dash-content">
      <div className="dash-header">
        <div>
          <div className="dash-title">
            Admin Dashboard
          </div>

          <div className="dash-sub">
            Platform overview and quick actions
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            Active Contests
          </div>

          <div className="stat-value">2</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Total Participants
          </div>

          <div className="stat-value">5</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Revenue (BDT)
          </div>

          <div className="stat-value">
            ৳0
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Pending Payments
          </div>

          <div className="stat-value">0</div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Link
          to="/admin-contests"
          className="btn btn-primary"
        >
          Manage Contests
        </Link>
      </div>
    </div>
  );
}
