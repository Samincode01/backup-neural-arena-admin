import { Link, useLocation } from "react-router";
import { getContestId, isSidebarRoute } from "./sidebarRoutes";

function Item({ to, icon, children, onNavigate, end = false }) {
  const path = useLocation().pathname;
  const active = end
    ? path === to
    : path === to || path.startsWith(`${to}/`);

  return (
    <Link
      to={to}
      className={`sidebar-item ${active ? "active" : ""}`}
      onClick={onNavigate}
    >
      <span className="sidebar-icon">{icon}</span>
      {children}
    </Link>
  );
}

function SidebarPanel({ mobileOpen, onMobileClose, children }) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={onMobileClose}
          aria-label="Close menu"
        />
      )}

      <div
        id="sidebar"
        className={`show${mobileOpen ? " mobile-open" : ""}`}
      >
        {children}
      </div>
    </>
  );
}

export function Sidebar({ mobileOpen = false, onMobileClose }) {
  const path = useLocation().pathname;

  if (!isSidebarRoute(path)) {
    return null;
  }

  const contestId = getContestId(path);
  const inContest = Boolean(contestId);
  const close = onMobileClose;

  return (
    <SidebarPanel mobileOpen={mobileOpen} onMobileClose={onMobileClose}>
      <div className="sidebar-section">
        <div className="sidebar-label">Admin</div>

        <Item
          to={inContest ? `/contest/${contestId}` : "/dashboard"}
          icon="📊"
          onNavigate={close}
          end
        >
          Dashboard
        </Item>

        <Item to="/contest" icon="🏆" onNavigate={close} end>
          Contests
        </Item>

        {inContest && (
          <>
            <Item
              to={`/contest/${contestId}/users`}
              icon="👥"
              onNavigate={close}
              end
            >
              Users
            </Item>

            <Item
              to={`/contest/${contestId}/payments`}
              icon="💳"
              onNavigate={close}
              end
            >
              Payments
            </Item>

            <Item
              to={`/contest/${contestId}/leaderboard`}
              icon="📈"
              onNavigate={close}
              end
            >
              Leaderboard
            </Item>
          </>
        )}
      </div>
    </SidebarPanel>
  );
}
