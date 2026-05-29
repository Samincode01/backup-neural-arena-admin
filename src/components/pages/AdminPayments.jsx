import { Link, useParams } from "react-router";

// UI-only prototype: static contest-scoped payment data.
const contestsById = {
  "1": { id: 1, contest_name: "NeuralArena AI Challenge 2026", registration_fee: 500 },
  "2": { id: 2, contest_name: "Deep Learning Sprint 2026", registration_fee: 350 },
};

const paymentsByContest = {
  "1": [
    {
      id: 1021,
      participant: "John Doe",
      amount: 500,
      method: "Bkash",
      status: "Completed",
    },
    {
      id: 1022,
      participant: "Alice Smith",
      amount: 500,
      method: "Nagad",
      status: "Pending",
    },
    {
      id: 1023,
      participant: "Rahul Khan",
      amount: 500,
      method: "Rocket",
      status: "Failed",
    },
  ],
  "2": [
    {
      id: 1121,
      participant: "Sara Ahmed",
      amount: 350,
      method: "Bkash",
      status: "Completed",
    },
    {
      id: 1122,
      participant: "Michael Chen",
      amount: 350,
      method: "Nagad",
      status: "Pending",
    },
  ],
};

const statsByContest = {
  "1": { revenue: 1000, pending: 1, failed: 1 },
  "2": { revenue: 350, pending: 1, failed: 0 },
};

export default function Payments() {
  const { contestId } = useParams();

  const contest = contestsById[contestId];
  const payments = paymentsByContest[contestId] ?? [];
  const stats = statsByContest[contestId] ?? {
    revenue: 0,
    pending: 0,
    failed: 0,
  };
  const showContestNotFound = !contest;

  if (showContestNotFound) {
    return (
      <div className="dash-content">
        <p className="text-sm text-[var(--text2)]">
          Contest not found.
        </p>

        <Link
          to="/admin-contests"
          className="btn btn-outline btn-sm mt-4"
        >
          ← Back to contests
        </Link>
      </div>
    );
  }

  return (
    <div className="dash-content">
      <div className="dash-header">
        <div>
          <div className="dash-title">
            Payment Monitoring
          </div>

          <div className="dash-sub">
            {contest
              ? `${contest.contest_name} · Track transactions and payment status`
              : "Track transactions and payment status"}
          </div>
        </div>

        <button className="btn btn-outline">
          ↓ Export
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            Total Revenue
          </div>

          <div className="stat-value">
            ৳{stats.revenue.toLocaleString()}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Pending
          </div>

          <div className="stat-value">
            {stats.pending}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Failed
          </div>

          <div className="stat-value">
            {stats.failed}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Transactions
          </div>

          <div className="stat-value">
            {payments.length}
          </div>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Participant</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td className="mono">
                #{payment.id}
              </td>

              <td>{payment.participant}</td>

              <td className="mono">
                ৳{payment.amount}
              </td>

              <td>{payment.method}</td>

              <td>
                <span
                  className={`badge ${
                    payment.status === "Completed"
                      ? "badge-green"
                      : payment.status === "Pending"
                        ? "badge-yellow"
                        : "badge-red"
                  }`}
                >
                  {payment.status}
                </span>
              </td>

              <td>
                {payment.status === "Pending" && (
                  <button className="btn btn-success btn-sm">
                    Verify
                  </button>
                )}

                {payment.status === "Failed" && (
                  <button className="btn btn-outline btn-sm">
                    Refund
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

