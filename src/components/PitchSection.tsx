import React, { useState } from 'react';
import { MODULES_DATA, ModuleData } from '../data/videoCourseData';
import {
  Search,
  ChevronRight,
  Bookmark,
  ArrowRight,
  Shield,
  Languages,
  Sparkles,
  Quote,
  CheckCircle2
} from 'lucide-react';

export const PitchSection: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<ModuleData>(MODULES_DATA[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<string>('all');
  const [showBilingualQuotes, setShowBilingualQuotes] = useState<boolean>(true);

  const filteredModules = MODULES_DATA.filter((mod) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      mod.titleFr.toLowerCase().includes(query) ||
      mod.titleEn.toLowerCase().includes(query) ||
      mod.pitchSummary.toLowerCase().includes(query) ||
      mod.keyArguments.some(a => a.toLowerCase().includes(query)) ||
      mod.keyQuotes.some(q => q.toLowerCase().includes(query)) ||
      (mod.keyQuotesBilingual && mod.keyQuotesBilingual.some(bq => bq.quoteEn.toLowerCase().includes(query) || bq.quoteFr.toLowerCase().includes(query)));

    const matchesBlock = selectedBlock === 'all' || mod.block === selectedBlock;
    return matchesSearch && matchesBlock;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une notion, un argument, une citation (ex: SOC 2, MFA, 5x5, Harbor, Accountability...)"
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setShowBilingualQuotes(!showBilingualQuotes)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition shrink-0 ${
              showBilingualQuotes
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
            title="Afficher la citation originale en anglais sous la traduction française"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Mode Bilingue (FR + VO)</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 shrink-0 hidden sm:block" />

          {[
            { key: 'all', label: 'Tous les 11 modules' },
            { key: 'Fondations', label: '1. Fondations' },
            { key: 'Le Travail Pratique', label: '2. Pratique Terrain' },
            { key: 'La Profession', label: '3. Carrière & Recrutement' }
          ].map((b) => (
            <button
              key={b.key}
              onClick={() => setSelectedBlock(b.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg shrink-0 transition ${
                selectedBlock === b.key
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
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
          {filteredModules.map((mod) => {
            const isSelected = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(mod)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-600 shadow-sm ring-1 ring-indigo-500/20'
                    : 'bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-750'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      M{mod.id < 10 ? `0${mod.id}` : mod.id}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{mod.timecode}</span>
                  </div>
                  <h4 className={`text-sm font-semibold leading-snug ${isSelected ? 'text-indigo-950 dark:text-indigo-200 font-bold' : 'text-slate-800 dark:text-slate-200'}`}>
                    {mod.titleFr.replace(/^Module \d+ : /, '')}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{mod.block}</p>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition ${isSelected ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5' : 'text-slate-400'}`} />
              </button>
            );
          })}
        </div>

        {/* Selected Module Detail Panel */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-6 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-700">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300 rounded-md">
                  {selectedModule.block}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Repère temporel : {selectedModule.timecode}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2">
                {selectedModule.titleFr}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono">
                  VO Anglaise :
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                  {selectedModule.titleEn}
                </span>
              </div>
            </div>
          </div>

          {/* Core Pitch */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              L'Argument Massue & Thèse Pédagogique du Module
            </h4>
            <div className="bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-slate-900/80 dark:to-indigo-950/30 p-4 sm:p-5 rounded-xl border border-indigo-100/70 dark:border-indigo-900/40 text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
              {selectedModule.pitchSummary}
            </div>
          </div>

          {/* Key Arguments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Plan Logique & Points d'Appui Développés à l'Oral
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {selectedModule.keyArguments.map((arg, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 bg-slate-50/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/60 dark:border-slate-700/80 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{arg}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Quotes - Bilingual Enhanced */}
          {selectedModule.keyQuotesBilingual && selectedModule.keyQuotesBilingual.length > 0 ? (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5" />
                  Formulations Marquantes & Punchlines du Formateur (Version Française & VO)
                </h4>
              </div>

              <div className="space-y-3">
                {selectedModule.keyQuotesBilingual.map((bq, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/20 border-l-4 border-amber-500 dark:border-amber-400 space-y-2"
                  >
                    {/* French translation (Primary) */}
                    <div className="flex items-start gap-2">
                      <p className="text-slate-900 dark:text-amber-100 text-sm font-semibold leading-relaxed">
                        « {bq.quoteFr} »
                      </p>
                    </div>

                    {/* Original VO and commentary */}
                    {showBilingualQuotes && (
                      <div className="pt-1.5 border-t border-amber-200/60 dark:border-amber-900/40 text-xs space-y-1">
                        <div className="flex items-baseline gap-2 text-slate-600 dark:text-slate-400 italic">
                          <span className="font-mono text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-200/60 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 not-italic">
                            VO
                          </span>
                          <span>"{bq.quoteEn}"</span>
                        </div>
                        {bq.contextFr && (
                          <p className="text-[11px] text-amber-800/90 dark:text-amber-300/80 font-medium pl-6">
                            💡 Contexte : {bq.contextFr}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            selectedModule.keyQuotes.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Formulations Marquantes & Citations Clés
                </h4>
                <div className="space-y-2.5">
                  {selectedModule.keyQuotes.map((q, idx) => (
                    <blockquote
                      key={idx}
                      className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border-l-4 border-amber-500 dark:border-amber-400 text-slate-800 dark:text-amber-200 text-sm italic leading-relaxed"
                    >
                      « {q} »
                    </blockquote>
                  ))}
                </div>
              </div>
            )
          )}

          {/* Harbor Analytics Case Practical Tie-in */}
          {selectedModule.harborContext && (
            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 p-4 sm:p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-bold text-sm">
                <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Impact Direct sur le Cas d'Étude Harbor Analytics
              </div>
              <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 leading-relaxed">
                {selectedModule.harborContext}
              </p>
            </div>
          )}

          {/* Takeaways */}
          <div className="border-t border-slate-100 dark:border-slate-700 pt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">À retenir pour l'exercice du métier :</span>
            {selectedModule.takeaways.map((t, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
