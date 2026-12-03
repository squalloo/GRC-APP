import React, { useState } from 'react';
import { MODULES_DATA } from '../data/videoCourseData';
import { Eye, Layout, Building2, Filter, Languages } from 'lucide-react';

interface SchemaItem {
  moduleId: number;
  moduleName: string;
  categoryLabel: string;
  slideTitle: string;
  slideTitleFr: string;
  description: string;
  visualComposition: string;
  practicalTakeaway: string;
}

export const VisualSlidesSection: React.FC = () => {
  const allSchemas: SchemaItem[] = MODULES_DATA.flatMap((m) =>
    m.visualHighlights.map((vh) => ({
      ...vh,
      moduleId: m.id,
      moduleName: m.titleFr
    }))
  );

  const [selectedSchema, setSelectedSchema] = useState<SchemaItem>(allSchemas[0]);
  const [filterModule, setFilterModule] = useState<number | 'all'>('all');

  const filtered =
    filterModule === 'all'
      ? allSchemas
      : allSchemas.filter((s) => s.moduleId === filterModule);

  return (
    <div className="space-y-6">
      {/* Header & Filter */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
        <div>
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Modèles & Schémas Opérationnels GRC
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Grilles de Travail et Schémas de Décision Harbor Analytics
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Consultez les modèles visuels de référence utilisés tout au long de la mise en conformité d'Harbor (inventaire, pyramide documentaire, matrice, TPRM).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterModule}
            onChange={(e) =>
              setFilterModule(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tous les schémas ({allSchemas.length})</option>
            {MODULES_DATA.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.id} : {m.titleFr.replace(/^Module \d+ : /, '')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Schema Interactive Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schema List */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[720px] overflow-y-auto pr-1">
          {filtered.map((schema, idx) => {
            const isSelected = schema.slideTitle === selectedSchema.slideTitle;
            return (
              <button
                key={idx}
                onClick={() => setSelectedSchema(schema)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-300 font-mono text-xs font-bold tabular-nums">
                  M{schema.moduleId}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    {schema.categoryLabel}
                  </div>
                  <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {schema.slideTitleFr || schema.slideTitle}
                  </h5>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                    EN : {schema.slideTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Schema Deep Dive */}
        <div className="lg:col-span-8 space-y-5">
          {/* Visual Representation Frame */}
          <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-5 transition-colors">
            <div className="flex flex-wrap justify-between items-center gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 text-xs">
              <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                Modèle opérationnel · Module {selectedSchema.moduleId}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {selectedSchema.categoryLabel}
              </span>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs text-indigo-700 dark:text-indigo-400 font-semibold">
                <span>{selectedSchema.moduleName}</span>
                <span className="flex items-center gap-1 text-[11px] font-normal text-slate-500 dark:text-slate-400">
                  <Languages className="w-3.5 h-3.5" />
                  Référence FR / EN
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
                {selectedSchema.slideTitleFr || selectedSchema.slideTitle}
              </h2>

              <div className="text-xs text-slate-500 dark:text-slate-400 italic">
                Intitulé international : « {selectedSchema.slideTitle} »
              </div>

              {/* Dynamic Visual Representation */}
              <div className="pt-2">
                {selectedSchema.slideTitle.includes('Example Company') ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 block">Taille & Équipe</span>
                      <strong className="text-slate-900 dark:text-white text-sm">
                        80 collaborateurs · 12 ingénieurs
                      </strong>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 block">Infrastructure</span>
                      <strong className="text-slate-900 dark:text-white text-sm">
                        100% hébergé sur AWS
                      </strong>
                    </div>
                    <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800 text-xs">
                      <span className="text-amber-700 dark:text-amber-300 block">Exposition légale</span>
                      <strong className="text-amber-950 dark:text-amber-100 text-sm">
                        2 clients santé (données ePHI / HIPAA)
                      </strong>
                    </div>
                    <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-800 text-xs">
                      <span className="text-rose-700 dark:text-rose-300 block">Blocage commercial</span>
                      <strong className="text-rose-950 dark:text-rose-100 text-sm">
                        Contrat stratégique en attente de SOC 2 Type II
                      </strong>
                    </div>
                  </div>
                ) : selectedSchema.slideTitle.includes('Three things that are not risks') ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl space-y-1">
                      <span className="text-xs font-bold text-rose-800 dark:text-rose-400 block">
                        ✖ PAS UN RISQUE
                      </span>
                      <strong className="text-sm text-slate-900 dark:text-white block">
                        « Hameçonnage »
                      </strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">
                        C'est une menace externe, pas une conséquence métier.
                      </span>
                    </div>
                    <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl space-y-1">
                      <span className="text-xs font-bold text-rose-800 dark:text-rose-400 block">
                        ✖ PAS UN RISQUE
                      </span>
                      <strong className="text-sm text-slate-900 dark:text-white block">
                        « Absence de MFA AWS »
                      </strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">
                        C'est une vulnérabilité technique à exploiter.
                      </span>
                    </div>
                    <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl space-y-1">
                      <span className="text-xs font-bold text-rose-800 dark:text-rose-400 block">
                        ✖ PAS UN RISQUE
                      </span>
                      <strong className="text-sm text-slate-900 dark:text-white block">
                        « Vieux serveurs »
                      </strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">
                        C'est une condition statique inerte.
                      </span>
                    </div>
                  </div>
                ) : selectedSchema.slideTitle.includes('Matrix') ? (
                  <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 border border-slate-800">
                    <span className="text-xs text-amber-400 font-bold block">
                      Grille de Décision 5x5 : Vraisemblance × Gravité métier
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Gradation en 4 seuils : Faible (1-4), Moyen (5-9), Élevé (10-14) et Critique (15-25). Ancrage obligatoire sur des critères mesurables (perte financière, durée d'arrêt, notification légale).
                    </p>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedSchema.description}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tri-Partite Analytical Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Contenu du modèle</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedSchema.description}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Layout className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Structure & Lecture</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedSchema.visualComposition}
              </p>
            </div>

            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-300 font-bold text-sm">
                <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Application chez Harbor</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                {selectedSchema.practicalTakeaway}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
