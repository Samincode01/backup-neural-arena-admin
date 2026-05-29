import { Link } from "react-router";
import { ContestStatusBadge } from "./ContestStatusBadge";

function formatDateTime(value) {
  if (!value) {
    return "—";
  }

  return new Date(value).toLocaleString();
}

export function ContestCard({
  contest,
  onPause,
  onDelete,
}) {
  const canTogglePause =
    contest.status === "Live" ||
    contest.status === "Paused";

  return (
    <div className="contest-card mb-3.5">
      <div className="contest-top">
        <div>
          <div className="contest-name">
            {contest.contest_name}
          </div>

          <div className="contest-meta">
            <span className="meta-item">
              📅 {formatDateTime(contest.start_time)}
            </span>

            <span className="meta-item">
              🏁 {formatDateTime(contest.end_time)}
            </span>

            <span className="meta-item">
              ৳ {contest.registration_fee}
            </span>

            <span className="meta-item">
              👥 max {contest.max_participate}
            </span>
          </div>
        </div>

        <ContestStatusBadge status={contest.status} />
      </div>

      <p className="text-[13.5px] text-[var(--text2)]">
        {contest.description}
      </p>

      <div className="mt-[18px] flex flex-wrap gap-2.5">
        <Link
          to={`/admin-contests/${contest.id}`}
          className="btn btn-primary btn-sm"
        >
          View Dashboard
        </Link>

        {canTogglePause && (
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onPause(contest.id)}
          >
            {contest.status === "Paused"
              ? "▶ Resume"
              : "⏸ Pause"}
          </button>
        )}

        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => onDelete(contest.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
