"use client";

import { useState, useCallback } from "react";
import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

const NativeMath = globalThis.Math;

/* ─── Treatment Effect Visualization ─── */

interface Dot {
  id: number;
  x: number;
  y: number;
  y1: number; // potential outcome under treatment
  y0: number; // potential outcome under control
  treated: boolean;
}

function generateDots(): Dot[] {
  const result: Dot[] = [];
  for (let i = 0; i < 30; i++) {
    const baseY = 20 + NativeMath.random() * 60;
    result.push({
      id: i,
      x: 10 + NativeMath.random() * 80,
      y: baseY,
      y1: baseY + 5 + NativeMath.random() * 20,
      y0: baseY - 5 + NativeMath.random() * 10,
      treated: NativeMath.random() > 0.5,
    });
  }
  return result;
}

function TreatmentEffectViz() {
  const [randomized, setRandomized] = useState(false);
  const [dots, setDots] = useState<Dot[]>(() => generateDots());

  const handleRandomize = useCallback(() => {
    setDots(generateDots());
    setRandomized(true);
  }, []);

  const handleReset = useCallback(() => {
    setDots(generateDots());
    setRandomized(false);
  }, []);

  return (
    <div className="space-y-4">
      <svg
        width="100%"
        viewBox="0 0 400 220"
        className="rounded-xl border border-[var(--border)] bg-[var(--bg-alt)]"
      >
        {/* Axes labels */}
        {randomized && (
          <>
            <text
              x="100"
              y="18"
              textAnchor="middle"
              fill="var(--accent-emerald)"
              fontSize="11"
              fontWeight="600"
            >
              Traitement (D=1)
            </text>
            <text
              x="300"
              y="18"
              textAnchor="middle"
              fill="var(--fg-muted)"
              fontSize="11"
              fontWeight="600"
            >
              Contrôle (D=0)
            </text>
            <line
              x1="200"
              y1="24"
              x2="200"
              y2="210"
              stroke="var(--border)"
              strokeDasharray="4 4"
            />
          </>
        )}

        {!randomized && (
          <text
            x="200"
            y="18"
            textAnchor="middle"
            fill="var(--fg-muted)"
            fontSize="11"
            fontWeight="600"
          >
            Population (avant randomisation)
          </text>
        )}

        {/* Dots */}
        {dots.map((dot) => {
          if (!randomized) {
            // Pre-randomization: all dots in one cluster
            const cx = 80 + (dot.x / 100) * 240;
            const cy = 25 + (dot.y / 100) * 180;
            return (
              <circle
                key={dot.id}
                cx={cx}
                cy={cy}
                r="5"
                fill="var(--accent-emerald)"
                opacity="0.7"
                style={{ transition: "all 0.6s ease-out" }}
              />
            );
          }
          // Post-randomization: split into two groups
          const observed = dot.treated ? dot.y1 : dot.y0;
          const counterfactual = dot.treated ? dot.y0 : dot.y1;
          const cx = dot.treated
            ? 30 + (dot.x / 100) * 140
            : 230 + (dot.x / 100) * 140;
          const cy = 25 + (observed / 100) * 180;
          const cyCf = 25 + (counterfactual / 100) * 180;

          return (
            <g key={dot.id}>
              {/* Counterfactual (greyed out) */}
              <circle
                cx={cx}
                cy={cyCf}
                r="4"
                fill="none"
                stroke="var(--fg-dim)"
                strokeDasharray="2 2"
                opacity="0.35"
                style={{ transition: "all 0.6s ease-out" }}
              />
              {/* Observed outcome */}
              <circle
                cx={cx}
                cy={cy}
                r="5"
                fill={dot.treated ? "var(--accent-emerald)" : "var(--accent-blue)"}
                opacity="0.8"
                style={{ transition: "all 0.6s ease-out" }}
              />
            </g>
          );
        })}
      </svg>

      {/* Legend when randomized */}
      {randomized && (
        <div className="flex flex-wrap gap-4 text-xs text-[var(--fg-muted)]">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)]" />
            Résultat observé (traité)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--accent-blue)]" />
            Résultat observé (contrôle)
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full border border-dashed border-[var(--fg-dim)]"
              style={{ opacity: 0.5 }}
            />
            Contrefactuel (inobservable)
          </span>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleRandomize}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--accent-emerald)] text-white min-h-[44px] active:opacity-80 transition-opacity"
        >
          Randomiser
        </button>
        {randomized && (
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border)] text-[var(--fg-muted)] min-h-[44px] active:opacity-80 transition-opacity"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Page ─── */

export default function RctCatePage() {
  return (
    <LessonLayout
      track="ml-causal"
      trackLabel="ML Causal & Hétérogénéité"
      title="Expériences randomisées & CATE"
      subtitle="Le cadre des résultats potentiels (potential outcomes) et l'effet causal conditionnel"
      summary="Avant d'estimer l'hétérogénéité des effets de traitement, il faut comprendre pourquoi l'effet causal individuel est fondamentalement inobservable — et comment la randomisation nous permet malgré tout d'identifier des effets moyens."
      sourceRef="Chernozhukov et al. — Generic Machine Learning Inference on Heterogeneous Treatment Effects"
    >
      {/* ── Intuition ── */}
      <Section type="intuition">
        <p>
          Imaginez un patient qui prend un médicament et guérit. A-t-il guéri{" "}
          <em>grâce</em> au médicament, ou aurait-il guéri de toute façon ?
          Pour le savoir, il faudrait observer le même patient dans deux univers
          parallèles : un où il prend le traitement, un où il ne le prend pas.
        </p>
        <p>
          C&apos;est le <strong>problème fondamental de l&apos;inférence causale</strong>{" "}
          (fundamental problem of causal inference) : pour chaque individu, on
          n&apos;observe qu&apos;un seul des deux résultats potentiels. L&apos;autre — le{" "}
          <strong>contrefactuel</strong> — reste à jamais inconnu.
        </p>
        <p>
          La randomisation résout ce problème <em>en moyenne</em> : en assignant
          le traitement au hasard, les groupes traité et contrôle sont comparables,
          et la différence moyenne des résultats identifie l&apos;effet causal moyen.
        </p>
      </Section>

      {/* ── Formules ── */}
      <Section type="formules">
        <p className="text-sm text-[var(--fg-muted)] mb-2">
          Variables : <MathBlock tex="Y_i(d)" /> = résultat potentiel sous traitement{" "}
          <MathBlock tex="d \in \{0,1\}" />, <MathBlock tex="D_i" /> = indicateur de
          traitement, <MathBlock tex="X_i" /> = covariables observées.
        </p>

        <p className="font-medium text-sm mb-1">Résultats potentiels (potential outcomes) :</p>
        <MathBlock
          tex="Y_i^{\text{obs}} = D_i \cdot Y_i(1) + (1 - D_i) \cdot Y_i(0)"
          display
        />

        <p className="font-medium text-sm mb-1">Effet individuel de traitement :</p>
        <MathBlock tex="\tau_i = Y_i(1) - Y_i(0)" display />

        <p className="font-medium text-sm mb-1">
          Effet moyen du traitement (ATE — Average Treatment Effect) :
        </p>
        <MathBlock tex="\text{ATE} = \mathbb{E}[\tau_i] = \mathbb{E}[Y_i(1) - Y_i(0)]" display />

        <p className="font-medium text-sm mb-1">
          Effet conditionnel (CATE — Conditional Average Treatment Effect) :
        </p>
        <MathBlock
          tex="\text{CATE}(x) = \mathbb{E}[\tau_i \mid X_i = x] = \mathbb{E}[Y_i(1) - Y_i(0) \mid X_i = x]"
          display
        />

        <p className="text-sm text-[var(--fg-muted)]">
          L&apos;ATE est un scalaire ; le CATE est une <em>fonction</em> des
          covariables. C&apos;est cette fonction que le ML va estimer.
        </p>
      </Section>

      {/* ── Visualiser ── */}
      <Section type="visualiser">
        <p className="mb-4">
          Chaque point représente un individu. Appuyez sur{" "}
          <strong>Randomiser</strong> pour assigner aléatoirement traitement et
          contrôle. Les cercles pleins sont les résultats <em>observés</em> ;
          les cercles en pointillés sont les <em>contrefactuels inobservables</em>.
        </p>
        <TreatmentEffectViz />
      </Section>

      {/* ── Importance ── */}
      <Section type="importance">
        <p>
          Ce cadre est la <strong>fondation</strong> de toute l&apos;inférence
          causale moderne, en économie comme en médecine. Sans lui, on ne peut
          pas distinguer corrélation et causalité. Le CATE va plus loin : il
          permet de détecter <em>qui</em> bénéficie le plus du traitement —
          essentiel pour la médecine personnalisée ou le ciblage de politiques
          publiques.
        </p>
      </Section>

      {/* ── Pièges ── */}
      <Section type="pieges">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Biais de sélection :</strong> si le traitement n&apos;est pas
            aléatoire, la comparaison naïve des groupes est biaisée.{" "}
            <MathBlock tex="\mathbb{E}[Y|D=1] - \mathbb{E}[Y|D=0] \neq \text{ATE}" />{" "}
            en général.
          </li>
          <li>
            <strong>Le CATE n&apos;est pas directement observable :</strong> on ne
            voit jamais <MathBlock tex="\tau_i" /> pour un individu donné. Toute
            estimation du CATE repose sur des hypothèses (unconfoundedness,
            overlap).
          </li>
          <li>
            <strong>Confusion CATE / effet hétérogène observé :</strong> une
            corrélation entre <MathBlock tex="X" /> et <MathBlock tex="Y" /> ne suffit
            pas — il faut que <MathBlock tex="X" /> module l&apos;effet du traitement,
            pas juste le niveau de base.
          </li>
        </ul>
      </Section>

      {/* ── Retenir ── */}
      <Section type="retenir">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            L&apos;effet causal individuel <MathBlock tex="\tau_i = Y_i(1) - Y_i(0)" />{" "}
            est <strong>fondamentalement inobservable</strong>.
          </li>
          <li>
            La randomisation identifie l&apos;ATE <em>en moyenne</em>, sans
            hypothèse fonctionnelle.
          </li>
          <li>
            Le <strong>CATE</strong> <MathBlock tex="\text{CATE}(x)" /> capture
            l&apos;hétérogénéité : l&apos;effet varie selon les caractéristiques{" "}
            <MathBlock tex="X" />.
          </li>
          <li>
            Estimer le CATE par ML est puissant mais nécessite une inférence
            rigoureuse (→ leçons suivantes).
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
