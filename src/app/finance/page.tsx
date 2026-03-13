import { LessonCard } from "@/components/card";
import Link from "next/link";
import { ArrowLeft, TrendingUp } from "lucide-react";

const lessons = [
  {
    href: "/finance/derives-no-arbitrage",
    number: "A",
    title: "Produits dérivés & no-arbitrage",
    description: "Options, forwards, put-call parity, bornes de prix. Les fondements du pricing rationnel.",
  },
  {
    href: "/finance/binomial-black-scholes",
    number: "B",
    title: "Modèle binomial → Black-Scholes",
    description: "Pricing par arbre binomial, probabilités risque-neutre, convergence vers Black-Scholes.",
  },
  {
    href: "/finance/brownian-martingales",
    number: "C",
    title: "Brownien, filtrations & martingales",
    description: "Mouvement brownien, information progressive, temps d'arrêt, propriété de martingale.",
  },
  {
    href: "/finance/ito-sde",
    number: "D",
    title: "Intégrale d'Itô & EDS",
    description: "Construction de l'intégrale stochastique, lemme d'Itô, lien avec Black-Scholes.",
  },
];

export default function FinanceTrackPage() {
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
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent-indigo)_12%,transparent)]">
            <TrendingUp size={18} className="text-[var(--accent-indigo)]" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-indigo)]">
            Parcours 1
          </span>
        </div>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-[var(--fg)] mb-2">
          Calcul Stochastique & Finance
        </h1>
        <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
          Des produits dérivés élémentaires au calcul d&apos;Itô. Chaque leçon construit
          sur la précédente pour mener à Black-Scholes et au-delà.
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
            accent="var(--accent-indigo)"
          />
        ))}
      </div>

      {/* Future lessons teaser */}
      <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-strong)] p-4">
        <p className="text-[12px] text-[var(--fg-dim)] leading-relaxed">
          <span className="font-semibold">Prochainement :</span> Changement de mesure, volatilité locale,
          options américaines, modèles de taux, gestion du risque.
        </p>
      </div>
    </div>
  );
}
