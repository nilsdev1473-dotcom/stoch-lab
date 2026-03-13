import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface LessonCardProps {
  href: string;
  number: string;
  title: string;
  description: string;
  accent?: string;
  icon?: ReactNode;
}

export function LessonCard({
  href,
  number,
  title,
  description,
  accent = "var(--accent-blue)",
  icon,
}: LessonCardProps) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5 transition-colors active:bg-[var(--bg-code)] min-h-[80px]"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
        style={{ backgroundColor: accent }}
      >
        {icon || number}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-[15px] font-semibold text-[var(--fg)] leading-snug mb-1">
          {title}
        </h3>
        <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
      <ArrowRight
        size={16}
        className="mt-3 shrink-0 text-[var(--fg-dim)] transition-transform group-active:translate-x-0.5"
      />
    </Link>
  );
}
