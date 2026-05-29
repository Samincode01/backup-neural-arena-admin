import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import NotFound from "./layout/NotFound";
import { RootLayout } from "./layout/RootLayout";
import Login from "./pages/Login";
import AdminDashboard from "./components/pages/AdminDashboard";
import AdminContests from "./components/pages/AdminContests";
import ContestDashboard from "./components/pages/ContestDashboard";
import AdminUsers from "./components/pages/AdminUsers";
import AdminPayments from "./components/pages/AdminPayments";
import Leaderboard from "./components/pages/Leaderboard";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import ProblemPage from "./pages/ProblemPage";
import JudgeHome from "./pages/JudgeHome";
import JudgeProblems from "./pages/JudgeProblems";
import JudgeSubmissions from "./pages/JudgeSubmissions";
import JudgeRanklist from "./pages/JudgeRanklist";
import PlaceholderPage from "./pages/PlaceholderPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "login",
        element: <Login />,
      },

      { path: "dashboard", element: <DashboardPage /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "problem", element: <ProblemPage /> },

      { path: "admin-dashboard", element: <AdminDashboard /> },
      { path: "admin-contests", element: <AdminContests /> },
      {
        path: "admin-contests/:contestId",
        element: <ContestDashboard />,
      },
      {
        path: "admin-contests/:contestId/dashboard",
        element: <ContestDashboard />,
      },
      {
        path: "admin-contests/:contestId/users",
        element: <AdminUsers />,
      },
      {
        path: "admin-contests/:contestId/payments",
        element: <AdminPayments />,
      },
      {
        path: "admin-contests/:contestId/leaderboard",
        element: <Leaderboard />,
      },

      { path: "judge", element: <JudgeHome /> },
      { path: "judge/problems", element: <JudgeProblems /> },
      { path: "judge/submissions", element: <JudgeSubmissions /> },
      { path: "judge/ranklist", element: <JudgeRanklist /> },

      { path: "register", element: <PlaceholderPage title="Register" /> },
      { path: "how", element: <PlaceholderPage title="How it works" /> },
      { path: "faq", element: <PlaceholderPage title="FAQ" /> },
      { path: "contest", element: <PlaceholderPage title="Contest" /> },
      { path: "contests", element: <PlaceholderPage title="Contests" /> },
      { path: "leaderboard", element: <PlaceholderPage title="Leaderboard" /> },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
