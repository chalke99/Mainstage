import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function ContentCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-border/70 bg-card p-5 text-card-foreground md:p-6", className)} {...props} />;
}
