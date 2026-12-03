import React, { useState } from 'react';
import { FRAMEWORKS_LIST } from '../data/videoCourseData';
import { BookOpen, ArrowRight } from 'lucide-react';

interface FrameworksComparisonProps {
  onOpenGlossary?: (termId?: string) => void;
}

export const FrameworksComparison: React.FC<FrameworksComparisonProps> = ({ onOpenGlossary }) => {
  const [activeSubTab, setActiveSubTab] = useState<'frameworks' | 'certs'>('frameworks');
  const [frameworkRegion, setFrameworkRegion] = useState<'all' | 'EU' | 'US_GLOBAL'>('all');

  const certifications = [
    {
      name: "CompTIA Security+",
      level: "Débutant / Premier emploi",
      cost: "~390 $",
      prerequisites: "Aucun diplôme formel obligatoire",
      verdict: "Recommandée #1",
      role: "Le titre le plus demandé pour franchir les filtres automatisés (ATS) des recruteurs. Contenu technique solide (réseau, cryptographie, menaces) apportant une vraie crédibilité face aux ingénieurs.",
      tagColor: "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700"
    },
    {
      name: "ISC2 Certified in Cybersecurity (CC)",
      level: "Débutant",
      cost: "Gratuit / Très économique",
      prerequisites: "Aucun",
      verdict: "Alternative économique",
      role: "Porte d'entrée idéale pour les personnes en reconversion professionnelle à budget modéré, valide le vocabulaire fondamental de sécurité.",
      tagColor: "bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-700"
    },
    {
      name: "ISC2 CGRC (ex-CAP)",
      level: "Intermédiaire",
      cost: "~599 $",
      prerequisites: "1 à 2 ans d'expérience",
      verdict: "L'alignement métier parfait",
      role: "La certification la plus directement alignée sur le quotidien du métier : cadres de gestion de risque, sélection et évaluation de contrôles de sécurité.",
      tagColor: "bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700"
    },
    {
      name: "ISACA CISA",
      level: "Avancé / Audit SI",
      cost: "~575 - 760 $",
      prerequisites: "5 ans d'expérience en audit (ou dispenses d'études)",
      verdict: "Standard d'or en audit",
      role: "Le titre de référence mondial si vous vous orientez vers l'audit des systèmes d'information, l'audit interne ou les cabinets d'audit externe (Big 4).",
      tagColor: "bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border-purple-300 dark:border-purple-700"
    },
    {
      name: "ISACA CRISC",
      level: "Avancé / Gestion des Risques",
      cost: "~575 - 760 $",
      prerequisites: "3 ans d'expérience en gestion de risque",
      verdict: "Standard d'or en risque",
      role: "Très valorisée pour les postes focalisés sur le registre des risques, l'évaluation d'impact métier et la gouvernance d'entreprise.",
      tagColor: "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700"
    },
    {
      name: "ISC2 CISSP",
      level: "Expert / Senior",
      cost: "~749 $",
      prerequisites: "5 ans d'expérience professionnelle validée",
      verdict: "À ÉVITER AU DÉBUT",
      role: "Exige 5 ans d'expérience validée. La tenter à l'entrée fait perdre des mois pour un gain d'embauche nul. C'est un objectif de milieu ou de fin de carrière.",
      tagColor: "bg-red-100 dark:bg-red-950/80 text-red-800 dark:text-red-300 border-red-300 dark:border-red-700"
    }
  ];

  const filteredFrameworks = FRAMEWORKS_LIST.filter((fw) => {
    if (frameworkRegion === 'EU') return fw.region?.includes('Union') || fw.region?.includes('Européenne');
    if (frameworkRegion === 'US_GLOBAL') return !fw.region?.includes('Union') && !fw.region?.includes('Européenne');
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-md border border-indigo-100 dark:border-indigo-800">
            Modules 3 & 10 : Référentiels, Lois UE & Certifications
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
            Guide Comparatif : Normes de Conformité & Roadmap Certifications
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Comprenez les nuances qui séparent les obligations légales des certifications de marché (SOC 2, RGPD, NIS 2, DORA, AI Act, ISO 27001).
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl shrink-0 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveSubTab('frameworks')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition ${
              activeSubTab === 'frameworks' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Référentiels & Normes ({FRAMEWORKS_LIST.length})
          </button>
          <button
            onClick={() => setActiveSubTab('certs')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition ${
              activeSubTab === 'certs' ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Roadmap Certifications ({certifications.length})
          </button>
        </div>
      </div>

      {activeSubTab === 'frameworks' ? (
        <div className="space-y-4">
          {/* Subfilter bar for frameworks */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Filtrer par juridiction :</span>
              <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
                <button
                  onClick={() => setFrameworkRegion('all')}
                  className={`px-3 py-1 rounded-md font-medium transition ${
                    frameworkRegion === 'all' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Tous ({FRAMEWORKS_LIST.length})
                </button>
                <button
                  onClick={() => setFrameworkRegion('EU')}
                  className={`px-3 py-1 rounded-md font-medium transition ${
                    frameworkRegion === 'EU' ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  🇪🇺 Europe (RGPD, NIS 2, DORA, AI Act, MDR)
                </button>
                <button
                  onClick={() => setFrameworkRegion('US_GLOBAL')}
                  className={`px-3 py-1 rounded-md font-medium transition ${
                    frameworkRegion === 'US_GLOBAL' ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-400 shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  🇺🇸 US & ISO (SOC 2, NIST, HIPAA, ISO)
                </button>
              </div>
            </div>

            {onOpenGlossary && (
              <button
                onClick={() => onOpenGlossary()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Ouvrir le Glossaire complet</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFrameworks.map((fw, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-xs space-y-4 hover:shadow-md transition flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                        <span>{fw.region}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-indigo-700 dark:text-indigo-400 font-semibold">{fw.type}</span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">{fw.name}</h4>
                    </div>

                    {onOpenGlossary && (
                      <button
                        onClick={() => onOpenGlossary((fw as any).id)}
                        className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/80 hover:bg-indigo-100 rounded-lg border border-indigo-200 dark:border-indigo-800 transition shrink-0"
                        title="Consulter la fiche détaillée dans le Glossaire"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Fiche</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <p>
                      <strong className="text-slate-900 dark:text-white">Qui l'impose / le contrôle :</strong> {fw.enforcement}
                    </p>
                    <p>
                      <strong className="text-slate-900 dark:text-white">Cible principale :</strong> {fw.focus}
                    </p>
                    <p>
                      <strong className="text-slate-900 dark:text-white">Style de prescription :</strong> {fw.prescriptiveness}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-1 mt-auto">
                  <strong className="text-indigo-950 dark:text-indigo-300 block font-semibold">La Nuance Clé enseignée dans le cours :</strong>
                  <p className="leading-relaxed">{fw.keyNuance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-xs space-y-3.5 flex flex-col justify-between transition-colors">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded border ${c.tagColor}`}>
                    {c.verdict}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{c.cost}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">{c.name}</h4>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Niveau : <strong className="text-slate-700 dark:text-slate-300">{c.level}</strong> · Prérequis : {c.prerequisites}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-700">
                  {c.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
