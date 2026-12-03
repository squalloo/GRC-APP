import React, { useState } from 'react';
import { MODULES_DATA, CORE_QUOTES, COURSE_METADATA, FRAMEWORKS_LIST } from '../data/videoCourseData';
import { Copy, Check, Printer, BookOpen, Layers, ShieldCheck, Quote, Languages } from 'lucide-react';

export const ExecutiveSummaryView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = () => {
    const textContent = `
# COMPTE-RENDU INTÉGRAL & SYNTHÈSE D'EXPERT : DE ZÉRO À ANALYSTE GRC (1H50)
*Titre original : From Zero to GRC Analyst*

**Durée totale de la vidéo :** ${COURSE_METADATA.duration}
**Sujet :** Formation complète au métier d'Analyste GRC (Gouvernance, Risque et Conformité)
**Cas d'étude fil rouge :** ${COURSE_METADATA.caseStudy.name} (${COURSE_METADATA.caseStudy.type}, ${COURSE_METADATA.caseStudy.size}, ${COURSE_METADATA.caseStudy.infrastructure})
**Problématique commerciale :** ${COURSE_METADATA.caseStudy.problem}

---

## I. LE CONTENU TEXTUEL (LE PITCH & PLAN LOGIQUE EN 11 MODULES)

### 1. Thèse centrale & Démystification du rôle
- **Aucune compétence en programmation informatique requise** : Le GRC n'est ni du pentesting ni de l'analyse SOC d'intrusion. Les compétences maîtresses sont la clarté rédactionnelle, la rigueur de suivi et la traduction entre technique et business.
- **Rôle de facilitateur de décisions** : L'analyste GRC ne décide pas des risques ; il éclaire les propriétaires métier (Business Owners) qui ont l'autorité financière et managériale d'arbitrer.
- **Conformité vs Sécurité** : La conformité ne consiste pas à être invulnérable, mais à prouver à des tiers (clients, auditeurs, régulateurs) que l'on applique fidèlement ce que l'on a documenté.

### 2. Synthèse détaillée des 11 Modules
${MODULES_DATA.map(m => `
#### ${m.titleFr} (${m.timecode})
*Titre VO : ${m.titleEn}*
- **Pitch & Idée directrice :** ${m.pitchSummary}
- **Arguments clés :**
${m.keyArguments.map(arg => `  * ${arg}`).join('\n')}
- **Citations marquantes (VF & VO) :**
${(m.keyQuotesBilingual || []).map(bq => `  > « ${bq.quoteFr} »\n  > *(VO : "${bq.quoteEn}")*`).join('\n')}
- **Cas Harbor Analytics :** ${m.harborContext || 'Application transversale'}
`).join('\n')}

---

## II. LE CONTENU VISUEL (ANALYSES DES SLIDES, GRAPHISMES ET DÉMONSTRATIONS)

${MODULES_DATA.map(m => `
### ${m.titleFr} - Moments Visuels Clés
${m.visualHighlights.map(vh => `
- **Timestamp :** ${vh.timestamp} | **Titre de la slide :** ${vh.slideTitleFr || vh.slideTitle} *(VO : ${vh.slideTitle})*
  * **Description visuelle :** ${vh.description}
  * **Composition graphique :** ${vh.visualComposition}
  * **Complémentarité avec le pitch oral :** ${vh.synergyWithVoiceover}
`).join('\n')}
`).join('\n')}

---

## III. LES CITATIONS MAJEURES DE LA VIDÉO (PUNCHLINES EN FRANÇAIS & VO)
${CORE_QUOTES.map(q => `- « ${q.quoteFr} »\n  *(VO : "${q.quoteEn}")* — Contexte : ${q.context} (Module ${q.module})`).join('\n\n')}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800">
        <div>
          <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/50">
            Compte-Rendu Officiel de Synthèse
          </span>
          <h2 className="text-2xl font-bold mt-2">Dossier Complet : De Zéro à Analyste GRC</h2>
          <p className="text-sm text-slate-300 mt-1">
            Transcription logique du pitch oral, décryptage des supports visuels et version française corrigée (1h50 de formation).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-sm font-medium rounded-xl transition shadow-lg shadow-indigo-600/20"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copié dans le presse-papier !' : 'Copier en Markdown'}
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl transition border border-slate-700"
          >
            <Printer className="w-4 h-4" />
            Imprimer
          </button>
        </div>
      </div>

      {/* Overview Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-700 transition-colors">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Fiche Signalétique de la Vidéo & Problématique Métier
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-900/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">Caractéristiques du Document</h4>
            <ul className="text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              <li><strong className="text-slate-900 dark:text-white">Titre :</strong> {COURSE_METADATA.title}</li>
              <li><strong className="text-slate-900 dark:text-white">Format & Durée :</strong> Vidéo masterclass continue de {COURSE_METADATA.duration}</li>
              <li><strong className="text-slate-900 dark:text-white">Style :</strong> {COURSE_METADATA.instructorStyle}</li>
              <li><strong className="text-slate-900 dark:text-white">Structure :</strong> 11 modules articulés en 3 grands blocs méthodologiques</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">Cas d'Étude Fil Rouge</h4>
            <ul className="text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              <li><strong className="text-slate-900 dark:text-white">Entreprise :</strong> {COURSE_METADATA.caseStudy.name} (SaaS B2B, 80 salariés, 12 ingénieurs, AWS)</li>
              <li><strong className="text-slate-900 dark:text-white">Spécificité :</strong> 2 clients dans le secteur de la santé (données médicales sensibles ePHI)</li>
              <li><strong className="text-slate-900 dark:text-white">Point de blocage :</strong> Le plus gros contrat de vente est en attente, le client refusant de signer sans rapport d'audit <strong>SOC 2 Type II</strong>.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* COMPOSANT 1 : LE CONTENU TEXTUEL (LE PITCH) */}
      <div className="space-y-6">
        <div className="border-l-4 border-indigo-600 pl-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Composant Majeur 1</span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Le Contenu Textuel (Le Pitch Logique & Idées Clés)</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Décomposition rigoureuse des arguments, du plan logique et des formulations d'autorité énoncés tout au long des 1h50.
          </p>
        </div>

        <div className="space-y-6">
          {MODULES_DATA.map((mod) => (
            <div key={mod.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200/80 dark:border-slate-700 hover:shadow-md transition">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
                    {mod.id < 10 ? `0${mod.id}` : mod.id}
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">{mod.titleFr}</h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{mod.timecode} · {mod.block}</span>
                  </div>
                </div>
                <span className="text-xs text-slate-400 italic">VO : {mod.titleEn}</span>
              </div>

              {/* Pitch */}
              <div className="mt-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Résumé du Pitch</h5>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  {mod.pitchSummary}
                </p>
              </div>

              {/* Arguments */}
              <div className="mt-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Arguments Clés & Démontrés</h5>
                <ul className="grid grid-cols-1 gap-2">
                  {mod.keyArguments.map((arg, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span>{arg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Citations */}
              {mod.keyQuotesBilingual && mod.keyQuotesBilingual.length > 0 ? (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5" />
                    Citations Marquantes & Formulation Pédagogique
                  </h5>
                  <div className="space-y-2.5">
                    {mod.keyQuotesBilingual.map((bq, idx) => (
                      <div key={idx} className="bg-amber-50/70 dark:bg-amber-950/20 border-l-2 border-amber-500 p-3 rounded-r-lg space-y-1">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-amber-100">
                          « {bq.quoteFr} »
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                          VO : "{bq.quoteEn}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                mod.keyQuotes.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                      <Quote className="w-3.5 h-3.5" />
                      Citations Marquantes
                    </h5>
                    <div className="space-y-2">
                      {mod.keyQuotes.map((q, idx) => (
                        <blockquote key={idx} className="text-xs sm:text-sm italic text-slate-600 dark:text-amber-200 bg-amber-50/60 dark:bg-amber-950/20 border-l-2 border-amber-400 p-2.5 rounded-r-lg">
                          « {q} »
                        </blockquote>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* Contexte Harbor */}
              {mod.harborContext && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/40 p-2.5 rounded-lg">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200">Application au cas Harbor Analytics : </strong>
                    {mod.harborContext}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* COMPOSANT 2 : LE CONTENU VISUEL */}
      <div className="space-y-6 pt-6">
        <div className="border-l-4 border-emerald-600 pl-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Composant Majeur 2</span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Le Contenu Visuel (Moments Clés, Slides & Graphismes)</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Analyse minutieuse de l'apport cognitif des slides, diagrammes et visualisations par rapport à la narration orale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {MODULES_DATA.flatMap(m => m.visualHighlights.map(vh => ({ ...vh, moduleTitle: m.titleFr }))).map((vh, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-emerald-700 transition">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold rounded-lg border border-emerald-200 dark:border-emerald-800">
                  ⏱ {vh.timestamp}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{vh.moduleTitle}</span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {vh.slideTitleFr || vh.slideTitle}
              </h4>
              <p className="text-xs text-slate-400 italic mb-3">Titre VO : {vh.slideTitle}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white block mb-1">Éléments Visuels à l'Écran</span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{vh.description}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white block mb-1">Composition & Rhétorique Graphique</span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{vh.visualComposition}</p>
                </div>
                <div className="bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5 rounded-xl border border-emerald-100/70 dark:border-emerald-800/60">
                  <span className="font-semibold text-emerald-950 dark:text-emerald-300 block mb-1">Complémentarité avec le Pitch Oral</span>
                  <p className="text-emerald-900 dark:text-emerald-200 leading-relaxed">{vh.synergyWithVoiceover}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Résumé des Référentiels */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-700 transition-colors">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Tableau Comparatif des Référentiels Analysés dans la Vidéo
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Framework</th>
                <th className="py-3 px-4">Nature</th>
                <th className="py-3 px-4">Organisme de Contrôle</th>
                <th className="py-3 px-4">Caractère Prescriptif</th>
                <th className="py-3 px-4">Nuance Cruciale Décortiquée</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {FRAMEWORKS_LIST.map((fw, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-750">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white">{fw.name}</td>
                  <td className="py-3.5 px-4"><span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">{fw.type}</span></td>
                  <td className="py-3.5 px-4 text-xs">{fw.enforcement}</td>
                  <td className="py-3.5 px-4 text-xs">{fw.prescriptiveness}</td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">{fw.keyNuance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
