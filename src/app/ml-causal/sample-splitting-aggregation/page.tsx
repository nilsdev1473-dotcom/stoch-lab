"use client";

import { useState, useCallback, useRef } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

const NativeMath = globalThis.Math;

/* ─── Sample Splitting Visualization ─── */

const TOTAL_DOTS = 40;
const DOT_COLORS = [
  "var(--accent-emerald)",
  "var(--accent-blue)",
  "var(--accent-indigo)",
  "var(--accent-amber)",
  "#DC2626",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
];

function seededShuffle(n: number, seed: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function SampleSplittingViz() {
  const [splitSeed, setSplitSeed] = useState(42);
  const [splits, setSplits] = useState<number[][]>([]);
  const [pValues, setPValues] = useState<number[]>([]);
  const splitCountRef = useRef(0);

  // Generate a deterministic shuffle for the current seed
  const order = seededShuffle(TOTAL_DOTS, splitSeed);
  const auxIndices = new Set(order.slice(0, TOTAL_DOTS / 2));

  // Deterministic pseudo-p-value from seed (for illustration only)
  const pFromSeed = (s: number) => {
    const raw = ((s * 2654435761) >>> 0) / 0xffffffff;
    return 0.001 + raw * 0.15; // range 0.001 – 0.151
  };

  const handleNewSplit = useCallback(() => {
    const newSeed = splitSeed + 7 + splitCountRef.current * 13;
    setSplitSeed(newSeed);
    splitCountRef.current += 1;

    const newP = pFromSeed(newSeed);
    setSplits((prev) => [...prev, seededShuffle(TOTAL_DOTS, newSeed)]);
    setPValues((prev) => {
      const updated = [...prev, newP];
      return updated;
    });
  }, [splitSeed]);

  // Compute running median
  const sortedP = [...pValues].sort((a, b) => a - b);
  const medianP =
    sortedP.length === 0
      ? null
      : sortedP.length % 2 === 1
        ? sortedP[NativeMath.floor(sortedP.length / 2)]
        : (sortedP[sortedP.length / 2 - 1] + sortedP[sortedP.length / 2]) / 2;

  const dotR = 6;
  const dotSpacing = 18;
  const rowY1 = 50;
  const rowY2 = 130;
  const svgW = 400;
  const svgH = 200;
  const dotsPerRow = TOTAL_DOTS / 2;
  const startX = (svgW - dotsPerRow * dotSpacing) / 2 + dotSpacing / 2;

  return (
    <div className="space-y-4">
      <svg
        width="100%"
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)]"
      >
        {/* Labels */}
        <text x={svgW / 2} y={20} textAnchor="middle" fill="var(--accent-emerald)" fontSize="11" fontWeight="600">
          Auxiliaire (entraînement ML)
        </text>
        <text x={svgW / 2} y={108} textAnchor="middle" fill="var(--accent-blue)" fontSize="11" fontWeight="600">
          Principal (inférence)
        </text>

        {/* Divider */}
        <line
          x1={20}
          y1={80}
          x2={svgW - 20}
          y2={80}
          stroke="var(--border)"
          strokeDasharray="4 4"
        />

        {/* Auxiliary dots (top) */}
        {Array.from({ length: TOTAL_DOTS }, (_, i) => i)
          .filter((i) => auxIndices.has(i))
          .map((origIdx, pos) => {
            const colorIdx = origIdx % DOT_COLORS.length;
            return (
              <circle
                key={`aux-${origIdx}`}
                cx={startX + pos * dotSpacing}
                cy={rowY1}
                r={dotR}
                fill={DOT_COLORS[colorIdx]}
                opacity="0.8"
                style={{ transition: "all 0.5s ease-out" }}
              />
            );
          })}

        {/* Main dots (bottom) */}
        {Array.from({ length: TOTAL_DOTS }, (_, i) => i)
          .filter((i) => !auxIndices.has(i))
          .map((origIdx, pos) => {
            const colorIdx = origIdx % DOT_COLORS.length;
            return (
              <circle
                key={`main-${origIdx}`}
                cx={startX + pos * dotSpacing}
                cy={rowY2}
                r={dotR}
                fill={DOT_COLORS[colorIdx]}
                opacity="0.8"
                style={{ transition: "all 0.5s ease-out" }}
              />
            );
          })}

        {/* Split count */}
        <text x={svgW - 10} y={svgH - 8} textAnchor="end" fill="var(--fg-dim)" fontSize="10">
          Split #{splits.length + 1}
        </text>
      </svg>

      {/* p-value tracker */}
      {pValues.length > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)] p-4 space-y-2">
          <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">
            p-values par split (simulées)
          </p>
          <div className="flex flex-wrap gap-2">
            {pValues.map((p, i) => (
              <span
                key={i}
                className="text-xs font-mono px-2 py-1 rounded-md bg-[var(--bg-code)] text-[var(--fg-muted)]"
              >
                {p.toFixed(3)}
              </span>
            ))}
          </div>
          {medianP !== null && (
            <p className="text-sm">
              <span className="text-[var(--fg-muted)]">Médiane :</span>{" "}
              <span className="font-mono font-semibold text-[var(--accent-emerald)]">
                {(medianP * 2).toFixed(3)}
              </span>
              <span className="text-xs text-[var(--fg-dim)] ml-1">
                (× 2 pour correction)
              </span>
            </p>
          )}
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleNewSplit}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--accent-emerald)] text-white min-h-[44px] active:opacity-80 transition-opacity"
        >
          Nouveau split
        </button>
        {pValues.length > 0 && (
          <button
            onClick={() => {
              setSplits([]);
              setPValues([]);
              setSplitSeed(42);
              splitCountRef.current = 0;
            }}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border)] text-[var(--fg-muted)] min-h-[44px] active:opacity-80 transition-opacity"
          >
            Réinitialiser
          </button>
        )}
      </div>

      <p className="text-xs text-[var(--fg-dim)]">
        Chaque couleur identifie un individu. Observez comment les individus
        changent de groupe à chaque split, et comment la médiane des p-values
        se stabilise avec le nombre de splits.
      </p>
    </div>
  );
}

/* ─── Page ─── */

export default function SampleSplittingPage() {
  return (
    <LessonLayout
      track="ml-causal"
      trackLabel="ML Causal & Hétérogénéité"
      title="Sample splitting & agrégation"
      subtitle="Séparer estimation et inférence, puis agréger pour la stabilité"
      summary="Utiliser les mêmes données pour entraîner un modèle ML et tester ses prédictions invalide l'inférence statistique. Le sample splitting résout ce problème — mais un seul split est bruité. Les repeated splits avec agrégation par médiane stabilisent les résultats."
      sourceRef="Chernozhukov et al. — Generic Machine Learning Inference on Heterogeneous Treatment Effects"
    >
      {/* ── Intuition ── */}
      <Section type="intuition">
        <p>
          Imaginez un étudiant qui compose son examen, puis le corrige lui-même.
          Il obtiendra une bonne note — mais elle ne reflète pas ses vraies
          connaissances. C&apos;est exactement ce qui se passe quand on utilise
          les mêmes données pour entraîner un ML et tester ses prédictions.
        </p>
        <p>
          La solution : <strong>séparer les données</strong>. Une moitié{" "}
          (échantillon auxiliaire) entraîne le ML. L&apos;autre moitié
          (échantillon principal) teste les résultats avec une inférence
          classique.
        </p>
        <p>
          Mais un seul split est aléatoire — les résultats dépendent du tirage.
          Solution : répéter <MathBlock tex="K" /> fois et agréger (médiane des
          p-values, quantiles pour les intervalles de confiance).
        </p>
      </Section>

      {/* ── Formules ── */}
      <Section type="formules">
        <p className="font-medium text-sm mb-1">Procédure en 3 étapes :</p>
        <ol className="list-decimal pl-5 space-y-3 text-sm mb-4">
          <li>
            <strong>Split :</strong> diviser{" "}
            <MathBlock tex="\{1, \ldots, n\}" /> en échantillon auxiliaire{" "}
            <MathBlock tex="I^a" /> et principal <MathBlock tex="I^m" />, avec{" "}
            <MathBlock tex="|I^a| \approx |I^m| \approx n/2" />.
          </li>
          <li>
            <strong>Entraîner :</strong> sur <MathBlock tex="I^a" />, entraîner le ML
            pour obtenir <MathBlock tex="\hat{s}(Z_i)" />.
          </li>
          <li>
            <strong>Tester :</strong> sur <MathBlock tex="I^m" />, estimer BLP /
            GATES / CLAN avec inférence standard.
          </li>
        </ol>

        <p className="font-medium text-sm mb-1">Agrégation par médiane des p-values :</p>
        <MathBlock
          tex="\tilde{p} = 2 \cdot \text{median}\big(p_1, p_2, \ldots, p_K\big)"
          display
        />
        <p className="text-sm text-[var(--fg-muted)] mb-4">
          Le facteur 2 corrige le fait que la médiane de p-values uniformes sous{" "}
          <MathBlock tex="H_0" /> est 0.5, pas 1. Ce test reste valide au niveau{" "}
          <MathBlock tex="\alpha" />.
        </p>

        <p className="font-medium text-sm mb-1">
          Agrégation par quantiles pour les intervalles de confiance :
        </p>
        <MathBlock
          tex="\tilde{c}_{\alpha/2} = \text{quantile}\big(\hat{c}_{\alpha/(2K), k}\big)_{k=1}^{K}"
          display
        />
        <p className="text-sm text-[var(--fg-muted)]">
          Les intervalles de confiance de chaque split sont combinés en prenant
          des quantiles appropriés, corrigés pour les comparaisons multiples.
        </p>
      </Section>

      {/* ── Visualiser ── */}
      <Section type="visualiser">
        <p className="mb-4">
          Chaque point coloré est un individu. Appuyez sur{" "}
          <strong>Nouveau split</strong> pour redistribuer aléatoirement les
          individus entre échantillon auxiliaire et principal. Observez comment
          les p-values varient d&apos;un split à l&apos;autre, mais la médiane
          se stabilise.
        </p>
        <SampleSplittingViz />
      </Section>

      {/* ── Importance ── */}
      <Section type="importance">
        <p>
          Sans sample splitting, l&apos;inférence après sélection par ML est
          invalide — les p-values sont trop optimistes, les intervalles de
          confiance trop étroits. C&apos;est le problème central du{" "}
          <em>post-selection inference</em>.
        </p>
        <p>
          Cette procédure est <strong>agnostique au ML</strong> : elle
          fonctionne quel que soit l&apos;algorithme utilisé (random forest,
          lasso, neural net, etc.). C&apos;est ce qui rend le framework
          Chernozhukov et al. si général.
        </p>
      </Section>

      {/* ── Pièges ── */}
      <Section type="pieges">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Un seul split est insuffisant :</strong> les résultats
            dépendent fortement de la partition aléatoire. Toujours utiliser
            des repeated splits (<MathBlock tex="K \geq 50" /> recommandé).
          </li>
          <li>
            <strong>Ne jamais « regarder » l&apos;échantillon principal :</strong>{" "}
            toute décision de modélisation (choix de variables, hyperparamètres)
            doit être prise sur l&apos;échantillon auxiliaire uniquement. Sinon,
            le splitting perd son pouvoir protecteur.
          </li>
          <li>
            <strong>Perte de puissance :</strong> en divisant les données par
            deux, on perd en puissance statistique. C&apos;est le prix à payer
            pour la validité — mais les repeated splits atténuent ce coût.
          </li>
        </ul>
      </Section>

      {/* ── Retenir ── */}
      <Section type="retenir">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Séparer</strong> entraînement ML (auxiliaire) et inférence
            (principal) pour éviter l&apos;overfitting statistique.
          </li>
          <li>
            <strong>Répéter</strong> le split <MathBlock tex="K" /> fois pour
            stabiliser les résultats.
          </li>
          <li>
            <strong>Agréger</strong> : médiane des p-values (× 2), quantiles
            pour les intervalles de confiance.
          </li>
          <li>
            Procédure <strong>agnostique au ML</strong> — fonctionne avec
            n&apos;importe quel algorithme.
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
