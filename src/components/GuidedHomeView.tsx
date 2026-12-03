import React, { useState } from 'react';
import { MODULES_DATA, COURSE_METADATA } from '../data/videoCourseData';
import { ExecutiveSummaryView } from './ExecutiveSummaryView';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  Grid,
  Layers,
  BookOpen,
  Scale,
  RotateCcw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface GuidedHomeViewProps {
  completedModules: number[];
  onStartModule: (moduleId: number) => void;
  onNavigateTab: (tab: 'modules' | 'atelier' | 'norms' | 'lexicon', subTab?: string) => void;
  onOpenPdfModal: () => void;
  onResetProgress: () => void;
}

export const GuidedHomeView: React.FC<GuidedHomeViewProps> = ({
  completedModules,
  onStartModule,
  onNavigateTab,
  onOpenPdfModal,
  onResetProgress
}) => {
  const [showFullSynthesis, setShowFullSynthesis] = useState(false);

  const nextModule =
    MODULES_DATA.find((m) => !completedModules.includes(m.id)) || MODULES_DATA[0];

  const progressPercent = Math.round((completedModules.length / MODULES_DATA.length) * 100);

  const phase1Done = [1, 2, 3].filter((id) => completedModules.includes(id)).length;
  const phase2Done = [4, 5, 6, 7, 8, 9].filter((id) => completedModules.includes(id)).length;
  const phase4Done = [10, 11].filter((id) => completedModules.includes(id)).length;

  const firstUncompletedIn = (ids: number[]) =>
    ids.find((id) => !completedModules.includes(id)) || ids[0];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* 1. Mission Briefing Hero — Harbor Analytics Fil Rouge */}
      <section className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-indigo-300 flex items-center gap-2">
                <span>Parcours guidé pas à pas</span>
                <span aria-hidden="true">·</span>
                <span>Cas d'étude fil rouge : Harbor Analytics</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                Devenez Analyste GRC en résolvant le cas concret Harbor Analytics
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Vous venez d'être recruté comme tout premier analyste GRC chez{' '}
                <strong className="text-white">Harbor Analytics</strong>. Votre mission :
                structurer la conformité en 90 jours pour débloquer le plus gros contrat client de l'entreprise — sans savoir coder.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onStartModule(nextModule.id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition cursor-pointer"
              >
                <span>
                  {completedModules.length === 0
                    ? 'Commencer le parcours (Module 1)'
                    : completedModules.length === MODULES_DATA.length
                    ? 'Revoir depuis le Module 1'
                    : `Continuer : Module ${nextModule.id}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateTab('atelier', 'simulator')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-medium border border-slate-700 transition cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Simuler le plan 90 jours Harbor</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Harbor Initial Situation Card */}
          <div className="lg:col-span-5 bg-slate-950/70 rounded-xl border border-slate-800 p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
                <span className="font-semibold text-slate-200">Dossier de mission initial</span>
                <span className="font-mono text-amber-400">Urgence commerciale</span>
              </div>

              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Entreprise</dt>
                  <dd className="text-slate-100 font-medium text-right">
                    {COURSE_METADATA.caseStudy.name} (SaaS B2B)
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Équipe & Cloud</dt>
                  <dd className="text-slate-100 font-medium text-right tabular-nums">
                    80 salariés · 12 devs · 100% AWS
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Données critiques</dt>
                  <dd className="text-amber-300 font-medium text-right">
                    2 clients santé (données ePHI / HIPAA)
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Point de blocage</dt>
                  <dd className="text-rose-300 font-medium text-right">
                    Rapport SOC 2 Type II exigé pour signer
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">État à votre arrivée :</strong> aucune politique
              écrite, aucun registre des risques, aucune cartographie des données clients.
            </div>
          </div>
        </div>
      </section>

      {/* 2. Learner Progress Strip */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-semibold text-slate-900 dark:text-white">
              Votre progression dans le programme
            </span>
            <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
              {completedModules.length} / {MODULES_DATA.length} modules validés ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {completedModules.length > 0 && (
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Réinitialiser</span>
          </button>
        )}
      </section>

      {/* 3. Guided 4-Phase Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Votre feuille de route en 4 étapes
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Suivez l'ordre chronologique ci-dessous : chaque étape fait avancer la mise en conformité d'Harbor Analytics.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Phase 1 */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Phase 01 · Fondations
                </span>
                <span className="font-mono tabular-nums">{phase1Done} / 3 modules</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Comprendre le rôle GRC et le périmètre d'audit
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Découvrez pourquoi l'analyste ne décide pas des risques, comment fonctionnent les 3 lignes de défense et pourquoi Harbor doit coupler SOC 2 Type II et HIPAA.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Modules 1 à 3
              </span>
              <button
                onClick={() => onStartModule(firstUncompletedIn([1, 2, 3]))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>{phase1Done === 3 ? 'Revoir Phase 1' : 'Ouvrir Phase 1'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  Phase 02 · Pratique terrain Harbor
                </span>
                <span className="font-mono tabular-nums">{phase2Done} / 6 modules</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Cartographier AWS, coter les risques et lancer l'audit
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Appliquez la méthode Data-First sur AWS, rédigez des scénarios en 4 blocs sur la matrice 5x5, structurez 7 politiques réalistes et encadrez les fournisseurs (TPRM).
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => onNavigateTab('atelier', 'matrix')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Matrice 5x5</span>
              </button>
              <button
                onClick={() => onStartModule(firstUncompletedIn([4, 5, 6, 7, 8, 9]))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>{phase2Done === 6 ? 'Revoir Phase 2' : 'Ouvrir Modules 4–9'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Phase 03 · Référentiels & Droit UE
                </span>
                <span>Boîte de référence</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Comparer les normes et transposer le droit européen
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Explorez les écarts entre SOC 2, ISO 27001, NIST CSF 2.0 et HIPAA, consultez les articles clés du RGPD, NIS 2, DORA et AI Act, et maîtrisez les faux-amis anglais/français.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => onNavigateTab('lexicon')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Lexique Bilingue</span>
              </button>
              <button
                onClick={() => onNavigateTab('norms')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Normes & Droit UE</span>
              </button>
            </div>
          </div>

          {/* Phase 4 */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  Phase 04 · Insertion & Dossier PDF
                </span>
                <span className="font-mono tabular-nums">{phase4Done} / 2 modules</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Préparer les entretiens et exporter son guide complet
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Choisissez vos certifications dans le bon ordre (Security+ avant CISSP), traduisez votre parcours antérieur et téléchargez l'intégralité du programme en PDF.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exporter PDF</span>
              </button>
              <button
                onClick={() => onStartModule(firstUncompletedIn([10, 11]))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>Modules 10 & 11</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quick Access to Complete Reference Dossier (Collapsible so the landing page stays focused) */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <button
          onClick={() => setShowFullSynthesis(!showFullSynthesis)}
          className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                Dossier de Synthèse Complète (Lecture continue & Export Markdown)
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Affichez les 11 modules, schémas opérationnels et tableaux comparatifs sur une seule page imprimable.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
            <span>{showFullSynthesis ? 'Masquer' : 'Afficher le dossier'}</span>
            {showFullSynthesis ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showFullSynthesis && (
          <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800">
            <ExecutiveSummaryView />
          </div>
        )}
      </section>
    </div>
  );
};
