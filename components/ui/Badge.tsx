import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "default" | "success" | "muted";
  className?: string;
}

export function Badge({ children, tone = "default", className }: BadgeProps) {
  const toneClass =
    tone === "success"
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : tone === "muted"
        ? "bg-white/5 text-[var(--muted)] border-[var(--border)]"
        : "bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/35";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
