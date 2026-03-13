import { LessonLayout } from "@/components/lesson-layout";
import { Section } from "@/components/section";
import { Math as MathBlock } from "@/components/math";

/* ─── Static results card (no interactivity needed) ─── */

function GatesSummaryTable() {
  const groups = [
    { label: "G₁ (effet faible)", gate: "−1.2", ci: "[−4.8, 2.4]", profile: "Urbain, éduqué, accès santé" },
    { label: "G₂", gate: "3.1", ci: "[0.2, 6.0]", profile: "Semi-urbain, revenu moyen" },
    { label: "G₃", gate: "5.7", ci: "[2.5, 8.9]", profile: "Rural, famille nombreuse" },
    { label: "G₄ (effet fort)", gate: "11.4", ci: "[7.1, 15.7]", profile: "Très rural, accès limité" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-[var(--border-strong)]">
            <th className="text-left py-2 pr-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg-dim)]">
              Groupe
            </th>
            <th className="text-right py-2 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg-dim)]">
              GATES
            </th>
            <th className="text-right py-2 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg-dim)]">
              IC 95%
            </th>
            <th className="text-left py-2 pl-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg-dim)]">
              Profil CLAN
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.map((g, i) => (
            <tr
              key={i}
              className="border-b border-[var(--border)]"
            >
              <td className="py-2.5 pr-3 font-medium text-[var(--fg)]">
                {g.label}
              </td>
              <td className="py-2.5 px-3 text-right font-mono text-[var(--accent-emerald)] font-semibold">
                {g.gate}
              </td>
              <td className="py-2.5 px-3 text-right font-mono text-[var(--fg-muted)] text-xs">
                {g.ci}
              </td>
              <td className="py-2.5 pl-3 text-[var(--fg-muted)] text-xs">
                {g.profile}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-[11px] text-[var(--fg-dim)] mt-3 italic">
        Valeurs hypothétiques à titre illustratif — ne correspondent pas aux résultats exacts du papier.
      </p>
    </div>
  );
}

/* ─── Page ─── */

export default function ImmunizationCaseStudyPage() {
  return (
    <LessonLayout
      track="ml-causal"
      trackLabel="ML Causal & Hétérogénéité"
      title="Étude de cas : vaccination en Inde"
      subtitle="Application du framework complet sur un programme d'immunisation"
      summary="Dans cette étude de cas, on applique le pipeline complet — expérience randomisée, prédiction ML du CATE, BLP, GATES, CLAN — à un programme d'incitation à la vaccination dans des villages indiens (données de Banerjee et al.)."
      sourceRef="Chernozhukov et al. — Application to Immunization in India (Banerjee et al. data)"
    >
      {/* ── Intuition ── */}
      <Section type="intuition">
        <p>
          En Inde, un programme a randomisé des incitations (camps de
          vaccination mobiles, petites récompenses) dans des villages ruraux.
          La question n&apos;est pas seulement « est-ce que ça marche en
          moyenne ? » mais <strong>« pour qui ça marche le mieux ? »</strong>
        </p>
        <p>
          Le cadre Chernozhukov et al. permet de répondre à cette question de
          manière rigoureuse, en utilisant le ML pour détecter l&apos;hétérogénéité
          puis en validant les résultats par sample splitting.
        </p>
      </Section>

      {/* ── Le pipeline complet ── */}
      <Section type="formules">
        <p className="font-medium text-sm mb-3">
          Pipeline en 5 étapes :
        </p>
        <ol className="list-decimal pl-5 space-y-3 text-sm">
          <li>
            <strong>Expérience (RCT) :</strong> les villages sont randomisés
            entre traitement (incitations) et contrôle. L&apos;assignment aléatoire
            garantit{" "}
            <MathBlock tex="(Y(0), Y(1)) \perp D" />. Variable de résultat :{" "}
            taux de vaccination des enfants.
          </li>
          <li>
            <strong>Prédiction ML du CATE :</strong> sur l&apos;échantillon
            auxiliaire, on entraîne un ML (random forest, lasso, boosting, etc.)
            pour prédire{" "}
            <MathBlock tex="\hat{s}(Z_i) \approx \text{CATE}(X_i)" />
            à partir des caractéristiques du village et des ménages.
          </li>
          <li>
            <strong>BLP :</strong> on teste{" "}
            <MathBlock tex="H_0: \beta_2 = 0" /> sur l&apos;échantillon principal.
            Un rejet indique que le ML a capté une vraie hétérogénéité des
            effets.
          </li>
          <li>
            <strong>GATES :</strong> on trie les individus en{" "}
            <MathBlock tex="K = 4" /> groupes par score ML et on estime{" "}
            <MathBlock tex="\gamma_k" /> dans chaque groupe. Le gradient des effets
            est-il significatif ?
          </li>
          <li>
            <strong>CLAN :</strong> on compare les caractéristiques de{" "}
            <MathBlock tex="G_1" /> (effet faible) et <MathBlock tex="G_4" /> (effet
            fort) pour comprendre <em>qui</em> bénéficie le plus.
          </li>
        </ol>
      </Section>

      {/* ── Données et contexte ── */}
      <Section type="importance">
        <p>
          Cette application démontre que le framework n&apos;est pas seulement
          théorique — il fonctionne sur des données réelles de terrain. Les
          résultats permettent de :
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>
            <strong>Cibler</strong> les futures interventions sur les populations
            qui en bénéficient le plus
          </li>
          <li>
            <strong>Économiser</strong> des ressources en évitant de traiter
            ceux pour qui l&apos;effet est nul ou négatif
          </li>
          <li>
            <strong>Comprendre</strong> les mécanismes : pourquoi certains
            villages répondent mieux que d&apos;autres ?
          </li>
        </ul>
      </Section>

      {/* ── Résultats illustratifs (draft) ── */}
      <Section type="visualiser" draft>
        <p className="text-sm text-[var(--fg-muted)] mb-4">
          Le tableau ci-dessous présente des résultats <strong>hypothétiques</strong>{" "}
          inspirés de la structure du papier. Les valeurs exactes seront
          intégrées lorsque les données seront chargées.
        </p>
        <GatesSummaryTable />
      </Section>

      {/* ── Interprétation (draft) ── */}
      <Section type="intuition" draft>
        <p className="text-sm text-[var(--fg-muted)]">
          <strong>Interprétation préliminaire :</strong> les villages les plus
          isolés et avec le moins d&apos;accès aux services de santé semblent
          bénéficier le plus des incitations. Cela fait sens : là où
          l&apos;infrastructure existe déjà, l&apos;incitation marginale a
          moins d&apos;impact.
        </p>
        <p className="text-sm text-[var(--fg-muted)] mt-2">
          Le BLP confirme l&apos;existence d&apos;hétérogénéité significative
          (<MathBlock tex="\beta_2 > 0" />, <MathBlock tex="p < 0.01" />). Les GATES
          montrent un gradient clair : l&apos;effet passe de non-significatif
          dans <MathBlock tex="G_1" /> à fortement positif dans{" "}
          <MathBlock tex="G_4" />.
        </p>
      </Section>

      {/* ── Pièges ── */}
      <Section type="pieges" draft>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--fg-muted)]">
          <li>
            <strong>Validité externe :</strong> les résultats concernent un
            contexte spécifique (Inde rurale). La transposition à d&apos;autres
            pays nécessite des études supplémentaires.
          </li>
          <li>
            <strong>Covariables disponibles :</strong> la qualité du CATE estimé
            dépend de la richesse des <MathBlock tex="X_i" /> observés. Des
            variables non mesurées (motivation, normes sociales) pourraient
            expliquer une partie de l&apos;hétérogénéité.
          </li>
          <li>
            <strong>Choix du ML :</strong> les résultats peuvent varier selon
            l&apos;algorithme. Le framework recommande de comparer plusieurs
            méthodes (best-of, ensemble).
          </li>
        </ul>
      </Section>

      {/* ── Retenir ── */}
      <Section type="retenir" draft>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--fg-muted)]">
          <li>
            Le pipeline complet <strong>RCT → ML → BLP → GATES → CLAN</strong>{" "}
            s&apos;applique de bout en bout sur des données réelles.
          </li>
          <li>
            L&apos;hétérogénéité n&apos;est pas un artefact : le programme
            bénéficie significativement plus à certaines populations.
          </li>
          <li>
            Les résultats sont <strong>interprétables</strong> (CLAN) et{" "}
            <strong>statistiquement valides</strong> (sample splitting +
            agrégation).
          </li>
          <li>
            Implications politiques : cibler les interventions pour maximiser
            l&apos;impact par euro dépensé.
          </li>
        </ul>
      </Section>
    </LessonLayout>
  );
}
