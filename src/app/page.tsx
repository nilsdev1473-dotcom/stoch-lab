import Link from "next/link";
import { TrendingUp, Brain, ArrowRight, Sparkles } from "lucide-react";

const tracks = [
  {
    href: "/finance",
    icon: TrendingUp,
    accent: "var(--accent-indigo)",
    label: "Parcours 1",
    title: "Calcul Stochastique & Finance",
    description:
      "Produits dérivés, modèle binomial, mouvement brownien, calcul d'Itô, Black-Scholes. Des fondements aux applications.",
    lessons: 4,
  },
  {
    href: "/ml-causal",
    icon: Brain,
    accent: "var(--accent-emerald)",
    label: "Parcours 2",
    title: "ML Causal & Hétérogénéité",
    description:
      "Expériences randomisées, effets de traitement hétérogènes, BLP/GATES/CLAN, sample splitting, étude de cas.",
    lessons: 4,
  },
];

export default function HomePage() {
  return (
    <div className="px-5 pt-12 pb-8">
      {/* Hero */}
      <header className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={14} className="text-[var(--accent-blue)]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-dim)]">
            Plateforme pédagogique
          </span>
        </div>
        <h1 className="text-[34px] font-bold leading-[1.1] tracking-tight text-[var(--fg)] mb-4">
          Stoch<span className="text-[var(--accent-blue)]">Lab</span>
        </h1>
        <p className="text-[16px] leading-relaxed text-[var(--fg-muted)] max-w-md">
          Deux parcours rigoureux pour comprendre le calcul stochastique en finance
          et l&apos;inférence causale en machine learning.
        </p>
      </header>

      {/* Divider */}
      <div className="h-px bg-[var(--border)] mb-8" />

      {/* Track cards */}
      <div className="space-y-4 mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-dim)] mb-2">
          Parcours disponibles
        </p>

        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <Link
              key={track.href}
              href={track.href}
              className="group block rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5 transition-colors active:bg-[var(--bg-code)]"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${track.accent} 12%, transparent)`,
                    color: track.accent,
                  }}
                >
                  <Icon size={22} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.15em]"
                    style={{ color: track.accent }}
                  >
                    {track.label}
                  </span>
                  <h2 className="text-[17px] font-semibold text-[var(--fg)] leading-snug mt-0.5 mb-1.5">
                    {track.title}
                  </h2>
                  <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed mb-3">
                    {track.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-[var(--fg-dim)]">
                      {track.lessons} leçons
                    </span>
                    <span
                      className="flex items-center gap-1 text-[12px] font-medium transition-transform group-active:translate-x-0.5"
                      style={{ color: track.accent }}
                    >
                      Commencer
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Approach section */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5">
        <h3 className="text-[13px] font-semibold text-[var(--fg)] mb-2">
          Approche pédagogique
        </h3>
        <ul className="space-y-2 text-[13px] text-[var(--fg-muted)] leading-relaxed">
          <li className="flex gap-2">
            <span className="text-[var(--accent-blue)] mt-0.5">①</span>
            <span>Intuition d&apos;abord, formalisme ensuite</span>
          </li>
          <li className="flex gap-2">
            <span className="text-[var(--accent-blue)] mt-0.5">②</span>
            <span>Chaque variable est expliquée dans son contexte</span>
          </li>
          <li className="flex gap-2">
            <span className="text-[var(--accent-blue)] mt-0.5">③</span>
            <span>Visualisations interactives pour ancrer la compréhension</span>
          </li>
          <li className="flex gap-2">
            <span className="text-[var(--accent-blue)] mt-0.5">④</span>
            <span>Pièges courants et erreurs fréquentes identifiés</span>
          </li>
        </ul>
      </div>

      {/* Quick links */}
      <div className="mt-8 flex gap-3">
        <Link
          href="/glossaire"
          className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-center text-[13px] font-medium text-[var(--fg-muted)] active:bg-[var(--bg-alt)]"
        >
          Glossaire
        </Link>
        <Link
          href="/sources"
          className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-center text-[13px] font-medium text-[var(--fg-muted)] active:bg-[var(--bg-alt)]"
        >
          Sources
        </Link>
      </div>
    </div>
  );
}
