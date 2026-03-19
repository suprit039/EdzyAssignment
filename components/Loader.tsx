import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoaderProps {
  className?: string;
  text?: string;
}

export function Loader({ className, text = "Loading…" }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground", className)}>
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm">{text}</p>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-4 animate-pulse">
      <div className="mb-3 h-14 w-14 rounded-xl bg-muted" />
      <div className="mb-2 h-4 w-16 rounded bg-muted" />
      <div className="h-4 w-28 rounded bg-muted" />
      <div className="mt-1 h-6 w-16 rounded bg-muted" />
      <div className="mt-2 h-3 w-20 rounded bg-muted" />
      <div className="mt-4 h-8 w-full rounded bg-muted" />
    </div>
  );
}

export function SkeletonListItem() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 animate-pulse">
      <div className="h-11 w-11 rounded-full bg-muted flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-36 rounded bg-muted" />
        <div className="h-3 w-52 rounded bg-muted" />
      </div>
      <div className="h-8 w-16 rounded bg-muted" />
    </div>
  );
}
