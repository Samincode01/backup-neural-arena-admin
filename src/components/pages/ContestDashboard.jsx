import { Link, useParams } from "react-router";

// UI-only prototype: static contest-scoped data.
const contestsById = {
  "1": {
    id: 1,
    contest_name: "NeuralArena AI Challenge 2026",
    status: "Live",
    registration_fee: 500,
    max_participate: 2000,
  },
  "2": {
    id: 2,
    contest_name: "Deep Learning Sprint 2026",
    status: "Upcoming",
    registration_fee: 350,
    max_participate: 1200,
  },
};

const participantsByContest = {
  "1": [
    {
      id: 1,
      name: "John Doe",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 2,
      name: "Alice Smith",
      track: "Vision",
      paymentStatus: "Pending",
    },
    {
      id: 3,
      name: "Rahul Khan",
      track: "Robotics",
      paymentStatus: "Completed",
    },
  ],
  "2": [
    {
      id: 4,
      name: "Sara Ahmed",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 5,
      name: "Michael Chen",
      track: "CV",
      paymentStatus: "Pending",
    },
  ],
};

const recentParticipantsByContest = {
  "1": [
    {
      id: 1,
      name: "John Doe",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 2,
      name: "Alice Smith",
      track: "Vision",
      paymentStatus: "Pending",
    },
    {
      id: 3,
      name: "Rahul Khan",
      track: "Robotics",
      paymentStatus: "Completed",
    },
  ],
  "2": [
    {
      id: 4,
      name: "Sara Ahmed",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 5,
      name: "Michael Chen",
      track: "CV",
      paymentStatus: "Pending",
    },
  ],
};

const statsByContest = {
  "1": {
    submissions: 4321,
    revenue: 524000,
    pending: 14,
    queue: 3,
  },
  "2": {
    submissions: 842,
    revenue: 210000,
    pending: 6,
    queue: 1,
  },
};

const fallbackStats = {
  submissions: 0,
  revenue: 0,
  pending: 0,
  queue: 0,
};

export default function ContestDashboard() {
  const { contestId } = useParams();

  const contest = contestsById[contestId];
  const participants = participantsByContest[contestId] ?? [];
  const recentParticipants =
    recentParticipantsByContest[contestId] ?? [];
  const stats = statsByContest[contestId] ?? fallbackStats;
  const pendingCount = stats.pending;

  if (!contest) {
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
            {contest.contest_name}
          </div>

          <div className="dash-sub">
            Contest dashboard · {contest.status}
          </div>
        </div>

        <div className="flex gap-2.5">
          <Link
            to="/admin-contests"
            className="btn btn-outline"
          >
            ← All Contests
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            Participants
          </div>

          <div className="stat-value">
            {participants.length}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Submissions
          </div>

          <div className="stat-value">
            {stats.submissions}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Revenue (BDT)
          </div>

          <div className="stat-value">
            ৳{stats.revenue.toLocaleString()}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Pending Payments
          </div>

          <div className="stat-value">
            {pendingCount || stats.pending}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Queue Length
          </div>

          <div className="stat-value">
            {stats.queue}
          </div>
        </div>
      </div>

      <div className="grid-2 gap-5">
        <div className="dash-section">
          <div className="dash-section-header">
            <div className="dash-section-title">
              Recent Registrations
            </div>

            <Link
              to={`/admin-contests/${contestId}/users`}
              className="btn btn-outline btn-sm"
            >
              View All
            </Link>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Track</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentParticipants.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="text-[var(--text2)]"
                  >
                    No registrations for this
                    contest yet.
                  </td>
                </tr>
              ) : (
                recentParticipants.map(
                  (person) => (
                    <tr key={person.id}>
                      <td>{person.name}</td>

                      <td>
                        <span className="badge badge-cyan">
                          {person.track}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            person.paymentStatus ===
                            "Completed"
                              ? "badge-green"
                              : "badge-yellow"
                          }`}
                        >
                          {person.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ),
                )
              )}
            </tbody>
          </table>
        </div>

        <div className="dash-section">
          <div className="dash-section-header">
            <div className="dash-section-title">
              System Status
            </div>

            <span className="text-xs text-[var(--success)]">
              All systems operational
            </span>
          </div>

          <div className="card">
            <div className="flex flex-col gap-3">
              {[
                ["Judge Engine", "Online"],
                [
                  "Submission Queue",
                  `${stats.queue} queued`,
                ],
                ["WebSocket Server", "Online"],
                ["Payment Gateway", "Online"],
                ["Database", "Healthy"],
              ].map(([name, value]) => (
                <div
                  key={name}
                  className="flex items-center justify-between text-[13.5px]"
                >
                  <span className="text-[var(--text2)]">
                    {name}
                  </span>

                  <span>
                    <span className="status-dot status-online" />

                    <span className="text-xs text-[var(--success)]">
                      {value}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

