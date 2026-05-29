const SIDEBAR_ROUTES = new Set([
  "/dashboard",
  "/profile",
  "/problem",
  "/admin-dashboard",
  "/admin-contests",
]);

const CONTEST_ADMIN_PREFIX =
  /^\/admin-contests\/\d+(\/dashboard|\/users|\/payments|\/leaderboard)?$/;

export function getAdminContestId(path) {
  const match = path.match(
    /^\/admin-contests\/(\d+)/,
  );
  return match?.[1] ?? null;
}

export function isSidebarRoute(path) {
  if (SIDEBAR_ROUTES.has(path)) {
    return true;
  }

  return CONTEST_ADMIN_PREFIX.test(path);
}
