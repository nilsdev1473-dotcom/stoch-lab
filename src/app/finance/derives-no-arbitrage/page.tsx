"use client";

import { useState } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

export default function DerivesNoArbitragePage() {
  const [strike, setStrike] = useState(100);

  const svgW = 400;
  const svgH = 220;
  const pad = { top: 20, right: 20, bottom: 40, left: 50 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const sMin = 0;
  const sMax = 200;

  function sx(s: number) {
    return pad.left + ((s - sMin) / (sMax - sMin)) * plotW;
  }
  function sy(v: number) {
    const vMax = 100;
    return pad.top + plotH - (v / vMax) * plotH;
  }

  // Call payoff: max(S - K, 0)
  const callPoints: string[] = [];
  for (let s = sMin; s <= sMax; s += 2) {
    const payoff = Math.max(s - strike, 0);
    callPoints.push(`${sx(s)},${sy(payoff)}`);
  }

  // Put payoff: max(K - S, 0)
  const putPoints: string[] = [];
  for (let s = sMin; s <= sMax; s += 2) {
    const payoff = Math.max(strike - s, 0);
    putPoints.push(`${sx(s)},${sy(payoff)}`);
  }

  return (
    <LessonLayout
      track="finance"
      trackLabel="Calcul Stochastique & Finance"
      title="Produits dérivés & absence d'arbitrage"
      subtitle="Options, parité call-put, forwards et bornes de prix"
      summary="Les produits dérivés sont des contrats dont la valeur dépend d'un actif sous-jacent. Le principe fondamental d'absence d'arbitrage (no free lunch) contraint les relations de prix entre ces instruments et fournit les bornes qui structurent toute la finance quantitative."
      sourceRef="Hull — Options, Futures, and Other Derivatives, Ch. 1–5, 11"
    >
      <Section type="intuition">
        <p>
          Une <strong>option d'achat</strong> (call) est une assurance : vous payez une
          prime aujourd'hui pour vous protéger contre une hausse du prix. Une{" "}
          <strong>option de vente</strong> (put) protège contre une baisse. L'assureur
          (le vendeur de l'option) reçoit la prime et porte le risque.
        </p>
        <p>
          Le principe de <strong>non-arbitrage</strong> dit simplement qu'on ne peut pas
          gagner de l'argent sans risque et sans mise initiale. Si un tel « repas
          gratuit » existait, les marchés l'élimineraient instantanément. Ce principe
          seul suffit à déduire des relations exactes entre les prix.
        </p>
      </Section>

      <Section type="formules">
        <p>
          <strong>Parité call-put</strong> (put-call parity) — relie le call{" "}
          <MathBlock tex="C" />, le put <MathBlock tex="P" />, le spot{" "}
          <MathBlock tex="S" />, le strike <MathBlock tex="K" />, le taux sans risque{" "}
          <MathBlock tex="r" /> et la maturité <MathBlock tex="T" /> :
        </p>
        <MathBlock tex="C - P = S - K e^{-rT}" display />
        <p>
          <strong>Prix forward</strong> (contrat à terme) :
        </p>
        <MathBlock tex="F = S \, e^{rT}" display />
        <p>
          <strong>Bornes sur le call européen</strong> :
        </p>
        <MathBlock
          tex="\max\bigl(S - K e^{-rT},\; 0\bigr) \;\leq\; C \;\leq\; S"
          display
        />
        <p>
          <strong>Bornes sur le put européen</strong> :
        </p>
        <MathBlock
          tex="\max\bigl(K e^{-rT} - S,\; 0\bigr) \;\leq\; P \;\leq\; K e^{-rT}"
          display
        />
        <p className="text-sm text-[var(--fg-muted)]">
          Variables : <MathBlock tex="C" /> = prix du call, <MathBlock tex="P" /> = prix du put,{" "}
          <MathBlock tex="S" /> = prix spot, <MathBlock tex="K" /> = strike (prix d'exercice),{" "}
          <MathBlock tex="r" /> = taux sans risque, <MathBlock tex="T" /> = maturité (en années).
        </p>
      </Section>

      <Section type="visualiser">
        <p className="mb-4">
          Diagrammes de payoff à l'échéance. Déplacez le curseur pour changer le
          strike <MathBlock tex="K" />.
        </p>
        <div className="min-h-[48px] flex items-center gap-3 mb-4">
          <label className="text-sm font-medium text-[var(--fg-muted)] shrink-0">
            K = {strike}
          </label>
          <input
            type="range"
            min={20}
            max={180}
            value={strike}
            onChange={(e) => setStrike(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
          />
        </div>
        <svg
          width="100%"
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)]"
        >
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
          {/* Axis labels */}
          <text
            x={pad.left + plotW / 2}
            y={svgH - 4}
            textAnchor="middle"
            className="text-[11px] fill-[var(--fg-muted)]"
          >
            S (prix du sous-jacent)
          </text>
          <text
            x={12}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90, 12, ${pad.top + plotH / 2})`}
            className="text-[11px] fill-[var(--fg-muted)]"
          >
            Payoff
          </text>
          {/* Strike line */}
          <line
            x1={sx(strike)}
            y1={pad.top}
            x2={sx(strike)}
            y2={pad.top + plotH}
            stroke="var(--fg-dim)"
            strokeWidth={1}
            strokeDasharray="4 3"
          />
          <text
            x={sx(strike)}
            y={pad.top - 5}
            textAnchor="middle"
            className="text-[10px] fill-[var(--fg-dim)]"
          >
            K={strike}
          </text>
          {/* Call payoff */}
          <polyline
            points={callPoints.join(" ")}
            fill="none"
            stroke="var(--accent-indigo)"
            strokeWidth={2.5}
          />
          {/* Put payoff */}
          <polyline
            points={putPoints.join(" ")}
            fill="none"
            stroke="var(--accent-emerald)"
            strokeWidth={2.5}
          />
          {/* Legend */}
          <line
            x1={pad.left + plotW - 120}
            y1={pad.top + 12}
            x2={pad.left + plotW - 100}
            y2={pad.top + 12}
            stroke="var(--accent-indigo)"
            strokeWidth={2.5}
          />
          <text
            x={pad.left + plotW - 95}
            y={pad.top + 16}
            className="text-[11px] fill-[var(--fg)]"
          >
            Call : max(S−K, 0)
          </text>
          <line
            x1={pad.left + plotW - 120}
            y1={pad.top + 30}
            x2={pad.left + plotW - 100}
            y2={pad.top + 30}
            stroke="var(--accent-emerald)"
            strokeWidth={2.5}
          />
          <text
            x={pad.left + plotW - 95}
            y={pad.top + 34}
            className="text-[11px] fill-[var(--fg)]"
          >
            Put : max(K−S, 0)
          </text>
        </svg>
      </Section>

      <Section type="importance">
        <p>
          La parité call-put et le principe de non-arbitrage forment le{" "}
          <strong>socle de toute la finance quantitative</strong>. Ils permettent de
          pricer des dérivés sans modèle de dynamique du sous-jacent — seul le raisonnement
          par réplication suffit. Tout pricing (Black-Scholes, modèles de volatilité
          locale, etc.) repose sur l'hypothèse d'absence d'arbitrage.
        </p>
      </Section>

      <Section type="pieges">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Confondre payoff et profit.</strong> Le payoff d'un call est{" "}
            <MathBlock tex="\max(S-K,0)" />, mais le profit soustrait la prime payée. Un call
            peut avoir un payoff positif tout en étant perdant.
          </li>
          <li>
            <strong>Croire que l'arbitrage = profit garanti sans condition.</strong>{" "}
            L'arbitrage exige un investissement net nul et un profit positif dans au
            moins un scénario, sans perte dans aucun autre. En pratique, les coûts de
            transaction et le risque de modèle limitent les « vrais » arbitrages.
          </li>
          <li>
            <strong>Appliquer la parité call-put aux options américaines.</strong> La
            relation exacte <MathBlock tex="C - P = S - Ke^{-rT}" /> ne vaut que pour les
            options européennes. Pour les américaines, on obtient des inégalités.
          </li>
        </ul>
      </Section>

      <Section type="retenir">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Un call est le droit (pas l'obligation) d'acheter, un put de vendre.
            L'acheteur paie une prime, le vendeur porte le risque.
          </li>
          <li>
            Parité call-put : <MathBlock tex="C - P = S - Ke^{-rT}" /> — relation exacte pour
            les options européennes, indépendante de tout modèle.
          </li>
          <li>
            Le prix forward est <MathBlock tex="F = Se^{rT}" /> : le coût du report dans le
            temps.
          </li>
          <li>
            Le non-arbitrage impose des bornes strictes sur les prix d'options. Si elles
            sont violées, un profit sans risque est possible.
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
