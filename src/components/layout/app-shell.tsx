import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Outlet } from "react-router";

import { MainstageMark } from "@/components/layout/mainstage-mark";
import { SideNavigation } from "@/components/layout/side-navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";

export function AppShell() {
  const collapsed = useAppStore((state) => state.navigationCollapsed);
  const toggleNavigation = useAppStore((state) => state.toggleNavigation);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-20 hidden border-r border-border/70 bg-sidebar transition-[width] duration-200 md:flex md:flex-col",
          collapsed ? "w-20" : "w-64",
        )}
      >
        <div className={cn("flex h-20 items-center", collapsed ? "justify-center" : "px-6")}>
          <MainstageMark compact={collapsed} />
        </div>
        <SideNavigation collapsed={collapsed} />
        <div className={cn("mt-auto border-t border-border/70 p-4", collapsed && "flex justify-center")}>
          <div className={cn("space-y-1", collapsed && "hidden")}>
            <p className="text-xs font-medium text-foreground">Preparation environment</p>
            <p className="text-xs leading-relaxed text-muted-foreground">Your music. Your judgement. Better prepared.</p>
          </div>
        </div>
      </aside>

      <div className={cn("transition-[padding] duration-200", collapsed ? "md:pl-20" : "md:pl-64")}>
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-border/70 bg-background/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <div className="md:hidden"><MainstageMark compact /></div>
            <Button variant="ghost" size="icon" onClick={toggleNavigation} className="hidden md:inline-flex" aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}>
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <span className="hidden text-xs text-muted-foreground sm:inline">Preparation workspace</span>
          </div>
          <ThemeToggle />
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-5 py-8 md:px-10 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
