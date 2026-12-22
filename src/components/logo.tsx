import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({
  inverse = false,
  compact = false,
}: {
  inverse?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3"
      aria-label="Selah — página inicial"
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl border transition-transform group-hover:-rotate-2",
          inverse
            ? "border-primary-foreground/20 bg-primary-foreground/10 text-gold-light"
            : "border-primary/10 bg-primary text-gold-light",
        )}
      >
        <BookOpen className="size-5" strokeWidth={1.6} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="min-w-0">
          <span
            className={cn(
              "block font-serif text-[1.75rem] leading-none tracking-tight",
              inverse ? "text-primary-foreground" : "text-foreground",
            )}
          >
            selah<span className="text-gold">.</span>
          </span>
          <span
            className={cn(
              "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.24em]",
              inverse ? "text-primary-foreground/80" : "text-muted-foreground",
            )}
          >
            Bíblia & estudo
          </span>
        </span>
      )}
    </Link>
  );
}
