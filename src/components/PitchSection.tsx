import React, { useState, useEffect } from 'react';
import { MODULES_DATA, ModuleData } from '../data/videoCourseData';
import {
  Search,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  ArrowRight,
  Shield,
  Languages,
  Quote,
  CheckCircle2,
  Circle,
  Building2
} from 'lucide-react';

interface PitchSectionProps {
  completedModules?: number[];
  onToggleComplete?: (moduleId: number) => void;
  selectedModuleId?: number;
  onSelectModuleId?: (moduleId: number) => void;
  onOpenHarborAtelier?: () => void;
}

export const PitchSection: React.FC<PitchSectionProps> = ({
  completedModules = [],
  onToggleComplete,
  selectedModuleId,
  onSelectModuleId,
  onOpenHarborAtelier
}) => {
  const [internalModuleId, setInternalModuleId] = useState<number>(selectedModuleId || MODULES_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<string>('all');
  const [showBilingualQuotes, setShowBilingualQuotes] = useState<boolean>(true);

  useEffect(() => {
    if (selectedModuleId !== undefined) {
      setInternalModuleId(selectedModuleId);
    }
  }, [selectedModuleId]);

  const activeId = selectedModuleId !== undefined ? selectedModuleId : internalModuleId;
  const selectedModule = MODULES_DATA.find((m) => m.id === activeId) || MODULES_DATA[0];

  const handleSelectModule = (mod: ModuleData) => {
    if (onSelectModuleId) {
      onSelectModuleId(mod.id);
    } else {
      setInternalModuleId(mod.id);
    }
  };

  const filteredModules = MODULES_DATA.filter((mod) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      mod.titleFr.toLowerCase().includes(query) ||
      mod.titleEn.toLowerCase().includes(query) ||
      mod.pitchSummary.toLowerCase().includes(query) ||
      mod.harborMissionPhase.toLowerCase().includes(query) ||
      mod.keyArguments.some((a) => a.toLowerCase().includes(query)) ||
      mod.keyQuotes.some((q) => q.toLowerCase().includes(query)) ||
      (mod.keyQuotesBilingual &&
        mod.keyQuotesBilingual.some(
          (bq) =>
            bq.quoteEn.toLowerCase().includes(query) ||
            bq.quoteFr.toLowerCase().includes(query)
        ));

    const matchesBlock = selectedBlock === 'all' || mod.block === selectedBlock;
    return matchesSearch && matchesBlock;
  });

  const currentIdx = MODULES_DATA.findIndex((m) => m.id === selectedModule.id);
  const prevMod = currentIdx > 0 ? MODULES_DATA[currentIdx - 1] : null;
  const nextMod = currentIdx < MODULES_DATA.length - 1 ? MODULES_DATA[currentIdx + 1] : null;
  const isCompleted = completedModules.includes(selectedModule.id);

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un module, un concept ou une notion Harbor (ex: SOC 2, MFA, 5x5, Accountability...)"
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setShowBilingualQuotes(!showBilingualQuotes)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition shrink-0 whitespace-nowrap cursor-pointer ${
              showBilingualQuotes
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
            title="Afficher la formulation anglaise de référence sous la version française"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Références FR + EN</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 shrink-0 hidden sm:block" />

          {[
            { key: 'all', label: 'Tous (11)' },
            { key: 'Fondations', label: '1. Fondations' },
            { key: 'Le Travail Pratique', label: '2. Pratique Harbor' },
            { key: 'La Profession', label: '3. Carrière' }
          ].map((b) => (
            <button
              key={b.key}
              onClick={() => setSelectedBlock(b.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg shrink-0 whitespace-nowrap transition cursor-pointer ${
                selectedBlock === b.key
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Module Selector Sidebar */}
        <div className="lg:col-span-4 space-y-2 max-h-[780px] overflow-y-auto pr-1">
          {filteredModules.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
              Aucun module ne correspond à « {searchQuery} ».
            </div>
          ) : (
            filteredModules.map((mod) => {
              const isSelected = mod.id === selectedModule.id;
              const modDone = completedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => handleSelectModule(mod)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span
                        className={`font-mono font-bold ${
                          isSelected
                            ? 'text-indigo-700 dark:text-indigo-300'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {mod.stepCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.estimatedReading}</span>
                      {modDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            Validé
                          </span>
                        </>
                      )}
                    </div>
                    <h4
                      className={`text-sm font-semibold leading-snug ${
                        isSelected
                          ? 'text-indigo-950 dark:text-indigo-100'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {mod.titleFr.replace(/^Module \d+ : /, '')}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {mod.harborMissionPhase}
                    </p>
                  </div>

                  {modDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  ) : (
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-1 transition ${
                        isSelected
                          ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                          : 'text-slate-400'
                      }`}
                    />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Selected Module Detail Panel */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 transition-colors">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                  {selectedModule.block}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{selectedModule.stepCode}</span>
                <span aria-hidden="true">·</span>
                <span>Lecture estimée : {selectedModule.estimatedReading}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                {selectedModule.titleFr}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Équivalent international : <span className="italic">{selectedModule.titleEn}</span>
              </p>
            </div>

            {onToggleComplete && (
              <button
                onClick={() => onToggleComplete(selectedModule.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition shrink-0 cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Module validé</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-slate-400" />
                    <span>Marquer comme validé</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Harbor Analytics Case Fil Rouge Highlight (Prominent at the top!) */}
          {selectedModule.harborContext && (
            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 p-4 sm:p-5 rounded-xl space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-bold text-xs sm:text-sm">
                  <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Fil Rouge Harbor Analytics · {selectedModule.harborMissionPhase}</span>
                </div>
                {onOpenHarborAtelier && (
                  <button
                    onClick={onOpenHarborAtelier}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                  >
                    Ouvrir l'Atelier Harbor →
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-100 leading-relaxed">
                {selectedModule.harborContext}
              </p>
            </div>
          )}

          {/* Core Thesis */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Objectif pédagogique du module</span>
            </h4>
            <div className="bg-slate-50 dark:bg-slate-950/60 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
              {selectedModule.pitchSummary}
            </div>
          </div>

          {/* Key Arguments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Concepts essentiels & démarche méthodologique</span>
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {selectedModule.keyArguments.map((arg, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 bg-slate-50/80 dark:bg-slate-950/50 rounded-xl border border-slate-200/80 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300"
                >
                  <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-mono font-bold text-slate-600 dark:text-slate-300 shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{arg}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Principles - Bilingual Enhanced */}
          {selectedModule.keyQuotesBilingual && selectedModule.keyQuotesBilingual.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5" />
                <span>Principes clés & formulations de référence</span>
              </h4>

              <div className="space-y-3">
                {selectedModule.keyQuotesBilingual.map((bq, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 space-y-2"
                  >
                    <p className="text-slate-900 dark:text-amber-100 text-sm font-semibold leading-relaxed">
                      « {bq.quoteFr} »
                    </p>

                    {showBilingualQuotes && (
                      <div className="pt-2 border-t border-amber-200/60 dark:border-amber-900/40 text-xs space-y-1">
                        <div className="flex items-baseline gap-2 text-slate-600 dark:text-slate-400 italic">
                          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 not-italic">
                            EN
                          </span>
                          <span>"{bq.quoteEn}"</span>
                        </div>
                        {bq.contextFr && (
                          <p className="text-[11px] text-amber-800/90 dark:text-amber-300/80 font-medium pl-7">
                            Contexte : {bq.contextFr}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Takeaways */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
              À retenir pour l'exercice du métier :
            </span>
            <ul className="space-y-1.5">
              {selectedModule.takeaways.map((t, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Module Step Footer Navigation */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 flex flex-wrap items-center justify-between gap-3">
            {prevMod ? (
              <button
                onClick={() => handleSelectModule(prevMod)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Module {prevMod.id}</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5">
              {onToggleComplete && !isCompleted && (
                <button
                  onClick={() => {
                    onToggleComplete(selectedModule.id);
                    if (nextMod) handleSelectModule(nextMod);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{nextMod ? `Valider et passer au Module ${nextMod.id}` : 'Valider le dernier module'}</span>
                </button>
              )}

              {nextMod && (
                <button
                  onClick={() => handleSelectModule(nextMod)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
                >
                  <span>Module {nextMod.id}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
