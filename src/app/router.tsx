import { Navigate, createBrowserRouter } from "react-router";

import { AppShell } from "@/components/layout/app-shell";
import { ExportPage } from "@/features/export/pages/export-page";
import { LibraryPage } from "@/features/library/pages/library-page";
import { PerformancePlanPage } from "@/features/performance-plan/pages/performance-plan-page";
import { PreparePage } from "@/features/prepare/pages/prepare-page";
import { SettingsPage } from "@/features/settings/pages/settings-page";
import { WelcomePage } from "@/features/welcome/pages/welcome-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/welcome" replace /> },
      { path: "welcome", element: <WelcomePage /> },
      { path: "library", element: <LibraryPage /> },
      { path: "prepare", element: <PreparePage /> },
      { path: "performance-plan", element: <PerformancePlanPage /> },
      { path: "export", element: <ExportPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);
