"use client";

import { useState, useCallback } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

/* ------------------------------------------------------------------ */
/*  Brownian motion path generator (scaled random walk)               */
/* ------------------------------------------------------------------ */

function generatePath(numSteps: number): { t: number; w: number }[] {
  const dt = 1 / numSteps;
  const sqrtDt = Math.sqrt(dt);
  const path: { t: number; w: number }[] = [{ t: 0, w: 0 }];
  let w = 0;
  for (let i = 1; i <= numSteps; i++) {
    // Box-Muller for standard normal
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    w += sqrtDt * z;
    path.push({ t: i * dt, w });
  }
  return path;
}

/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */

export default function BrownianMartingalesPage() {
  const [numSteps, setNumSteps] = useState(200);
  const [paths, setPaths] = useState<{ t: number; w: number }[][]>(() => [
    generatePath(200),
  ]);
  const [seed, setSeed] = useState(0);

  const addPath = useCallback(() => {
    setPaths((prev) => {
      const next = [...prev, generatePath(numSteps)];
      // Keep max 5 paths for readability
      return next.length > 5 ? next.slice(next.length - 5) : next;
    });
    setSeed((s) => s + 1);
  }, [numSteps]);

  const resetPaths = useCallback(() => {
    setPaths([generatePath(numSteps)]);
    setSeed((s) => s + 1);
  }, [numSteps]);

  // SVG dimensions
  const svgW = 420;
  const svgH = 260;
  const pad = { top: 20, right: 20, bottom: 40, left: 50 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Compute bounds
  let wMin = -1;
  let wMax = 1;
  for (const path of paths) {
    for (const p of path) {
      if (p.w < wMin) wMin = p.w;
      if (p.w > wMax) wMax = p.w;
    }
  }
  // Add some padding
  const wRange = wMax - wMin || 1;
  wMin -= wRange * 0.1;
  wMax += wRange * 0.1;

  function sx(t: number) {
    return pad.left + t * plotW;
  }
  function sy(w: number) {
    return pad.top + ((wMax - w) / (wMax - wMin)) * plotH;
  }

  const pathColors = [
    "var(--accent-indigo)",
    "var(--accent-emerald)",
    "var(--accent-amber)",
    "#DC2626",
    "#8B5CF6",
  ];

  // Variance envelope: ±2σ where σ = sqrt(t)
  const envPoints = 50;
  const envUpper: string[] = [];
  const envLower: string[] = [];
  for (let i = 0; i <= envPoints; i++) {
    const t = i / envPoints;
    const sigma2 = 2 * Math.sqrt(t);
    envUpper.push(`${sx(t)},${sy(sigma2)}`);
    envLower.push(`${sx(t)},${sy(-sigma2)}`);
  }
  const envelopePath = [...envUpper, ...envLower.reverse()].join(" ");

  // Y-axis ticks
  const yTicks: number[] = [];
  const yStep = Math.max(0.5, Math.round((wMax - wMin) / 5 * 2) / 2);
  for (let v = Math.ceil(wMin / yStep) * yStep; v <= wMax; v += yStep) {
    yTicks.push(Math.round(v * 100) / 100);
  }

  return (
    <LessonLayout
      track="finance"
      trackLabel="Calcul Stochastique & Finance"
      title="Mouvement brownien & martingales"
      subtitle="Marches aléatoires, filtrations, temps d'arrêt"
      summary="Le mouvement brownien est la limite continue de la marche aléatoire et le processus central du calcul stochastique. Les martingales formalisent l'idée de « jeu équitable » : conditionnellement au passé, la meilleure prédiction du futur est le présent."
      sourceRef="Shreve — Stochastic Calculus for Finance II, Ch. 1–4 ; Le Gall — Mouvement brownien, martingales et calcul stochastique, Ch. 1–3"
    >
      <Section type="intuition">
        <p>
          Lancez une pièce à chaque pas de temps : +1 (pile) ou −1 (face). Tracez la
          somme cumulée. En faisant tendre la taille du pas vers zéro et en accélérant,
          cette marche aléatoire converge vers un{" "}
          <strong>mouvement brownien standard</strong> <MathBlock tex="(W_t)_{t \geq 0}" />.
          Les trajectoires sont continues mais incroyablement irrégulières : elles ne
          sont dérivables en aucun point.
        </p>
        <p>
          Une <strong>filtration</strong> <MathBlock tex="(\mathcal{F}_t)" /> modélise
          l'information disponible au temps <MathBlock tex="t" />. Un processus{" "}
          <MathBlock tex="(M_t)" /> est une <strong>martingale</strong> si, sachant toute
          l'information actuelle, sa meilleure prédiction future est sa valeur présente :
          « le passé ne permet pas de battre le jeu ».
        </p>
      </Section>

      <Section type="formules">
        <p>
          <strong>Mouvement brownien standard</strong> <MathBlock tex="(W_t)_{t \geq 0}" /> :
        </p>
        <ul className="list-disc list-inside space-y-2 mb-3">
          <li>
            <MathBlock tex="W_0 = 0" />
          </li>
          <li>
            Incréments indépendants : pour{" "}
            <MathBlock tex="0 \leq s < t" />,{" "}
            <MathBlock tex="W_t - W_s" /> est indépendant de{" "}
            <MathBlock tex="\mathcal{F}_s" />
          </li>
          <li>
            Incréments gaussiens : <MathBlock tex="W_t - W_s \sim \mathcal{N}(0, t-s)" />
          </li>
          <li>
            Trajectoires continues p.s.
          </li>
        </ul>
        <p>
          En particulier : <MathBlock tex="W_t \sim \mathcal{N}(0, t)" />, donc la variance
          croît linéairement avec le temps.
        </p>
        <MathBlock tex="\mathbb{E}[W_t] = 0, \quad \text{Var}(W_t) = t" display />
        <p>
          <strong>Propriété de martingale :</strong> un processus adapté{" "}
          <MathBlock tex="(M_t)" /> est une martingale si :
        </p>
        <MathBlock
          tex="\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s \quad \text{pour tout } s \leq t"
          display
        />
        <p>
          Le mouvement brownien <MathBlock tex="(W_t)" /> est lui-même une martingale. Le
          processus <MathBlock tex="W_t^2 - t" /> l'est aussi.
        </p>
      </Section>

      <Section type="visualiser">
        <p className="mb-4">
          Trajectoires browniennes simulées. La zone grisée montre l'enveloppe{" "}
          <MathBlock tex="\pm 2\sqrt{t}" /> (intervalle à ~95 %). Cliquez pour ajouter des
          trajectoires.
        </p>

        <div className="min-h-[48px] flex items-center gap-3 mb-3">
          <label className="text-xs text-[var(--fg-muted)] shrink-0">
            Pas : {numSteps}
          </label>
          <input
            type="range"
            min={50}
            max={500}
            step={10}
            value={numSteps}
            onChange={(e) => setNumSteps(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
          />
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={addPath}
            className="px-3 py-1.5 text-sm font-medium rounded-md bg-[var(--accent-indigo)] text-white active:opacity-80"
          >
            Nouvelle trajectoire
          </button>
          <button
            onClick={resetPaths}
            className="px-3 py-1.5 text-sm font-medium rounded-md border border-[var(--border)] text-[var(--fg-muted)] active:opacity-80"
          >
            Réinitialiser
          </button>
        </div>

        <svg
          key={seed}
          width="100%"
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)]"
        >
          {/* Variance envelope */}
          <polygon
            points={envelopePath}
            fill="var(--accent-indigo)"
            opacity={0.07}
          />

          {/* Axes */}
          <line
            x1={pad.left}
            y1={pad.top + plotH}
            x2={pad.left + plotW}
            y2={pad.top + plotH}
            stroke="var(--border)"
            strokeWidth={1}
          />
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={pad.top + plotH}
            stroke="var(--border)"
            strokeWidth={1}
          />

          {/* Zero line */}
          {wMin < 0 && wMax > 0 && (
            <line
              x1={pad.left}
              y1={sy(0)}
              x2={pad.left + plotW}
              y2={sy(0)}
              stroke="var(--fg-dim)"
              strokeWidth={0.5}
              strokeDasharray="4 3"
            />
          )}

          {/* Y ticks */}
          {yTicks.map((v) => (
            <text
              key={v}
              x={pad.left - 6}
              y={sy(v) + 3}
              textAnchor="end"
              className="text-[9px] fill-[var(--fg-muted)]"
            >
              {v.toFixed(1)}
            </text>
          ))}

          {/* X axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <text
              key={t}
              x={sx(t)}
              y={svgH - 8}
              textAnchor="middle"
              className="text-[9px] fill-[var(--fg-muted)]"
            >
              {t.toFixed(2)}
            </text>
          ))}
          <text
            x={pad.left + plotW / 2}
            y={svgH - 0}
            textAnchor="middle"
            className="text-[10px] fill-[var(--fg-muted)]"
          >
            t
          </text>

          {/* Paths */}
          {paths.map((path, pi) => {
            const d = path
              .map((p, i) =>
                i === 0 ? `M${sx(p.t)},${sy(p.w)}` : `L${sx(p.t)},${sy(p.w)}`
              )
              .join(" ");
            return (
              <path
                key={pi}
                d={d}
                fill="none"
                stroke={pathColors[pi % pathColors.length]}
                strokeWidth={1.5}
                opacity={0.85}
              />
            );
          })}
        </svg>
      </Section>

      <Section type="importance">
        <p>
          Le mouvement brownien est le <strong>brique fondamentale</strong> de toute la
          finance en temps continu. Le modèle de Black-Scholes suppose que les rendements
          logarithmiques suivent un mouvement brownien. Les martingales, quant à elles,
          formalisent le concept de « prix juste » : sous la mesure risque-neutre, les
          prix actualisés des actifs sont des martingales — c'est le{" "}
          <strong>premier théorème fondamental de l'évaluation d'actifs</strong>.
        </p>
      </Section>

      <Section type="pieges">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Les trajectoires browniennes sont nulle part dérivables.</strong>{" "}
            Malgré leur continuité, elles sont si irrégulières qu'on ne peut pas
            définir <MathBlock tex="dW_t/dt" />. C'est pourquoi le calcul stochastique
            (Itô) est nécessaire.
          </li>
          <li>
            <strong>Filtration ≠ simplement « le temps ».</strong> La filtration{" "}
            <MathBlock tex="\mathcal{F}_t" /> capture l'information observée, pas juste
            l'horloge. Deux observateurs au même instant <MathBlock tex="t" /> peuvent avoir
            des filtrations différentes.
          </li>
          <li>
            <strong>Martingale ≠ « le processus ne bouge pas ».</strong> Une martingale
            fluctue — elle peut avoir une variance énorme. La propriété est que son
            espérance conditionnelle reste constante, pas sa valeur.
          </li>
        </ul>
      </Section>

      <Section type="retenir">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Le mouvement brownien <MathBlock tex="W_t" /> est continu, à incréments
            indépendants et gaussiens, avec <MathBlock tex="W_t \sim \mathcal{N}(0,t)" />.
          </li>
          <li>
            Une martingale satisfait{" "}
            <MathBlock tex="\mathbb{E}[M_t|\mathcal{F}_s] = M_s" /> : la meilleure
            prédiction du futur est le présent.
          </li>
          <li>
            Sous la mesure risque-neutre, les prix actualisés sont des martingales
            — c'est le cœur du pricing en finance.
          </li>
          <li>
            La variance du BM croît comme <MathBlock tex="t" /> : l'incertitude grandit avec
            le temps, mais plus lentement que linéairement en écart-type (
            <MathBlock tex="\sigma \propto \sqrt{t}" />).
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
