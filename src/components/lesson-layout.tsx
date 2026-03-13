import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface LessonLayoutProps {
  track: "finance" | "ml-causal";
  trackLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  sourceRef: string;
  children: ReactNode;
}

export function LessonLayout({
  track,
  trackLabel,
  title,
  subtitle,
  summary,
  sourceRef,
  children,
}: LessonLayoutProps) {
  const accentColor =
    track === "finance" ? "var(--accent-indigo)" : "var(--accent-emerald)";

  return (
    <article className="px-5 pt-6 pb-8">
      {/* Back nav */}
      <Link
        href={`/${track}`}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] mb-6 min-h-[44px] active:text-[var(--fg)]"
      >
        <ArrowLeft size={16} />
        {trackLabel}
      </Link>

      {/* Header */}
      <header className="mb-8">
        <div
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.15em] mb-3 px-2.5 py-1 rounded-md"
          style={{
            color: accentColor,
            backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
          }}
        >
          {trackLabel}
        </div>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-[var(--fg)] mb-2">
          {title}
        </h1>
        <p className="text-base font-medium text-[var(--fg-muted)] mb-4">
          {subtitle}
        </p>
        <p className="text-[15px] leading-relaxed text-[var(--fg-muted)]">
          {summary}
        </p>
      </header>

      {/* Lesson sections */}
      <div className="space-y-10">{children}</div>

      {/* Source reference */}
      <footer className="mt-12 pt-6 border-t border-[var(--border)]">
        <p className="text-xs text-[var(--fg-dim)] uppercase tracking-wider mb-1">
          Source / Chapitre
        </p>
        <p className="text-sm text-[var(--fg-muted)]">{sourceRef}</p>
      </footer>
    </article>
  );
}
