import { BookOpen, House, Library, ListMusic, Settings2, Sparkles } from "lucide-react";
import { NavLink } from "react-router";

import { cn } from "@/lib/utils";

const navigation = [
  { label: "Welcome", to: "/welcome", icon: House },
  { label: "Library", to: "/library", icon: Library },
  { label: "Prepare", to: "/prepare", icon: Sparkles },
  { label: "Performance Plan", to: "/performance-plan", icon: ListMusic },
];

export function SideNavigation({ collapsed }: { collapsed: boolean }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Main navigation">
      {!collapsed && <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Workspace</p>}
      {navigation.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          aria-label={collapsed ? label : undefined}
          className={({ isActive }) => cn(
            "flex h-11 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
            isActive && "bg-accent text-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          <Icon className="size-[18px]" />
          {!collapsed && <span>{label}</span>}
        </NavLink>
      ))}
      <div className="my-3 h-px bg-border/70" />
      <NavLink
        to="/settings"
        aria-label={collapsed ? "Settings" : undefined}
        className={({ isActive }) => cn(
          "flex h-11 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
          isActive && "bg-accent text-foreground",
          collapsed && "justify-center px-0",
        )}
      >
        <Settings2 className="size-[18px]" />
        {!collapsed && <span>Settings</span>}
      </NavLink>
      {!collapsed && (
        <div className="mt-auto mb-3 flex items-center gap-2 px-3 text-xs text-muted-foreground">
          <BookOpen className="size-4" /> Sprint 1B experience
        </div>
      )}
    </nav>
  );
}
