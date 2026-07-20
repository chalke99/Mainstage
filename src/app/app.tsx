import { useEffect } from "react";
import { RouterProvider } from "react-router";

import { router } from "@/app/router";
import { OpeningScene } from "@/components/onboarding/opening-scene";
import { OPENING_SCENE_VERSION, useAppStore } from "@/stores/app-store";

export function App() {
  const theme = useAppStore((state) => state.theme);
  const completedOpeningVersion = useAppStore((state) => state.completedOpeningVersion);
  const completeOpening = useAppStore((state) => state.completeOpening);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  if (completedOpeningVersion !== OPENING_SCENE_VERSION) return <OpeningScene onBegin={completeOpening} />;

  return <RouterProvider router={router} />;
}
