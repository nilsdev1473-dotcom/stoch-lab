import { LessonCard } from "@/components/card";
import Link from "next/link";
import { ArrowLeft, Brain } from "lucide-react";

const lessons = [
  {
    href: "/ml-causal/rct-cate",
    number: "A",
    title: "Expériences randomisées & CATE",
    description: "Potential outcomes, ATE, CATE. Pourquoi l'effet causal individuel est fondamentalement inobservable.",
  },
  {
    href: "/ml-causal/blp-gates-clan",
    number: "B",
    title: "BLP, GATES & CLAN",
    description: "Résumés interprétables de l'hétérogénéité : prédicteur linéaire, effets par groupes, caractéristiques.",
  },
  {
    href: "/ml-causal/sample-splitting-aggregation",
    number: "C",
    title: "Sample splitting & agrégation",
    description: "Pourquoi séparer estimation et inférence. Repeated splits, médiane et agrégation par quantiles.",
  },
  {
    href: "/ml-causal/immunization-case-study",
    number: "D",
    title: "Étude de cas : vaccination en Inde",
    description: "Application complète du framework sur des données réelles d'un programme de vaccination.",
  },
];

export default function MLCausalTrackPage() {
  return (
    <div className="px-5 pt-6 pb-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] mb-6 min-h-[44px] active:text-[var(--fg)]"
      >
        <ArrowLeft size={16} />
        Accueil
      </Link>

      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent-emerald)_12%,transparent)]">
            <Brain size={18} className="text-[var(--accent-emerald)]" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-emerald)]">
            Parcours 2
          </span>
        </div>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-[var(--fg)] mb-2">
          ML Causal & Hétérogénéité
        </h1>
        <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
          Du cadre des potential outcomes aux méthodes modernes de détection
          d&apos;hétérogénéité des effets de traitement.
        </p>
      </header>

      <div className="h-px bg-[var(--border)] mb-6" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-dim)] mb-4">
        4 leçons
      </p>

      <div className="space-y-3">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.href}
            {...lesson}
            accent="var(--accent-emerald)"
          />
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-strong)] p-4">
        <p className="text-[12px] text-[var(--fg-dim)] leading-relaxed">
          <span className="font-semibold">Prochainement :</span> Causal forests,
          double/debiased ML, policy learning, multi-armed bandits contextuels.
        </p>
      </div>
    </div>
  );
}
