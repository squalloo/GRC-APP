import React, { useState } from 'react';
import { MODULES_DATA } from '../data/videoCourseData';
import { Eye, Clock, Layout, Sparkles, Filter, Languages } from 'lucide-react';

interface SlideItem {
  moduleId: number;
  moduleName: string;
  timestamp: string;
  slideTitle: string;
  slideTitleFr: string;
  description: string;
  visualComposition: string;
  synergyWithVoiceover: string;
}

export const VisualSlidesSection: React.FC = () => {
  const allSlides: SlideItem[] = MODULES_DATA.flatMap(m =>
    m.visualHighlights.map(vh => ({
      ...vh,
      moduleId: m.id,
      moduleName: m.titleFr
    }))
  );

  const [selectedSlide, setSelectedSlide] = useState<SlideItem>(allSlides[0]);
  const [filterModule, setFilterModule] = useState<number | 'all'>('all');

  const filtered = filterModule === 'all'
    ? allSlides
    : allSlides.filter(s => s.moduleId === filterModule);

  return (
    <div className="space-y-6">
      {/* Header & Filter */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-100 dark:border-emerald-800">
            Analyse Scénographique & Supports Visuels (Traduction Française & VO)
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
            Décryptage Cognitivement Structuré des Slides de la Masterclass
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Observation fine des choix typographiques, graphiques, matrices et tableaux projetés à l'écran, avec leur traduction française explicative.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Toutes les slides analysées ({allSlides.length})</option>
            {MODULES_DATA.map(m => (
              <option key={m.id} value={m.id}>
                Module {m.id} : {m.titleFr.replace(/^Module \d+ : /, '')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Slide Interactive Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Slide List */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[720px] overflow-y-auto pr-1">
          {filtered.map((slide, idx) => {
            const isSelected = slide.slideTitle === selectedSlide.slideTitle;
            return (
              <button
                key={idx}
                onClick={() => setSelectedSlide(slide)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${
                  isSelected
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-600 ring-1 ring-emerald-500/20 shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-750'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-300 font-mono text-xs font-bold">
                  {slide.moduleId}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">{slide.timestamp}</span>
                  </div>
                  <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {slide.slideTitleFr || slide.slideTitle}
                  </h5>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                    VO : {slide.slideTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Slide Deep Dive & Mockup Representation */}
        <div className="lg:col-span-8 space-y-5">
          {/* Visual Re-creation Mockup Frame */}
          <div className="bg-[#f5f2eb] dark:bg-slate-900/90 rounded-2xl p-6 sm:p-10 border border-[#e2ded5] dark:border-slate-700 shadow-inner relative overflow-hidden transition-colors">
            <div className="flex justify-between items-center pb-4 border-b border-[#e5e1d8] dark:border-slate-800 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1b365d] dark:bg-indigo-400" />
                <span className="text-xs uppercase font-mono tracking-wider text-slate-600 dark:text-slate-400 font-bold">
                  Reproduction Fidèle du Support Visuel · Module {selectedSlide.moduleId}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-300 bg-[#eae6dc] dark:bg-slate-800 px-2.5 py-1 rounded-md border border-[#ded8cc] dark:border-slate-700">
                ⏱ {selectedSlide.timestamp}
              </span>
            </div>

            {/* Slide Graphic Mockup simulation */}
            <div className="bg-[#faf8f5] dark:bg-slate-950 rounded-xl p-6 sm:p-8 border border-[#e6e2d8] dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#1e3a8a] dark:text-indigo-400 font-bold">
                <span>{selectedSlide.moduleName.toUpperCase()}</span>
                <span className="flex items-center gap-1 text-[11px] font-normal normal-case text-slate-500">
                  <Languages className="w-3.5 h-3.5" />
                  Slide Bilingue
                </span>
              </div>

              {/* Title in French (Primary) */}
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1b2b48] dark:text-white tracking-tight">
                {selectedSlide.slideTitleFr || selectedSlide.slideTitle}
              </h2>

              {/* Original English Title Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200/60 dark:bg-slate-800/80 rounded-md text-xs text-slate-600 dark:text-slate-300 italic">
                <span className="font-mono text-[10px] font-bold uppercase not-italic text-slate-500">Titre VO :</span>
                <span>"{selectedSlide.slideTitle}"</span>
              </div>

              {/* Dynamic Mockup Body based on slide type */}
              <div className="pt-3">
                {selectedSlide.slideTitle.includes('Example Company') && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <span className="px-3.5 py-1.5 bg-white dark:bg-slate-800 rounded-full text-xs font-medium text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700">
                      80 collaborateurs (80 employees)
                    </span>
                    <span className="px-3.5 py-1.5 bg-white dark:bg-slate-800 rounded-full text-xs font-medium text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700">
                      12 ingénieurs logiciels (12 engineers)
                    </span>
                    <span className="px-3.5 py-1.5 bg-white dark:bg-slate-800 rounded-full text-xs font-medium text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700">
                      100% hébergé sur AWS (Everything on AWS)
                    </span>
                    <span className="px-3.5 py-1.5 bg-amber-100/90 dark:bg-amber-950/60 rounded-full text-xs font-semibold text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 shadow-sm">
                      2 clients dans la santé (Déclencheur d'alerte HIPAA)
                    </span>
                  </div>
                )}

                {selectedSlide.slideTitle.includes('Three things that are not risks') && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 rounded-r-lg space-y-1">
                      <span className="text-xs font-bold text-red-800 dark:text-red-400 block uppercase">✖ PAS UN RISQUE</span>
                      <strong className="text-sm text-slate-900 dark:text-white">« Hameçonnage » (Phishing)</strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">C'est une menace externe ou un vecteur d'attaque, pas une conséquence métier.</span>
                    </div>
                    <div className="p-3.5 bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 rounded-r-lg space-y-1">
                      <span className="text-xs font-bold text-red-800 dark:text-red-400 block uppercase">✖ PAS UN RISQUE</span>
                      <strong className="text-sm text-slate-900 dark:text-white">« Absence de MFA sur AWS »</strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">C'est une vulnérabilité ou une défaillance de contrôle technique.</span>
                    </div>
                    <div className="p-3.5 bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 rounded-r-lg space-y-1">
                      <span className="text-xs font-bold text-red-800 dark:text-red-400 block uppercase">✖ PAS UN RISQUE</span>
                      <strong className="text-sm text-slate-900 dark:text-white">« Vieux serveurs » (Old servers)</strong>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block">C'est une condition statique inerte ou un composant obsolète.</span>
                    </div>
                  </div>
                )}

                {selectedSlide.slideTitle.includes('Matrix') && (
                  <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 border border-slate-700">
                    <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">Grille de Décision 5x5 : Vraisemblance x Gravité</span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Gradation colorimétrique de vert (Faible 1-4) vers jaune (Moyen 5-9), orange (Élevé 10-14) et rouge vif (Critique 15-25). Ancrage obligatoire sur des seuils financiers et légaux mesurables (perte financière, sanctions CNIL/HHS, rupture de contrat).
                    </p>
                  </div>
                )}

                {!selectedSlide.slideTitle.includes('Matrix') && !selectedSlide.slideTitle.includes('Example Company') && !selectedSlide.slideTitle.includes('Three things that are not risks') && (
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed shadow-sm">
                    {selectedSlide.description}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tri-Partite Analytical Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Éléments Visuels Précis
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedSlide.description}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Layout className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Composition & Style
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedSlide.visualComposition}
              </p>
            </div>

            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 shadow-sm space-y-2 transition-colors">
              <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-300 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Complémentarité avec la Voix
              </div>
              <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                {selectedSlide.synergyWithVoiceover}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
