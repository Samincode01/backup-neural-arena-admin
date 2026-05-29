import { Link } from "react-router";

export function Navbar({
  showSidebarToggle = false,
  sidebarOpen = false,
  onSidebarToggle,
}) {
  return (
    <nav id="navbar">
      {/* Left */}
      <div className="flex items-center gap-2 min-w-0">
        {showSidebarToggle && (
          <button
            type="button"
            className="nav-hamburger flex-shrink-0"
            onClick={
              onSidebarToggle
            }
            aria-label={
              sidebarOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={
              sidebarOpen
            }
          >
            {sidebarOpen
              ? "✕"
              : "☰"}
          </button>
        )}

        <Link
          to="/"
          className="nav-logo flex items-center gap-2 whitespace-nowrap text-base sm:text-lg md:text-2xl"
        >
          <div className="logo-pulse" />

          <span>
            Neural
            <em>Arena</em>
          </span>
        </Link>
      </div>

      {/* Center */}


      <div className="nav-actions">
        <span className="mr-2 text-[13px] text-[var(--text2)]">
          Admin
        </span>

        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {}}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}