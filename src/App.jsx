import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { RootLayout } from "./layout/RootLayout";
import Login from "./pages/Login";
import DashboardPage from "./pages/DashboardPage";
import AdminContests from "./components/pages/AdminContests";
import ContestDashboard from "./components/pages/ContestDashboard";
import AdminUsers from "./components/pages/AdminUsers";
import AdminPayments from "./components/pages/AdminPayments";
import Leaderboard from "./components/pages/Leaderboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "contest", element: <AdminContests /> },
      { path: "contest/:contestId", element: <ContestDashboard /> },
      { path: "contest/:contestId/users", element: <AdminUsers /> },
      { path: "contest/:contestId/payments", element: <AdminPayments /> },
      { path: "contest/:contestId/leaderboard", element: <Leaderboard /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
