const SIDEBAR_ROUTES = new Set(["/dashboard", "/contest"]);

const CONTEST_DETAIL =
  /^\/contest\/\d+(\/users|\/payments|\/leaderboard)?$/;

export function getContestId(path) {
  const match = path.match(/^\/contest\/(\d+)/);
  return match?.[1] ?? null;
}

export function isSidebarRoute(path) {
  if (SIDEBAR_ROUTES.has(path)) {
    return true;
  }

  return CONTEST_DETAIL.test(path);
}
