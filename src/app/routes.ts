import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import ExpertProfile from "./pages/ExpertProfile";
import Learnings from "./pages/Learnings";
import Profile from "./pages/Profile";
import ExpertDashboard from "./pages/ExpertDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "marketplace", Component: Marketplace },
      { path: "marketplace/:id", Component: ExpertProfile },
      { path: "learnings", Component: Learnings },
      { path: "profile", Component: Profile },
      { path: "expert", Component: ExpertDashboard },
    ],
  },
]);