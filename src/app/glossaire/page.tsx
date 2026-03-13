"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

interface Term {
  fr: string;
  en: string;
  definition: string;
}

const terms: Term[] = [
  { fr: "Arbitrage", en: "Arbitrage", definition: "Stratégie permettant de réaliser un profit sans risque et sans mise de fonds initiale. L'absence d'arbitrage est un pilier de la valorisation des produits dérivés." },
  { fr: "ATE", en: "Average Treatment Effect", definition: "Effet moyen du traitement sur l'ensemble de la population. Mesure la différence moyenne des résultats potentiels entre le groupe traité et le groupe contrôle." },
  { fr: "Black-Scholes", en: "Black-Scholes", definition: "Modèle fondamental de valorisation d'options européennes, reposant sur l'hypothèse d'un mouvement brownien géométrique pour le sous-jacent et l'absence d'arbitrage." },
  { fr: "BLP", en: "Best Linear Predictor", definition: "Meilleur prédicteur linéaire de l'effet de traitement conditionnel. Utilisé dans le cadre GenML pour résumer l'hétérogénéité des effets." },
  { fr: "Brownien (mouvement)", en: "Brownian Motion", definition: "Processus stochastique à trajectoires continues, à accroissements indépendants et stationnaires gaussiens. Brique de base du calcul stochastique." },
  { fr: "Call", en: "Call Option", definition: "Option donnant le droit (mais pas l'obligation) d'acheter un actif sous-jacent à un prix fixé (strike) à une date future." },
  { fr: "CATE", en: "Conditional Average Treatment Effect", definition: "Effet moyen du traitement conditionnel aux caractéristiques observables d'un individu. Capture l'hétérogénéité des effets de traitement." },
  { fr: "CLAN", en: "Classification Analysis", definition: "Méthode d'analyse des caractéristiques des groupes les plus et les moins affectés par un traitement, basée sur les scores CATE estimés." },
  { fr: "Contrefactuel", en: "Counterfactual", definition: "Résultat hypothétique qu'un individu aurait obtenu s'il avait reçu un traitement différent de celui effectivement reçu. Concept central de l'inférence causale." },
  { fr: "Dérivé (produit)", en: "Derivative", definition: "Instrument financier dont la valeur dépend de celle d'un actif sous-jacent. Les options, futures et swaps en sont des exemples courants." },
  { fr: "EDS", en: "Stochastic Differential Equation", definition: "Équation différentielle stochastique. Généralisation des EDO intégrant un terme de bruit aléatoire, typiquement un mouvement brownien." },
  { fr: "Effet de traitement", en: "Treatment Effect", definition: "Différence entre le résultat observé sous traitement et le résultat contrefactuel sans traitement pour un individu ou un groupe donné." },
  { fr: "Filtration", en: "Filtration", definition: "Famille croissante de tribus (σ-algèbres) modélisant l'information disponible au fil du temps. Formalise la notion d'information progressive." },
  { fr: "Forward", en: "Forward Contract", definition: "Contrat à terme de gré à gré engageant deux parties à échanger un actif à une date future pour un prix convenu aujourd'hui." },
  { fr: "GATES", en: "Group Average Treatment Effects", definition: "Effets moyens de traitement par groupe. Les individus sont répartis en groupes selon leur CATE estimé pour évaluer l'hétérogénéité." },
  { fr: "Hétérogénéité", en: "Heterogeneity", definition: "Variation des effets de traitement entre individus ou sous-groupes. L'objectif central du cadre GenML est de détecter et caractériser cette hétérogénéité." },
  { fr: "Inférence causale", en: "Causal Inference", definition: "Ensemble de méthodes statistiques visant à estimer l'effet causal d'une intervention, au-delà de simples corrélations observées." },
  { fr: "Intégrale d'Itô", en: "Itô Integral", definition: "Extension de l'intégrale classique aux processus stochastiques. Définie comme limite de sommes de Riemann adaptées, elle est non-anticipative." },
  { fr: "Lemme d'Itô", en: "Itô's Lemma", definition: "Règle de différentiation pour les fonctions de processus stochastiques. Analogue stochastique de la règle de la chaîne, avec un terme correctif en ½σ²." },
  { fr: "Martingale", en: "Martingale", definition: "Processus stochastique dont l'espérance conditionnelle future, sachant le passé, est égale à la valeur présente. Modélise un jeu équitable." },
  { fr: "No-arbitrage", en: "No-Arbitrage", definition: "Hypothèse fondamentale stipulant qu'il n'existe aucune stratégie permettant un profit sans risque. Base de toute la théorie de la valorisation." },
  { fr: "Option", en: "Option", definition: "Contrat financier donnant le droit, mais non l'obligation, d'acheter (call) ou de vendre (put) un actif à un prix et une date déterminés." },
  { fr: "Payoff", en: "Payoff", definition: "Flux financier reçu par le détenteur d'un produit dérivé à son échéance. Pour un call : max(S−K, 0), pour un put : max(K−S, 0)." },
  { fr: "Portefeuille de réplication", en: "Replicating Portfolio", definition: "Combinaison d'actifs reproduisant exactement les flux d'un produit dérivé. Son existence permet la valorisation par absence d'arbitrage." },
  { fr: "Potential outcomes", en: "Potential Outcomes", definition: "Cadre de Rubin définissant pour chaque individu deux résultats potentiels — avec et sans traitement — dont un seul est observé." },
  { fr: "Probabilité risque-neutre", en: "Risk-Neutral Probability", definition: "Mesure de probabilité sous laquelle tous les actifs ont le taux sans risque comme rendement espéré. Permet de valoriser par espérance actualisée." },
  { fr: "Put", en: "Put Option", definition: "Option donnant le droit (mais pas l'obligation) de vendre un actif sous-jacent à un prix fixé (strike) à une date future." },
  { fr: "Put-Call Parity", en: "Put-Call Parity", definition: "Relation fondamentale liant les prix d'un call et d'un put européens de même strike et maturité : C − P = S − K·e^(−rT)." },
  { fr: "Randomisation", en: "Randomization", definition: "Assignation aléatoire des individus aux groupes de traitement et de contrôle. Garantit l'identification causale en éliminant les biais de sélection." },
  { fr: "Sample splitting", en: "Sample Splitting", definition: "Division de l'échantillon en sous-ensembles indépendants pour l'estimation et l'inférence. Évite le surapprentissage et permet des tests valides." },
  { fr: "Sélection (biais de)", en: "Selection Bias", definition: "Distorsion de l'estimation causale due à une assignation non-aléatoire au traitement. Les individus traités diffèrent systématiquement des non-traités." },
  { fr: "Strike", en: "Strike Price", definition: "Prix d'exercice d'une option. Prix auquel le détenteur peut acheter (call) ou vendre (put) l'actif sous-jacent." },
  { fr: "Temps d'arrêt", en: "Stopping Time", definition: "Variable aléatoire représentant un instant de décision basé uniquement sur l'information passée. La décision d'arrêt ne peut dépendre du futur." },
  { fr: "Volatilité", en: "Volatility", definition: "Mesure de la dispersion des rendements d'un actif. Paramètre σ du modèle de Black-Scholes, quantifiant l'incertitude du prix futur." },
];

const sortedTerms = terms.sort((a, b) => a.fr.localeCompare(b.fr, "fr"));

function getLetterGroups(filteredTerms: Term[]): Map<string, Term[]> {
  const groups = new Map<string, Term[]>();
  for (const term of filteredTerms) {
    const letter = term.fr.charAt(0).toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter)!.push(term);
  }
  return groups;
}

export default function GlossairePage() {
  const [search, setSearch] = useState("");

  const filtered = sortedTerms.filter((t) => {
    const q = search.toLowerCase();
    return (
      t.fr.toLowerCase().includes(q) ||
      t.en.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q)
    );
  });

  const groups = getLetterGroups(filtered);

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
          Glossaire
        </h1>
        <p className="text-[14px] text-[var(--fg-muted)] mb-8">
          Termes clés du calcul stochastique et de l&apos;inférence causale par machine learning.
        </p>

        <div className="relative mb-8">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--fg-dim)]"
          />
          <input
            type="text"
            placeholder="Rechercher un terme..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)] px-4 py-3 pl-10 text-[15px] w-full min-h-[48px] text-[var(--fg)] placeholder:text-[var(--fg-dim)] outline-none focus:ring-2 focus:ring-[var(--accent)]/30 transition-shadow"
          />
        </div>

        {filtered.length === 0 && (
          <p className="text-[14px] text-[var(--fg-dim)] text-center py-12">
            Aucun terme trouvé pour &ldquo;{search}&rdquo;
          </p>
        )}

        {Array.from(groups.entries()).map(([letter, letterTerms]) => (
          <div key={letter} className="mb-6">
            <div className="text-[13px] font-semibold text-[var(--accent)] uppercase tracking-wider mb-2">
              {letter}
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] px-5">
              {letterTerms.map((term, i) => (
                <div
                  key={term.fr}
                  className={`py-3 ${i < letterTerms.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-[15px] font-semibold text-[var(--fg)]">
                      {term.fr}
                    </span>
                    <span className="text-[12px] text-[var(--fg-dim)]">
                      ({term.en})
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed mt-1">
                    {term.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
