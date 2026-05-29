import { useState } from "react";
import { ContestCard } from "./ContestCard";
import { ContestModal } from "./ContestModal";

export default function AdminContests() {
  const [modalOpen, setModalOpen] =
    useState(false);

  // UI-only prototype: static contests.
  const contests = [
    {
      id: 1,
      contest_name:
        "NeuralArena AI Challenge 2026",
      description:
        "Annual AI hackathon with vision, NLP, and robotics tracks.",
      start_time: "2026-06-20T09:00",
      end_time: "2026-06-25T18:00",
      registration_fee: 500,
      max_participate: 2000,
      status: "Live",
    },
    {
      id: 2,
      contest_name:
        "Deep Learning Sprint 2026",
      description:
        "Focused sprint on generative AI and large language models.",
      start_time: "2026-08-12T10:00",
      end_time: "2026-08-18T20:00",
      registration_fee: 350,
      max_participate: 1200,
      status: "Upcoming",
    },
  ];

  function handlePauseContest() {
    // UI-only prototype: no backend actions.
  }

  function handleDeleteContest() {
    // UI-only prototype: no backend actions.
  }

  return (
    <div className="dash-content">
      <div className="dash-header">
        <div>
          <div className="dash-title">
            Available Contests
          </div>

          <div className="dash-sub">
            Select a contest to open its
            dashboard
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setModalOpen(true)}
        >
          + New Contest
        </button>
      </div>

      {contests.length === 0 ? (
        <p className="text-sm text-[var(--text2)]">
          No contests yet. Create one to get
          started.
        </p>
      ) : (
        <div className="contest-table">
          {contests.map((contest) => (
            <ContestCard
              key={contest.id}
              contest={contest}
              onPause={handlePauseContest}
              onDelete={handleDeleteContest}
            />
          ))}
        </div>
      )}

      <ContestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
