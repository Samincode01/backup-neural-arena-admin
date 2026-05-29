export function ContestStatusBadge({ status }) {
  let badgeClass = "badge-cyan";

  if (status === "Live") {
    badgeClass = "badge-green";
  } else if (status === "Paused") {
    badgeClass = "badge-orange";
  } else if (status === "Ended") {
    badgeClass = "badge-gray";
  }

  return (
    <span className={`badge ${badgeClass}`}>
      {status}
    </span>
  );
}
