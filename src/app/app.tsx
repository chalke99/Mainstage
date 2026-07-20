import { useEffect } from "react";
import { RouterProvider } from "react-router";

import { router } from "@/app/router";
import { useAppStore } from "@/stores/app-store";

export function App() {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return <RouterProvider router={router} />;
}
