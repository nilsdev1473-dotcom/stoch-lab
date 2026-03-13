"use client";

import { useState, useMemo } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

/* ------------------------------------------------------------------ */
/*  GBM path generator via Euler-Maruyama                             */
/* ------------------------------------------------------------------ */

function generateGBMPath(
  S0: number,
  mu: number,
  sigma: number,
  T: number,
  numSteps: number
): { t: number; s: number }[] {
  const dt = T / numSteps;
  const sqrtDt = Math.sqrt(dt);
  const path: { t: number; s: number }[] = [{ t: 0, s: S0 }];
  let s = S0;

  for (let i = 1; i <= numSteps; i++) {
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    s = s + mu * s * dt + sigma * s * sqrtDt * z;
    if (s < 0) s = 0;
    path.push({ t: (i * T) / numSteps, s });
  }
  return path;
}

/* ------------------------------------------------------------------ */
/*  Page component                                                    */
/* ------------------------------------------------------------------ */

export default function ItoSdePage() {
  const [S0, setS0] = useState(100);
  const [sigma, setSigma] = useState(0.2);
  const [mu, setMu] = useState(0.05);
  const [T, setT] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const numPaths = 8;
  const numSteps = 300;

  const paths = useMemo(() => {
    const result: { t: number; s: number }[][] = [];
    for (let i = 0; i < numPaths; i++) {
      result.push(generateGBMPath(S0, mu, sigma, T, numSteps));
    }
    return result;
    // refreshKey forces regeneration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [S0, mu, sigma, T, refreshKey]);

  // SVG layout
  const svgW = 420;
  const svgH = 280;
  const pad = { top: 20, right: 20, bottom: 40, left: 55 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Compute value bounds
  let sMin = Infinity;
  let sMax = -Infinity;
  for (const path of paths) {
    for (const p of path) {
      if (p.s < sMin) sMin = p.s;
      if (p.s > sMax) sMax = p.s;
    }
  }
  // Add padding
  const sRange = sMax - sMin || 1;
  sMin = Math.max(0, sMin - sRange * 0.05);
  sMax = sMax + sRange * 0.1;

  function sx(t: number) {
    return pad.left + (t / T) * plotW;
  }
  function sy(s: number) {
    return pad.top + ((sMax - s) / (sMax - sMin)) * plotH;
  }

  const pathColors = [
    "var(--accent-indigo)",
    "var(--accent-emerald)",
    "var(--accent-amber)",
    "#DC2626",
    "#8B5CF6",
    "#06B6D4",
    "#EC4899",
    "#F97316",
  ];

  // Y axis ticks
  const yTicks: number[] = [];
  const yStepRaw = (sMax - sMin) / 5;
  const magnitude = Math.pow(10, Math.floor(Math.log10(yStepRaw)));
  const yStep = Math.ceil(yStepRaw / magnitude) * magnitude;
  for (
    let v = Math.ceil(sMin / yStep) * yStep;
    v <= sMax;
    v += yStep
  ) {
    yTicks.push(Math.round(v * 100) / 100);
  }

  // X axis ticks
  const xTicks: number[] = [];
  for (let i = 0; i <= 4; i++) {
    xTicks.push(Math.round(((i * T) / 4) * 100) / 100);
  }

  // S0 reference line
  const s0Y = sy(S0);

  return (
    <LessonLayout
      track="finance"
      trackLabel="Calcul Stochastique & Finance"
      title="Intégrale d'Itô & équations différentielles stochastiques"
      subtitle="Le lemme d'Itô, le mouvement brownien géométrique et le lien avec Black-Scholes"
      summary="Le calcul différentiel classique ne s'applique pas aux processus stochastiques : les trajectoires browniennes ne sont pas dérivables. L'intégrale d'Itô et le lemme d'Itô fournissent les outils corrects, et mènent directement à l'équation de Black-Scholes."
      sourceRef="Shreve — Stochastic Calculus for Finance II, Ch. 4–6 ; Øksendal — Stochastic Differential Equations, Ch. 3–5"
    >
      <Section type="intuition">
        <p>
          En calcul classique, si <MathBlock tex="f" /> est une fonction lisse et{" "}
          <MathBlock tex="x(t)" /> un chemin dérivable, on a{" "}
          <MathBlock tex="df = f'(x)\,dx" />. Mais le mouvement brownien <MathBlock tex="W_t" />{" "}
          n'est dérivable nulle part ! Ses variations quadratiques ne s'annulent pas
          (on a <MathBlock tex="(dW_t)^2 = dt" />), ce qui ajoute un terme correctif de
          second ordre.
        </p>
        <p>
          C'est le <strong>lemme d'Itô</strong> : la « règle de la chaîne » du calcul
          stochastique. Le terme supplémentaire en{" "}
          <MathBlock tex="\tfrac{1}{2}\sigma^2" /> est la signature du hasard — il n'a pas
          d'analogue en calcul classique.
        </p>
      </Section>

      <Section type="formules">
        <p>
          <strong>Mouvement brownien géométrique</strong> (GBM) — le modèle standard
          pour un prix d'action :
        </p>
        <MathBlock tex="dS_t = \mu S_t \, dt + \sigma S_t \, dW_t" display />
        <p>
          où <MathBlock tex="\mu" /> est le drift (rendement moyen), <MathBlock tex="\sigma" />{" "}
          la volatilité, et <MathBlock tex="W_t" /> un mouvement brownien standard.
        </p>

        <p>
          <strong>Lemme d'Itô</strong> — pour{" "}
          <MathBlock tex="f(t, S_t)" /> de classe <MathBlock tex="C^{1,2}" /> :
        </p>
        <MathBlock
          tex="df = \left(\frac{\partial f}{\partial t} + \mu S \frac{\partial f}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 f}{\partial S^2}\right) dt + \sigma S \frac{\partial f}{\partial S}\, dW_t"
          display
        />

        <p>
          <strong>Solution exacte du GBM</strong> (en posant{" "}
          <MathBlock tex="f(S) = \ln S" /> dans le lemme d'Itô) :
        </p>
        <MathBlock
          tex="S_t = S_0 \exp\!\left[\left(\mu - \frac{\sigma^2}{2}\right)t + \sigma W_t\right]"
          display
        />

        <p>
          <strong>Équation de Black-Scholes</strong> (EDP pour le prix d'une option{" "}
          <MathBlock tex="V(t,S)" />) :
        </p>
        <MathBlock
          tex="\frac{\partial V}{\partial t} + rS\frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} = rV"
          display
        />
        <p className="text-sm text-[var(--fg-muted)]">
          Variables : <MathBlock tex="S_0" /> = prix initial, <MathBlock tex="\mu" /> = drift,{" "}
          <MathBlock tex="\sigma" /> = volatilité, <MathBlock tex="r" /> = taux sans risque,{" "}
          <MathBlock tex="W_t" /> = mouvement brownien.
        </p>
      </Section>

      <Section type="visualiser">
        <p className="mb-4">
          Simulation de {numPaths} trajectoires du mouvement brownien géométrique par la
          méthode d'Euler-Maruyama. Observez comment la volatilité{" "}
          <MathBlock tex="\sigma" /> contrôle la dispersion des chemins.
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
              max={200}
              value={S0}
              onChange={(e) => setS0(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              σ = {sigma.toFixed(2)}
            </label>
            <input
              type="range"
              min={0.05}
              max={0.8}
              step={0.01}
              value={sigma}
              onChange={(e) => setSigma(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              μ = {mu.toFixed(2)}
            </label>
            <input
              type="range"
              min={-0.2}
              max={0.3}
              step={0.01}
              value={mu}
              onChange={(e) => setMu(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
          <div className="min-h-[48px] flex flex-col justify-center">
            <label className="text-xs text-[var(--fg-muted)] mb-1">
              T = {T.toFixed(1)} an(s)
            </label>
            <input
              type="range"
              min={0.5}
              max={3}
              step={0.1}
              value={T}
              onChange={(e) => setT(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[var(--accent-indigo)]"
            />
          </div>
        </div>

        <button
          onClick={() => setRefreshKey((k) => k + 1)}
          className="px-3 py-1.5 text-sm font-medium rounded-md bg-[var(--accent-indigo)] text-white active:opacity-80 mb-4"
        >
          Régénérer les trajectoires
        </button>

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

          {/* S0 reference line */}
          {s0Y >= pad.top && s0Y <= pad.top + plotH && (
            <>
              <line
                x1={pad.left}
                y1={s0Y}
                x2={pad.left + plotW}
                y2={s0Y}
                stroke="var(--fg-dim)"
                strokeWidth={0.5}
                strokeDasharray="4 3"
              />
              <text
                x={pad.left - 6}
                y={s0Y + 3}
                textAnchor="end"
                className="text-[9px] fill-[var(--fg-dim)]"
              >
                S₀
              </text>
            </>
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
              {v.toFixed(0)}
            </text>
          ))}

          {/* X ticks */}
          {xTicks.map((t) => (
            <text
              key={t}
              x={sx(t)}
              y={svgH - 8}
              textAnchor="middle"
              className="text-[9px] fill-[var(--fg-muted)]"
            >
              {t.toFixed(1)}
            </text>
          ))}
          <text
            x={pad.left + plotW / 2}
            y={svgH - 0}
            textAnchor="middle"
            className="text-[10px] fill-[var(--fg-muted)]"
          >
            t (années)
          </text>
          <text
            x={12}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90, 12, ${pad.top + plotH / 2})`}
            className="text-[10px] fill-[var(--fg-muted)]"
          >
            S(t)
          </text>

          {/* Paths */}
          {paths.map((path, pi) => {
            const d = path
              .map((p, i) =>
                i === 0 ? `M${sx(p.t)},${sy(p.s)}` : `L${sx(p.t)},${sy(p.s)}`
              )
              .join(" ");
            return (
              <path
                key={pi}
                d={d}
                fill="none"
                stroke={pathColors[pi % pathColors.length]}
                strokeWidth={1.5}
                opacity={0.8}
              />
            );
          })}
        </svg>
      </Section>

      <Section type="importance">
        <p>
          <strong>Toute la théorie du pricing de dérivés</strong> repose sur le calcul
          d'Itô. Le lemme d'Itô permet de dériver l'EDP de Black-Scholes. L'intégrale
          stochastique donne un sens rigoureux au portefeuille de couverture
          auto-finançant. Sans Itô, pas de pricing en temps continu — pas de formule de
          Black-Scholes, pas de couverture delta, pas de finance quantitative moderne.
        </p>
      </Section>

      <Section type="pieges">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>
              Le terme <MathBlock tex="\tfrac{1}{2}\sigma^2" /> est LE point clé.
            </strong>{" "}
            En appliquant naïvement le calcul classique au GBM, on obtiendrait{" "}
            <MathBlock tex="S_t = S_0 e^{\mu t + \sigma W_t}" />. La solution exacte est{" "}
            <MathBlock tex="S_0 e^{(\mu - \sigma^2/2)t + \sigma W_t}" />. Ce drift corrigé
            provient de la variation quadratique du brownien.
          </li>
          <li>
            <strong>Itô ≠ Stratonovich.</strong> Deux conventions d'intégration
            stochastique coexistent. En finance, on utilise Itô (évaluation au bord
            gauche). En physique, Stratonovich est parfois préféré. Les résultats
            diffèrent : le terme correctif en <MathBlock tex="\sigma^2/2" /> n'apparaît
            qu'en Itô.
          </li>
          <li>
            <strong>Euler-Maruyama est d'ordre 0.5.</strong> La discrétisation naïve du
            GBM converge lentement. Pour des simulations précises, utiliser le schéma de
            Milstein (ordre 1.0) ou la solution exacte quand elle est disponible.
          </li>
        </ul>
      </Section>

      <Section type="retenir">
        <ul className="list-disc list-inside space-y-2">
          <li>
            Le lemme d'Itô est la « règle de la chaîne » pour les processus
            stochastiques. Le terme en{" "}
            <MathBlock tex="\tfrac{1}{2}\sigma^2 S^2 f''(S)" /> est la correction due au
            hasard.
          </li>
          <li>
            Le GBM <MathBlock tex="dS = \mu S\,dt + \sigma S\,dW" /> est le modèle de
            référence. Sa solution exacte contient le drift corrigé{" "}
            <MathBlock tex="\mu - \sigma^2/2" />.
          </li>
          <li>
            L'EDP de Black-Scholes découle directement du lemme d'Itô appliqué à un
            portefeuille de couverture. Le drift <MathBlock tex="\mu" /> disparaît — seuls{" "}
            <MathBlock tex="r" /> et <MathBlock tex="\sigma" /> comptent pour le pricing.
          </li>
          <li>
            La variation quadratique <MathBlock tex="[W]_t = t" /> (i.e.{" "}
            <MathBlock tex="(dW)^2 = dt" />) est le fait technique fondamental qui distingue
            le calcul stochastique du calcul classique.
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
