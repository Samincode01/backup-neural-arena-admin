import { useState } from "react";
import { Link, useParams } from "react-router";

// UI-only prototype: static contest-scoped participant data.
const participantsByContest = {
  "1": [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      institution: "MIT",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 2,
      name: "Alice Smith",
      email: "alice@example.com",
      institution: "Stanford",
      track: "Vision",
      paymentStatus: "Pending",
    },
    {
      id: 3,
      name: "Rahul Khan",
      email: "rahul@example.com",
      institution: "BUET",
      track: "Robotics",
      paymentStatus: "Completed",
    },
  ],
  "2": [
    {
      id: 4,
      name: "Sara Ahmed",
      email: "sara@example.com",
      institution: "NSU",
      track: "NLP",
      paymentStatus: "Completed",
    },
    {
      id: 5,
      name: "Michael Chen",
      email: "michael@example.com",
      institution: "HKUST",
      track: "CV",
      paymentStatus: "Pending",
    },
  ],
};

const contestsById = {
  "1": { id: 1, contest_name: "NeuralArena AI Challenge 2026" },
  "2": { id: 2, contest_name: "Deep Learning Sprint 2026" },
};

const judges = [
  {
    id: 1,
    name: "Dr. Rahman",
    specialty: "Computer Vision",
    email: "rahman@neuralarena.com",
  },
  {
    id: 2,
    name: "Prof. Lee",
    specialty: "NLP",
    email: "lee@neuralarena.com",
  },
  {
    id: 3,
    name: "Dr. Patel",
    specialty: "Robotics",
    email: "patel@neuralarena.com",
  },
];

const admins = [
  {
    id: 1,
    name: "Platform Admin",
    role: "super_admin",
  },
  { id: 2, name: "Operations Admin", role: "admin" },
];

export default function Users() {
  const { contestId } = useParams();
  const [tab, setTab] = useState("p");

  const contest = contestsById[contestId];
  const participants =
    participantsByContest[contestId] ?? [];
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
            User Management
          </div>

          <div className="dash-sub">
            {contest
              ? `${contest.contest_name} · Manage participants, judges, and admins`
              : "Manage participants, judges, and admins"}
          </div>
        </div>

        <div className="flex gap-2.5">
          <input
            type="text"
            placeholder="Search users..."
            className="w-[220px]"
          />

          <button className="btn btn-outline">
            + Create Judge
          </button>

          <button className="btn btn-primary">
            ↓ Export
          </button>
        </div>
      </div>

      <div className="tab-nav">
        <button
          className={`tab-btn ${
            tab === "p" ? "active" : ""
          }`}
          onClick={() => setTab("p")}
        >
          Participants ({participants.length})
        </button>

        <button
          className={`tab-btn ${
            tab === "j" ? "active" : ""
          }`}
          onClick={() => setTab("j")}
        >
          Judges ({judges.length})
        </button>

        <button
          className={`tab-btn ${
            tab === "a" ? "active" : ""
          }`}
          onClick={() => setTab("a")}
        >
          Admins ({admins.length})
        </button>
      </div>

      {tab === "p" && (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Institution</th>
              <th>Track</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {participants.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="avatar h-7 w-7 text-[10px]">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>

                    {user.name}
                  </div>
                </td>

                <td className="text-[13px] text-[var(--text2)]">
                  {user.email}
                </td>

                <td className="text-[13px] text-[var(--text2)]">
                  {user.institution}
                </td>

                <td>
                  <span className="badge badge-cyan">
                    {user.track}
                  </span>
                </td>

                <td>
                  <span
                    className={`badge ${
                      user.paymentStatus ===
                      "Completed"
                        ? "badge-green"
                        : "badge-yellow"
                    }`}
                  >
                    {user.paymentStatus}
                  </span>
                </td>

                <td>
                  <div className="flex gap-1.5">
                    <button className="btn btn-success btn-sm">
                      Approve
                    </button>

                    <button className="btn btn-danger btn-sm">
                      Ban
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "j" && (
        <table className="data-table">
          <thead>
            <tr>
              <th>Judge</th>
              <th>Specialty</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {judges.map((judge) => (
              <tr key={judge.id}>
                <td>{judge.name}</td>
                <td>{judge.specialty}</td>
                <td>{judge.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "a" && (
        <table className="data-table">
          <thead>
            <tr>
              <th>Admin</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id}>
                <td>{admin.name}</td>

                <td>
                  <span className="badge badge-red">
                    Admin
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

