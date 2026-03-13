import Link from "next/link";
import { ArrowLeft, BookOpen, AlertTriangle, GitBranch } from "lucide-react";

export default function SourcesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Retour
        </Link>

        <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--fg)] tracking-tight mb-2">
          Sources &amp; Méthode
        </h1>
        <p className="text-[14px] text-[var(--fg-muted)] mb-10">
          Transparence sur les fondements pédagogiques et académiques de ce site.
        </p>

        {/* Approche pédagogique */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={16} className="text-[var(--accent)]" />
            <h2 className="text-[17px] font-semibold text-[var(--fg)]">
              Approche pédagogique
            </h2>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5">
            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed mb-3">
              Ce site adopte une philosophie en trois temps :
              <strong className="text-[var(--fg)]"> l&apos;intuition d&apos;abord, la rigueur ensuite, la visualisation pour comprendre.</strong>
            </p>
            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed mb-3">
              Chaque concept est introduit par son idée fondamentale avant d&apos;être
              formalisé mathématiquement. Les simulations interactives permettent de
              développer une intuition géométrique et probabiliste que les formules
              seules ne peuvent transmettre.
            </p>
            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
              Les deux parcours — calcul stochastique appliqué à la finance, et
              inférence causale par machine learning — partagent cette même exigence :
              rendre accessibles des méthodes avancées sans sacrifier leur substance.
            </p>
          </div>
        </section>

        {/* Sources principales */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={16} className="text-[var(--accent)]" />
            <h2 className="text-[17px] font-semibold text-[var(--fg)]">
              Sources principales
            </h2>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5 space-y-4">
            <div className="py-3 border-b border-[var(--border)]">
              <p className="text-[15px] font-semibold text-[var(--fg)]">
                Cours de calcul stochastique et produits dérivés
              </p>
              <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed mt-1">
                Support de cours universitaire couvrant le mouvement brownien, les
                équations différentielles stochastiques, le lemme d&apos;Itô, et la
                valorisation d&apos;options par absence d&apos;arbitrage. Base théorique
                du Parcours 1.
              </p>
            </div>

            <div className="py-3 border-b border-[var(--border)]">
              <p className="text-[15px] font-semibold text-[var(--fg)]">
                Chernozhukov, V., Demirer, M., Duflo, E., &amp; Fernández-Val, I.
              </p>
              <p className="text-[13px] text-[var(--fg-dim)] mt-0.5">
                &ldquo;Generic Machine Learning Inference on Heterogeneous Treatment
                Effects in Randomized Experiments&rdquo;
              </p>
              <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed mt-1">
                Article fondateur du cadre GenML, proposant une méthodologie
                rigoureuse pour détecter et caractériser l&apos;hétérogénéité des
                effets de traitement à l&apos;aide d&apos;algorithmes de machine
                learning. Base méthodologique du Parcours 2.
              </p>
            </div>

            <div className="py-3">
              <p className="text-[15px] font-semibold text-[var(--fg)]">
                Banerjee, A. et al.
              </p>
              <p className="text-[13px] text-[var(--fg-dim)] mt-0.5">
                Données expérimentales sur l&apos;immunisation
              </p>
              <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed mt-1">
                Données issues d&apos;une expérience randomisée sur les programmes
                d&apos;immunisation, utilisées comme cas d&apos;application concret
                pour illustrer les méthodes GenML du Parcours 2.
              </p>
            </div>
          </div>
        </section>

        {/* Avertissement */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} className="text-[var(--accent)]" />
            <h2 className="text-[17px] font-semibold text-[var(--fg)]">
              Avertissement
            </h2>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5">
            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
              Ce site constitue une <strong className="text-[var(--fg)]">simplification pédagogique</strong> destinée
              à faciliter la compréhension de concepts avancés. Il ne remplace en
              aucun cas la lecture des sources originales, ni les cours magistraux
              et travaux dirigés associés. Les démonstrations sont parfois abrégées
              ou reformulées au profit de l&apos;intuition. Pour un traitement
              complet et rigoureux, se référer directement aux articles et manuels
              cités ci-dessus.
            </p>
          </div>
        </section>

        {/* Contribuer */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <GitBranch size={16} className="text-[var(--accent)]" />
            <h2 className="text-[17px] font-semibold text-[var(--fg)]">
              Contribuer
            </h2>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-5">
            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
              Ce site est un <strong className="text-[var(--fg)]">document vivant</strong>.
              Les contenus sont régulièrement mis à jour et enrichis pour corriger
              d&apos;éventuelles erreurs, ajouter de nouvelles visualisations, ou
              approfondir certains sujets. Si vous repérez une inexactitude ou
              souhaitez suggérer une amélioration, n&apos;hésitez pas à contribuer
              via le dépôt source du projet.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
