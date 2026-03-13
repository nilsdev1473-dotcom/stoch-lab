"use client";

import { useState, useMemo } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

const NativeMath = globalThis.Math;

/* ─── BLP / GATES / CLAN Explorer ─── */

function generateGatesData(numGroups: number) {
  // Deterministic-ish toy data: treatment effects increase across groups
  const groups: { label: string; gate: number; ciLow: number; ciHigh: number }[] = [];
  for (let k = 0; k < numGroups; k++) {
    // Monotonically increasing effect with some curvature
    const frac = k / (numGroups - 1);
    const baseEffect = -2 + frac * 18; // range from ~ -2 to 16
    const ci = 2.5 + (1 - frac) * 2; // wider CIs for lower groups
    groups.push({
      label: `G${k + 1}`,
      gate: parseFloat(baseEffect.toFixed(1)),
      ciLow: parseFloat((baseEffect - ci).toFixed(1)),
      ciHigh: parseFloat((baseEffect + ci).toFixed(1)),
    });
  }
  return groups;
}

function GatesExplorer() {
  const [numGroups, setNumGroups] = useState(5);
  const data = useMemo(() => generateGatesData(numGroups), [numGroups]);

  // SVG layout
  const svgW = 400;
  const svgH = 260;
  const padL = 48;
  const padR = 20;
  const padT = 30;
  const padB = 40;
  const chartW = svgW - padL - padR;
  const chartH = svgH - padT - padB;

  // Y scale: find range
  const allValues = data.flatMap((d) => [d.ciLow, d.ciHigh]);
  const yMin = NativeMath.floor(NativeMath.min(...allValues) / 5) * 5 - 2;
  const yMax = NativeMath.ceil(NativeMath.max(...allValues) / 5) * 5 + 2;
  const yRange = yMax - yMin;

  const yScale = (v: number) => padT + chartH - ((v - yMin) / yRange) * chartH;
  const barW = chartW / numGroups;

  // Color gradient from muted to accent
  const colorForGroup = (k: number) => {
    const t = numGroups === 1 ? 1 : k / (numGroups - 1);
    // Interpolate opacity from 0.3 to 1
    const opacity = 0.3 + t * 0.7;
    return `rgba(5, 150, 105, ${opacity})`; // accent-emerald RGB
  };

  return (
    <div className="space-y-4">
      {/* Slider */}
      <div className="flex items-center gap-3">
        <label className="text-sm text-[var(--fg-muted)] whitespace-nowrap">
          Groupes :
        </label>
        <div className="flex-1 min-h-[48px] flex items-center">
          <input
            type="range"
            min={2}
            max={5}
            value={numGroups}
            onChange={(e) => setNumGroups(parseInt(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-emerald)]"
          />
        </div>
        <span className="text-sm font-mono font-semibold text-[var(--fg)] w-5 text-center">
          {numGroups}
        </span>
      </div>

      {/* Chart */}
      <svg
        width="100%"
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)]"
      >
        {/* Y-axis */}
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + chartH}
          stroke="var(--border)"
        />
        {/* X-axis (at y=0 if visible) */}
        {yMin <= 0 && yMax >= 0 && (
          <line
            x1={padL}
            y1={yScale(0)}
            x2={padL + chartW}
            y2={yScale(0)}
            stroke="var(--border)"
            strokeDasharray="4 4"
          />
        )}

        {/* Y-axis ticks */}
        {Array.from({ length: 5 }, (_, i) => {
          const val = yMin + (i / 4) * yRange;
          return (
            <g key={i}>
              <text
                x={padL - 6}
                y={yScale(val) + 4}
                textAnchor="end"
                fill="var(--fg-dim)"
                fontSize="10"
              >
                {val.toFixed(0)}
              </text>
              <line
                x1={padL}
                y1={yScale(val)}
                x2={padL + chartW}
                y2={yScale(val)}
                stroke="var(--border)"
                strokeOpacity="0.4"
              />
            </g>
          );
        })}

        {/* Bars + CIs */}
        {data.map((d, k) => {
          const cx = padL + barW * k + barW / 2;
          const barWidth = barW * 0.55;
          const barTop = yScale(NativeMath.max(d.gate, 0));
          const barBottom = yScale(NativeMath.min(d.gate, 0));
          const barHeight = barBottom - barTop;

          return (
            <g key={k}>
              {/* Bar */}
              <rect
                x={cx - barWidth / 2}
                y={barTop}
                width={barWidth}
                height={NativeMath.max(barHeight, 1)}
                fill={colorForGroup(k)}
                rx="3"
                style={{ transition: "all 0.4s ease-out" }}
              />
              {/* CI whisker */}
              <line
                x1={cx}
                y1={yScale(d.ciLow)}
                x2={cx}
                y2={yScale(d.ciHigh)}
                stroke="var(--fg-muted)"
                strokeWidth="1.5"
                style={{ transition: "all 0.4s ease-out" }}
              />
              {/* CI caps */}
              <line
                x1={cx - 5}
                y1={yScale(d.ciLow)}
                x2={cx + 5}
                y2={yScale(d.ciLow)}
                stroke="var(--fg-muted)"
                strokeWidth="1.5"
              />
              <line
                x1={cx - 5}
                y1={yScale(d.ciHigh)}
                x2={cx + 5}
                y2={yScale(d.ciHigh)}
                stroke="var(--fg-muted)"
                strokeWidth="1.5"
              />
              {/* Value label */}
              <text
                x={cx}
                y={yScale(d.gate) - 8}
                textAnchor="middle"
                fill="var(--fg)"
                fontSize="10"
                fontWeight="600"
              >
                {d.gate.toFixed(1)}
              </text>
              {/* Group label */}
              <text
                x={cx}
                y={padT + chartH + 16}
                textAnchor="middle"
                fill="var(--fg-muted)"
                fontSize="11"
                fontWeight="500"
              >
                {d.label}
              </text>
            </g>
          );
        })}

        {/* Title */}
        <text
          x={padL}
          y={16}
          fill="var(--fg-muted)"
          fontSize="11"
          fontWeight="600"
        >
          Effet moyen par groupe (GATES)
        </text>

        {/* X-axis label */}
        <text
          x={padL + chartW / 2}
          y={svgH - 4}
          textAnchor="middle"
          fill="var(--fg-dim)"
          fontSize="10"
        >
          Groupes triés par score ML (effet prédit croissant →)
        </text>
      </svg>

      <p className="text-xs text-[var(--fg-dim)]">
        Données simulées. Les barres représentent{" "}
        <MathBlock tex="\hat{\gamma}_k" /> (GATES) avec intervalles de confiance à 95%.
        Le gradient de couleur va du groupe à effet le plus faible au plus fort.
      </p>
    </div>
  );
}

/* ─── Page ─── */

export default function BlpGatesClanPage() {
  return (
    <LessonLayout
      track="ml-causal"
      trackLabel="ML Causal & Hétérogénéité"
      title="BLP, GATES & CLAN"
      subtitle="Trois outils pour résumer et tester l'hétérogénéité des effets de traitement"
      summary="Le ML peut prédire un score d'effet de traitement pour chaque individu — mais ce score est une boîte noire. BLP, GATES et CLAN transforment ces prédictions en résultats interprétables et statistiquement testables."
      sourceRef="Chernozhukov et al. — Generic Machine Learning Inference on Heterogeneous Treatment Effects"
    >
      {/* ── Intuition ── */}
      <Section type="intuition">
        <p>
          Un algorithme de ML vous donne un score <MathBlock tex="s(Z_i)" /> pour
          chaque individu — sa prédiction du CATE. Mais ce score est-il fiable ?
          Reflète-t-il une vraie hétérogénéité ? Trois outils répondent à ces
          questions :
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li>
            <strong>BLP (Best Linear Predictor)</strong> : teste si le score ML
            capture <em>en moyenne</em> de la vraie hétérogénéité. Si{" "}
            <MathBlock tex="\beta_2 > 0" />, le ML a détecté quelque chose.
          </li>
          <li>
            <strong>GATES (Group Average Treatment Effects)</strong> : trie les
            individus par score ML en <MathBlock tex="K" /> groupes et estime
            l&apos;effet moyen dans chaque groupe. Permet de visualiser le
            « gradient » d&apos;effets.
          </li>
          <li>
            <strong>CLAN (Classification Analysis)</strong> : décrit les
            caractéristiques observables <MathBlock tex="X" /> des individus dans
            chaque groupe GATES — qui sont les « gagnants » et les « perdants »
            du traitement ?
          </li>
        </ul>
      </Section>

      {/* ── Formules ── */}
      <Section type="formules">
        <p className="font-medium text-sm mb-1">
          BLP — Best Linear Predictor :
        </p>
        <MathBlock
          tex="\tau(Z_i) = \beta_1 + \beta_2 \big( s(Z_i) - \mathbb{E}[s(Z_i)] \big) + \varepsilon_i"
          display
        />
        <p className="text-sm text-[var(--fg-muted)] mb-4">
          <MathBlock tex="\beta_1" /> capture l&apos;ATE, <MathBlock tex="\beta_2" /> teste
          si le score ML est informatif (hétérogénéité). Sous{" "}
          <MathBlock tex="H_0: \beta_2 = 0" />, pas d&apos;hétérogénéité détectée.
        </p>

        <p className="font-medium text-sm mb-1">
          GATES — Group Average Treatment Effects :
        </p>
        <MathBlock
          tex="\gamma_k = \mathbb{E}\big[\tau_i \mid i \in G_k\big], \quad k = 1, \ldots, K"
          display
        />
        <p className="text-sm text-[var(--fg-muted)] mb-4">
          Les groupes <MathBlock tex="G_1, \ldots, G_K" /> sont définis par les
          quantiles du score ML <MathBlock tex="s(Z_i)" />, calculé sur
          l&apos;échantillon auxiliaire.
        </p>

        <p className="font-medium text-sm mb-1">
          CLAN — Classification Analysis :
        </p>
        <MathBlock
          tex="\delta_k^{(j)} = \mathbb{E}\big[X_i^{(j)} \mid i \in G_k\big]"
          display
        />
        <p className="text-sm text-[var(--fg-muted)]">
          Pour chaque covariable <MathBlock tex="X^{(j)}" />, on compare la moyenne
          entre groupes extrêmes (<MathBlock tex="G_1" /> vs <MathBlock tex="G_K" />)
          pour identifier les caractéristiques qui différencient les individus à
          effet faible vs fort.
        </p>
      </Section>

      {/* ── Visualiser ── */}
      <Section type="visualiser">
        <p className="mb-4">
          Ajustez le nombre de groupes pour voir comment les GATES se répartissent.
          Les individus sont triés par score ML croissant — le groupe{" "}
          <MathBlock tex="G_1" /> a le plus faible effet prédit, <MathBlock tex="G_K" />{" "}
          le plus fort.
        </p>
        <GatesExplorer />
      </Section>

      {/* ── Importance ── */}
      <Section type="importance">
        <p>
          Sans BLP/GATES/CLAN, les prédictions du ML restent des boîtes noires
          sans garantie statistique. Ces outils fournissent :
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>
            Un <strong>test formel</strong> de l&apos;existence d&apos;hétérogénéité
            (BLP)
          </li>
          <li>
            Une <strong>visualisation</strong> de la distribution des effets
            (GATES)
          </li>
          <li>
            Une <strong>interprétation</strong> de qui bénéficie le plus du
            traitement (CLAN)
          </li>
        </ul>
        <p className="mt-2">
          Le tout avec une inférence valide, même si le ML sous-jacent est mal
          spécifié.
        </p>
      </Section>

      {/* ── Pièges ── */}
      <Section type="pieges">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Groupes définis hors échantillon :</strong> les groupes GATES
            doivent être définis sur l&apos;échantillon <em>auxiliaire</em>, pas
            sur l&apos;échantillon principal. Sinon, l&apos;inférence est invalide.
          </li>
          <li>
            <strong>GATES ≠ précision du ML :</strong> un GATES croissant ne
            signifie pas que le ML prédit bien le CATE exact — seulement qu&apos;il
            arrive à <em>classer</em> les individus par niveau d&apos;effet.
          </li>
          <li>
            <strong>CLAN est descriptif :</strong> les différences de
            caractéristiques entre groupes ne sont pas causales. Elles suggèrent
            des pistes, pas des mécanismes.
          </li>
        </ul>
      </Section>

      {/* ── Retenir ── */}
      <Section type="retenir">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>BLP</strong> : un test simple — si{" "}
            <MathBlock tex="\beta_2 > 0" />, le ML a capté de l&apos;hétérogénéité
            réelle.
          </li>
          <li>
            <strong>GATES</strong> : effet moyen par groupe trié par score ML.
            Visualise le « gradient » d&apos;effets.
          </li>
          <li>
            <strong>CLAN</strong> : profil des groupes extrêmes — qui bénéficie,
            qui ne bénéficie pas.
          </li>
          <li>
            Les trois reposent sur le <strong>sample splitting</strong>{" "}
            (→ leçon suivante) pour garantir la validité de l&apos;inférence.
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
