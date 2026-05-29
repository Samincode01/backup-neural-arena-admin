import { useState } from "react";
import { Outlet, useLocation } from "react-router";

import { Navbar } from "../ui/Navbar";
import { Sidebar } from "../ui/Sidebar";
import { isSidebarRoute } from "../ui/sidebarRoutes";
import { Toasts } from "../ui/Toasts";

export function RootLayout() {
  const path = useLocation().pathname;
  const withSidebar = isSidebarRoute(path);
  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);
  const [lastPath, setLastPath] = useState(path);

  if (path !== lastPath) {
    setLastPath(path);
    setMobileSidebarOpen(false);
  }

  return (
    <>
      {withSidebar && (
        <Navbar
          showSidebarToggle
          sidebarOpen={mobileSidebarOpen}
          onSidebarToggle={() =>
            setMobileSidebarOpen(
              (open) => !open,
            )
          }
        />
      )}

      {withSidebar && (
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() =>
            setMobileSidebarOpen(false)
          }
        />
      )}

      <div
        id="main-content"
        className={
          withSidebar ? "with-sidebar" : "auth-layout"
        }
      >
        <Outlet />
      </div>

      <Toasts />
    </>
  );
}
