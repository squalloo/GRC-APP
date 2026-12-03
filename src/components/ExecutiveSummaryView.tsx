import React, { useState } from 'react';
import { MODULES_DATA, CORE_QUOTES, COURSE_METADATA, FRAMEWORKS_LIST } from '../data/videoCourseData';
import { Copy, Check, Printer, BookOpen, Layers, ShieldCheck, Quote } from 'lucide-react';

export const ExecutiveSummaryView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = () => {
    const textContent = `
# DOSSIER COMPLET DE SYNTHÈSE : DE ZÉRO À ANALYSTE GRC
*Programme guidé autour du cas d'étude Harbor Analytics*

**Format :** ${COURSE_METADATA.duration}
**Approche :** ${COURSE_METADATA.instructorStyle}
**Cas d'étude fil rouge :** ${COURSE_METADATA.caseStudy.name} (${COURSE_METADATA.caseStudy.type}, ${COURSE_METADATA.caseStudy.size}, ${COURSE_METADATA.caseStudy.infrastructure})
**Problématique commerciale :** ${COURSE_METADATA.caseStudy.problem}

---

## I. PRINCIPES DIRECTEURS & MÉTHODE EN 11 MODULES

### 1. Cadrage du métier d'Analyste GRC
- **Aucune compétence en programmation requise** : Le GRC n'est ni du pentesting ni de l'analyse SOC d'intrusion. Les compétences maîtresses sont la clarté rédactionnelle, la rigueur de suivi et la traduction entre technique et business.
- **Rôle d'aide à la décision** : L'analyste GRC ne décide pas des risques ; il éclaire les propriétaires métier (Business Owners) qui ont l'autorité financière et managériale d'arbitrer.
- **Conformité vs Sécurité** : La conformité consiste à prouver à des tiers (clients, auditeurs, régulateurs) que l'on applique fidèlement ce que l'on a documenté.

### 2. Synthèse détaillée des 11 Modules
${MODULES_DATA.map(
  (m) => `
#### ${m.titleFr} (${m.stepCode} · ${m.harborMissionPhase})
*Intitulé international : ${m.titleEn}*
- **Objectif pédagogique :** ${m.pitchSummary}
- **Points clés :**
${m.keyArguments.map((arg) => `  * ${arg}`).join('\n')}
- **Formulations de référence (FR & EN) :**
${(m.keyQuotesBilingual || [])
  .map((bq) => `  > « ${bq.quoteFr} »\n  > *(EN : "${bq.quoteEn}")*`)
  .join('\n')}
- **Application Harbor Analytics :** ${m.harborContext || 'Application transversale'}
`
).join('\n')}

---

## II. MODÈLES & SCHÉMAS OPÉRATIONNELS

${MODULES_DATA.map(
  (m) => `
### ${m.titleFr}
${m.visualHighlights
  .map(
    (vh) => `
- **${vh.categoryLabel} — ${vh.slideTitleFr || vh.slideTitle}** *(EN : ${vh.slideTitle})*
  * **Description du modèle :** ${vh.description}
  * **Structure :** ${vh.visualComposition}
  * **Application chez Harbor :** ${vh.practicalTakeaway}
`
  )
  .join('\n')}
`
).join('\n')}

---

## III. PRINCIPES DE RÉFÉRENCE (FR & EN)
${CORE_QUOTES.map(
  (q) =>
    `- « ${q.quoteFr} »\n  *(EN : "${q.quoteEn}")* — Contexte : ${q.context} (Module ${q.module})`
).join('\n\n')}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-8">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 text-white p-6 rounded-2xl border border-slate-800">
        <div>
          <span className="text-xs font-semibold text-amber-300">
            Synthèse complète & imprimable
          </span>
          <h2 className="text-2xl font-bold mt-1">Dossier Intégral : Parcours Analyste GRC</h2>
          <p className="text-sm text-slate-300 mt-1">
            L'ensemble des 11 modules, schémas opérationnels et applications au cas Harbor Analytics réunis sur une seule vue.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-xl transition cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copié !' : 'Copier en Markdown'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl transition border border-slate-700 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer</span>
          </button>
        </div>
      </div>

      {/* Overview Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 transition-colors">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Fiche du Programme & Problématique Harbor Analytics</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-950/60 p-5 rounded-xl border border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
              Architecture du Parcours
            </h4>
            <ul className="text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              <li>
                <strong className="text-slate-900 dark:text-white">Programme :</strong>{' '}
                {COURSE_METADATA.title}
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Format :</strong>{' '}
                {COURSE_METADATA.duration}
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Approche :</strong>{' '}
                {COURSE_METADATA.instructorStyle}
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
              Cas d'Étude Fil Rouge
            </h4>
            <ul className="text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              <li>
                <strong className="text-slate-900 dark:text-white">Entreprise :</strong>{' '}
                {COURSE_METADATA.caseStudy.name} (SaaS B2B, 80 salariés, 12 ingénieurs, AWS)
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Spécificité :</strong> 2 clients
                dans le secteur de la santé (données médicales sensibles ePHI)
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Point de blocage :</strong> Le
                plus gros contrat de vente est bloqué sans rapport d'audit <strong>SOC 2 Type II</strong>.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 1 : LES 11 MODULES */}
      <div className="space-y-6">
        <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Partie I
          </span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Programme Détaillé en 11 Modules
          </h3>
        </div>

        <div className="space-y-6">
          {MODULES_DATA.map((mod) => (
            <div
              key={mod.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono font-bold text-sm tabular-nums">
                    {mod.id < 10 ? `0${mod.id}` : mod.id}
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {mod.titleFr}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {mod.block} · {mod.harborMissionPhase}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-slate-400 italic">EN : {mod.titleEn}</span>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Objectif pédagogique
                </h5>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  {mod.pitchSummary}
                </p>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Points clés développés
                </h5>
                <ul className="grid grid-cols-1 gap-2">
                  {mod.keyArguments.map((arg, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="text-indigo-500 font-bold mt-0.5">•</span>
                      <span>{arg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {mod.keyQuotesBilingual && mod.keyQuotesBilingual.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5" />
                    <span>Formulations de référence</span>
                  </h5>
                  <div className="space-y-2.5">
                    {mod.keyQuotesBilingual.map((bq, idx) => (
                      <div
                        key={idx}
                        className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 p-3 rounded-xl space-y-1"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-amber-100">
                          « {bq.quoteFr} »
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                          EN : "{bq.quoteEn}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mod.harborContext && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 bg-emerald-50/50 dark:bg-emerald-950/20 p-3 rounded-xl border border-emerald-200/60 dark:border-emerald-900/40">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200">
                      Application au cas Harbor Analytics :{' '}
                    </strong>
                    {mod.harborContext}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2 : MODÈLES & SCHÉMAS OPÉRATIONNELS */}
      <div className="space-y-6 pt-4">
        <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Partie II
          </span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Modèles & Schémas Opérationnels GRC
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {MODULES_DATA.flatMap((m) =>
            m.visualHighlights.map((vh) => ({ ...vh, moduleTitle: m.titleFr }))
          ).map((vh, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {vh.categoryLabel}
                </span>
                <span>{vh.moduleTitle}</span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {vh.slideTitleFr || vh.slideTitle}
              </h4>
              <p className="text-xs text-slate-400 italic mb-3">EN : {vh.slideTitle}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                    Contenu du modèle
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {vh.description}
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                    Structure & Lecture
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {vh.visualComposition}
                  </p>
                </div>
                <div className="bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5 rounded-xl border border-emerald-200/70 dark:border-emerald-800/60">
                  <span className="font-semibold text-emerald-950 dark:text-emerald-300 block mb-1">
                    Application chez Harbor
                  </span>
                  <p className="text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    {vh.practicalTakeaway}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Résumé des Référentiels */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 transition-colors">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Tableau Comparatif des Référentiels du Programme</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Référentiel</th>
                <th className="py-3 px-4">Nature</th>
                <th className="py-3 px-4">Organisme de Contrôle</th>
                <th className="py-3 px-4">Caractère Prescriptif</th>
                <th className="py-3 px-4">Nuance Clé</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {FRAMEWORKS_LIST.map((fw, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white">
                    {fw.name}
                  </td>
                  <td className="py-3.5 px-4 text-xs">{fw.type}</td>
                  <td className="py-3.5 px-4 text-xs">{fw.enforcement}</td>
                  <td className="py-3.5 px-4 text-xs">{fw.prescriptiveness}</td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">
                    {fw.keyNuance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
