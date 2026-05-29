import { Link, useParams } from "react-router";

// UI-only prototype: static contest-scoped leaderboard data.
const contestsById = {
  "1": { id: 1, contest_name: "NeuralArena AI Challenge 2026" },
  "2": { id: 2, contest_name: "Deep Learning Sprint 2026" },
};

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const leaderboardByContest = {
  "1": [
    {
      id: 1,
      name: "John Doe",
      track: "NLP",
      score: 9850,
      scoreBarWidth: "98%",
      submissions: 42,
      lastSubmit: "2 mins ago",
    },
    {
      id: 2,
      name: "Alice Smith",
      track: "Vision",
      score: 9420,
      scoreBarWidth: "94%",
      submissions: 37,
      lastSubmit: "5 mins ago",
    },
    {
      id: 3,
      name: "Rahul Khan",
      track: "Robotics",
      score: 8970,
      scoreBarWidth: "89%",
      submissions: 31,
      lastSubmit: "9 mins ago",
    },
  ],
  "2": [
    {
      id: 4,
      name: "Sara Ahmed",
      track: "NLP",
      score: 8120,
      scoreBarWidth: "96%",
      submissions: 33,
      lastSubmit: "4 mins ago",
    },
    {
      id: 5,
      name: "Michael Chen",
      track: "CV",
      score: 7460,
      scoreBarWidth: "89%",
      submissions: 29,
      lastSubmit: "7 mins ago",
    },
  ],
};

export default function Leaderboard() {
  const { contestId } = useParams();

  const contest = contestsById[contestId];
  const showContestNotFound = !contest;
  const entries =
    leaderboardByContest[contestId] ?? [];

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

  const contestName = contest.contest_name;

  return (
    <div className="mx-auto max-w-[1040px] px-8 pb-[60px] pt-[100px]">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="section-eyebrow mb-2.5">
            Live Rankings
          </p>

          <h2 className="mb-1 font-[var(--serif)] text-[38px] font-normal">
            Leader
            <em className="italic text-[var(--accent)]">
              board
            </em>
          </h2>

          <p className="text-[13.5px] text-[var(--text2)]">
            {contestName} · Updated just now
          </p>
        </div>

        <div className="live-badge">
          <div className="live-dot" />
          Live
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Participant</th>
            <th>Track</th>
            <th>Score</th>
            <th>Subs</th>
            <th>Last Submit</th>
          </tr>
        </thead>

        <tbody>
          {entries.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="text-[var(--text2)]"
              >
                No rankings available for this contest
                yet.
              </td>
            </tr>
          ) : (
            entries.map((person, index) => (
              <tr key={person.id}>
                <td>
                  <span className="rank-num">
                    #{index + 1}
                  </span>
                </td>

                <td>
                  <div className="flex items-center gap-2">
                    <div className="avatar h-7 w-7 text-[10px]">
                      {initials(person.name)}
                    </div>

                    {person.name}
                  </div>
                </td>

                <td>
                  <span className="badge badge-cyan">
                    {person.track}
                  </span>
                </td>

                <td>
                  <div className="flex items-center gap-2">
                    <span className="mono">
                      {person.score.toLocaleString()}
                    </span>

                    <div className="score-bar-bg">
                      <div
                        className="score-bar w-[98%]"
                        style={{
                          width: person.scoreBarWidth,
                        }}
                      />
                    </div>
                  </div>
                </td>

                <td className="mono">
                  {person.submissions}
                </td>

                <td className="text-[12.5px] text-[var(--text3)]">
                  {person.lastSubmit}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="mt-3.5 text-center text-[13px] text-[var(--text3)]">
        Showing {entries.length} participants
      </div>
    </div>
  );
}

