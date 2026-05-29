import { Link, useLocation } from "react-router";
import {
  getAdminContestId,
  isSidebarRoute,
} from "./sidebarRoutes";

function Item({
  to,
  icon,
  children,
  onNavigate,
  end = false,
}) {
  const path = useLocation().pathname;
  const active = end
    ? path === to
    : path === to || path.startsWith(`${to}/`);

  return (
    <Link
      to={to}
      className={`sidebar-item ${
        active ? "active" : ""
      }`}
      onClick={onNavigate}
    >
      <span className="sidebar-icon">
        {icon}
      </span>

      {children}
    </Link>
  );
}

function SidebarPanel({
  mobileOpen,
  onMobileClose,
  children,
}) {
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
        className={`show${
          mobileOpen
            ? " mobile-open"
            : ""
        }`}
      >
        {children}
      </div>
    </>
  );
}

export function Sidebar({
  mobileOpen = false,
  onMobileClose,
}) {
  const path = useLocation().pathname;

  if (!isSidebarRoute(path)) {
    return null;
  }

  const contestId = getAdminContestId(path);
  const inContest = Boolean(contestId);
  const close = onMobileClose;
  const dashboardTo = inContest
    ? `/admin-contests/${contestId}`
    : "/admin-dashboard";

  return (
    <SidebarPanel
      mobileOpen={mobileOpen}
      onMobileClose={onMobileClose}
    >
      <div className="sidebar-section">
        <div className="sidebar-label">
          Admin
        </div>

        <Item
          to={dashboardTo}
          icon="📊"
          onNavigate={close}
          end
        >
          Dashboard
        </Item>

        <Item
          to="/admin-contests"
          icon="🏆"
          onNavigate={close}
          end
        >
          Contests
        </Item>

        {inContest && (
          <>
            <Item
              to={`/admin-contests/${contestId}/users`}
              icon="👥"
              onNavigate={close}
              end
            >
              Users
            </Item>

            <Item
              to={`/admin-contests/${contestId}/payments`}
              icon="💳"
              onNavigate={close}
              end
            >
              Payments
            </Item>

            <Item
              to={`/admin-contests/${contestId}/leaderboard`}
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
