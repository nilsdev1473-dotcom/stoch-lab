"use client";

import { useState, useMemo } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

/* ------------------------------------------------------------------ */
/*  Binomial tree computation                                         */
/* ------------------------------------------------------------------ */

interface TreeNode {
  stock: number;
  option: number;
  x: number;
  y: number;
}

function buildTree(
  S0: number,
  K: number,
  u: number,
  d: number,
  r: number,
  dt: number,
  steps: number
) {
  const q = (Math.exp(r * dt) - d) / (u - d);
  const disc = Math.exp(-r * dt);

  // Stock prices at each node: grid[step][j] where j = number of up moves
  const grid: TreeNode[][] = [];

  for (let i = 0; i <= steps; i++) {
    grid[i] = [];
    for (let j = 0; j <= i; j++) {
      const stock = S0 * Math.pow(u, j) * Math.pow(d, i - j);
      grid[i][j] = { stock, option: 0, x: 0, y: 0 };
    }
  }

  // Terminal payoffs (European call)
  for (let j = 0; j <= steps; j++) {
    grid[steps][j].option = Math.max(grid[steps][j].stock - K, 0);
  }

  // Backward induction
  for (let i = steps - 1; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      grid[i][j].option =
        disc * (q * grid[i + 1][j + 1].option + (1 - q) * grid[i + 1][j].option);
    }
  }

  return { grid, q };
}

/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */

export default function BinomialBlackScholesPage() {
  const [S0, setS0] = useState(100);
  const [K, setK] = useState(100);
  const [u, setU] = useState(1.2);
  const [d, setD] = useState(0.85);
  const [steps, setSteps] = useState(2);

  const r = 0.05;
  const dt = 1;

  const { grid, q } = useMemo(
    () => buildTree(S0, K, u, d, r, dt, steps),
    [S0, K, u, d, steps]
  );

  // SVG layout
  const svgW = 420;
  const svgH = 60 + steps * 70;
  const padX = 60;
  const padY = 30;
  const colW = (svgW - 2 * padX) / Math.max(steps, 1);
  const nodeR = 4;

  // Assign positions
  for (let i = 0; i <= steps; i++) {
    const cx = padX + i * colW;
    const totalNodes = i + 1;
    const blockH = svgH - 2 * padY;
    for (let j = 0; j <= i; j++) {
      const yIndex = i - j; // j=up moves, top = most ups
      grid[i][j].x = cx;
      grid[i][j].y =
        padY + (totalNodes === 1 ? blockH / 2 : (yIndex / i) * blockH);
    }
  }

  // Build edges
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j <= i; j++) {
      const from = grid[i][j];
      const toUp = grid[i + 1][j + 1];
      const toDown = grid[i + 1][j];
      edges.push({ x1: from.x, y1: from.y, x2: toUp.x, y2: toUp.y });
      edges.push({ x1: from.x, y1: from.y, x2: toDown.x, y2: toDown.y });
    }
  }

  return (
    <LessonLayout
      track="finance"
      trackLabel="Calcul Stochastique & Finance"
      title="Modèle binomial & Black-Scholes"
      subtitle="Pricing par réplication, probabilité risque-neutre, convergence"
      summary="Le modèle binomial permet de pricer une option en construisant un portefeuille de couverture étape par étape. En faisant tendre le nombre de pas vers l'infini, on retrouve la formule de Black-Scholes — pont fondamental entre finance discrète et continue."
      sourceRef="Shreve — Stochastic Calculus for Finance I, Ch. 1–4 ; Hull Ch. 13, 15"
    >
      <Section type="intuition">
        <p>
          Imaginez un monde simplifié où, à chaque pas de temps, le prix d'une action
          ne peut que monter (facteur <MathBlock tex="u" />) ou descendre (facteur{" "}
          <MathBlock tex="d" />). Même dans ce monde élémentaire, on peut{" "}
          <strong>répliquer exactement</strong> le payoff d'une option en ajustant
          dynamiquement un portefeuille d'actions et d'obligations. Le prix de l'option
          est alors le coût de cette réplication — ni plus, ni moins.
        </p>
        <p>
          La <strong>probabilité risque-neutre</strong> <MathBlock tex="q" /> n'est pas la
          « vraie » probabilité de hausse. C'est la probabilité fictive sous laquelle
          tous les actifs ont le même rendement espéré : le taux sans risque. C'est un
          outil de calcul, pas une croyance sur le marché.
        </p>
      </Section>

      <Section type="formules">
        <p>
          <strong>Facteurs de mouvement :</strong> à chaque pas, le prix passe de{" "}
          <MathBlock tex="S" /> à <MathBlock tex="Su" /> (hausse) ou <MathBlock tex="Sd" /> (baisse),
          avec <MathBlock tex="d < e^{r\Delta t} < u" />.
        </p>
        <p>
          <strong>Probabilité risque-neutre :</strong>
        </p>
        <MathBlock tex="q = \frac{e^{r\Delta t} - d}{u - d}" display />
        <p>
          <strong>Prix de l'option (un pas) :</strong>
        </p>
        <MathBlock
          tex="C = e^{-r\Delta t}\bigl[q\,C_u + (1-q)\,C_d\bigr]"
          display
        />
        <p>
          où <MathBlock tex="C_u" /> et <MathBlock tex="C_d" /> sont les valeurs de l'option dans
          les états haut et bas.
        </p>
        <p>
          <strong>Formule de Black-Scholes</strong> (limite continue, call européen) :
        </p>
        <MathBlock
          tex="C = S\,\Phi(d_1) - K e^{-rT}\Phi(d_2)"
          display
        />
        <MathBlock
          tex="d_1 = \frac{\ln(S/K) + (r + \tfrac{\sigma^2}{2})T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}"
          display
        />
        <p className="text-sm text-[var(--fg-muted)]">
          <MathBlock tex="\Phi" /> = fonction de répartition de la loi normale standard,{" "}
          <MathBlock tex="\sigma" /> = volatilité du sous-jacent.
        </p>
      </Section>

      <Section type="visualiser">
        <p className="mb-4">
          Arbre binomial interactif (call européen). Chaque nœud affiche le prix du
          sous-jacent (haut) et la valeur de l'option (bas).
        </p>

        {/* Sliders */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              S₀ = {S0}
            </label>
            <input
              type="range"
              min={50}
              max={150}
              value={S0}
              onChange={(e) => setS0(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              K = {K}
            </label>
            <input
              type="range"
              min={50}
              max={150}
              value={K}
              onChange={(e) => setK(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              u = {u.toFixed(2)}
            </label>
            <input
              type="range"
              min={1.01}
              max={1.5}
              step={0.01}
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              d = {d.toFixed(2)}
            </label>
            <input
              type="range"
              min={0.5}
              max={0.99}
              step={0.01}
              value={d}
              onChange={(e) => setD(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center col-span-2">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              Étapes = {steps}
            </label>
            <input
              type="range"
              min={1}
              max={4}
              value={steps}
              onChange={(e) => setSteps(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
        </div>

        <p className="text-xs text-[var(--fg-muted)] mb-3">
          Probabilité risque-neutre : q = {q.toFixed(4)} | r = {r} | Δt = {dt}
        </p>

        <svg
          width="100%"
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)]"
        >
          {/* Edges */}
          {edges.map((e, i) => (
            <line
              key={i}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke="var(--border)"
              strokeWidth={1}
            />
          ))}
          {/* Nodes */}
          {grid.map((col, i) =>
            col.map((node, j) => (
              <g key={`${i}-${j}`}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={nodeR}
                  fill="var(--accent-indigo)"
                />
                <text
                  x={node.x}
                  y={node.y - 10}
                  textAnchor="middle"
                  className="text-[9px] fill-[var(--fg)] font-medium"
                >
                  {node.stock.toFixed(1)}
                </text>
                <text
                  x={node.x}
                  y={node.y + 18}
                  textAnchor="middle"
                  className="text-[9px] fill-[var(--accent-indigo)] font-medium"
                >
                  {node.option.toFixed(2)}
                </text>
              </g>
            ))
          )}
        </svg>
      </Section>

      <Section type="importance">
        <p>
          Le modèle binomial est le <strong>pont entre la finance discrète et la
          finance continue</strong>. En augmentant le nombre de pas et en calibrant{" "}
          <MathBlock tex="u" /> et <MathBlock tex="d" /> correctement (par exemple{" "}
          <MathBlock tex="u = e^{\sigma\sqrt{\Delta t}}" />), l'arbre converge vers la formule
          de Black-Scholes. C'est aussi la méthode la plus utilisée en pratique pour
          pricer des options américaines et exotiques où aucune formule fermée n'existe.
        </p>
      </Section>

      <Section type="pieges">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Risque-neutre ≠ indifférent au risque.</strong> La probabilité{" "}
            <MathBlock tex="q" /> est un changement de mesure, pas une attitude. Les
            investisseurs sont toujours averses au risque — on ajuste les probabilités
            pour pouvoir actualiser au taux sans risque.
          </li>
          <li>
            <strong>La recombinaison de l'arbre est cruciale.</strong> Si{" "}
            <MathBlock tex="ud \neq du" /> (arbre non recombinant), le nombre de nœuds
            explose exponentiellement. Un arbre recombinant (<MathBlock tex="ud = 1" /> par
            exemple) reste polynomial.
          </li>
          <li>
            <strong>La convergence nécessite un calibrage cohérent.</strong> On ne peut
            pas choisir <MathBlock tex="u" /> et <MathBlock tex="d" /> arbitrairement et espérer
            converger vers Black-Scholes. Il faut{" "}
            <MathBlock tex="u = e^{\sigma\sqrt{\Delta t}}" />,{" "}
            <MathBlock tex="d = 1/u" />.
          </li>
        </ul>
      </Section>

      <Section type="retenir">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Le pricing binomial repose sur la réplication : construire un portefeuille
            qui reproduit exactement le payoff de l'option.
          </li>
          <li>
            La probabilité risque-neutre <MathBlock tex="q" /> permet d'écrire le prix comme
            une espérance actualisée :{" "}
            <MathBlock tex="C = e^{-r\Delta t}\mathbb{E}^{\mathbb{Q}}[\text{payoff}]" />.
          </li>
          <li>
            En raffinant l'arbre (<MathBlock tex="n \to \infty" />), on converge vers la
            formule de Black-Scholes, qui donne un prix en temps continu.
          </li>
          <li>
            Le modèle binomial reste l'outil de choix pour les options américaines et
            exotiques (barrières, lookback, etc.).
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
