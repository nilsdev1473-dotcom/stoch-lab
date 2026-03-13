import type { ReactNode } from "react";
import { Lightbulb, Calculator, Eye, AlertTriangle, BookmarkCheck, Target } from "lucide-react";

type SectionType = "intuition" | "formules" | "visualiser" | "importance" | "pieges" | "retenir";

const sectionConfig: Record<SectionType, { label: string; icon: typeof Lightbulb; color: string }> = {
  intuition: { label: "Intuition", icon: Lightbulb, color: "var(--accent-amber)" },
  formules: { label: "Formule(s)", icon: Calculator, color: "var(--accent-indigo)" },
  visualiser: { label: "Visualiser", icon: Eye, color: "var(--accent-blue)" },
  importance: { label: "Pourquoi c'est important", icon: Target, color: "var(--accent-emerald)" },
  pieges: { label: "Pièges", icon: AlertTriangle, color: "#DC2626" },
  retenir: { label: "À retenir", icon: BookmarkCheck, color: "var(--accent-indigo)" },
};

interface SectionProps {
  type: SectionType;
  children: ReactNode;
  draft?: boolean;
}

export function Section({ type, children, draft = false }: SectionProps) {
  const config = sectionConfig[type];
  const Icon = config.icon;

  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <Icon size={16} style={{ color: config.color }} strokeWidth={2} />
        <h2
          className="text-[11px] font-semibold uppercase tracking-[0.15em]"
          style={{ color: config.color }}
        >
          {config.label}
        </h2>
        {draft && (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--accent-amber)_15%,transparent)] text-[var(--accent-amber)]">
            À compléter
          </span>
        )}
      </div>
      {draft ? (
        <div className="border-l-2 border-[var(--accent-amber)] pl-4">
          {children}
        </div>
      ) : (
        <div className="text-[15px] leading-relaxed text-[var(--fg)] space-y-3">
          {children}
        </div>
      )}
    </section>
  );
}
