import React, { useState } from 'react';
import { COURSE_METADATA, HARBOR_STEPS } from '../data/videoCourseData';
import { CheckCircle2, Building2, FileText, Lock, Database, AlertTriangle } from 'lucide-react';

export const HarborSimulator: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [Database, Lock, AlertTriangle, FileText, CheckCircle2];

  const steps = HARBOR_STEPS.map((st, idx) => ({
    ...st,
    icon: stepIcons[idx] || CheckCircle2
  }));

  return (
    <div className="space-y-6">
      {/* Intro Card */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <span className="text-xs uppercase font-bold tracking-widest text-indigo-300">
              Cas d'Application Fil Rouge
            </span>
          </div>
          <h3 className="text-2xl font-bold">Harbor Analytics : Sauvetage du Contrat en 90 Jours</h3>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            Revivez pas à pas la méthodologie exacte enseignée dans le cours pour transformer une startup en désordre documentaire en une organisation auditable et conforme.
          </p>
        </div>
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-xs space-y-1.5 shrink-0">
          <div><strong className="text-slate-400">Entreprise :</strong> Harbor Analytics</div>
          <div><strong className="text-slate-400">Effectif :</strong> 80 personnes (12 devs)</div>
          <div><strong className="text-slate-400">Infra :</strong> 100% sur le cloud AWS</div>
          <div><strong className="text-amber-400">Exigence prospect :</strong> SOC 2 Type II</div>
        </div>
      </div>

      {/* Stepper Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {steps.map((s, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          const Icon = s.icon;
          return (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3.5 rounded-xl border text-left transition relative flex flex-col justify-between gap-3 ${
                isCurrent
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-600/30'
                  : isDone
                  ? 'bg-white dark:bg-slate-800 border-emerald-300 dark:border-emerald-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-50/40'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <div className="flex justify-between items-center w-full">
                <span className={`text-[11px] font-mono font-bold ${isCurrent ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {s.dayRange}
                </span>
                <Icon className={`w-4 h-4 ${isCurrent ? 'text-white' : isDone ? 'text-emerald-500' : 'text-slate-400'}`} />
              </div>
              <span className={`text-xs font-bold line-clamp-2 leading-tight ${isCurrent ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
                {s.title.split(' : ')[1] || s.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-6 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-md">
              {steps[activeStep].dayRange}
            </span>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{steps[activeStep].title}</h4>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-700 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Objectif Stratégique</span>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{steps[activeStep].objective}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-700 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Actions Concrètes Menées</span>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{steps[activeStep].action}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-amber-50/70 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200/70 dark:border-amber-800/60 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">Constat Clé sur le Terrain</span>
              <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">{steps[activeStep].finding}</p>
            </div>
            <div className="bg-emerald-50/80 dark:bg-emerald-950/30 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">Livrable Formel Produit</span>
              <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">{steps[activeStep].deliverable}</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            ← Étape Précédente
          </button>
          <span className="text-xs text-slate-400 font-medium">
            Étape {activeStep + 1} sur {steps.length}
          </span>
          <button
            onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
            disabled={activeStep === steps.length - 1}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-500 shadow-sm"
          >
            Étape Suivante →
          </button>
        </div>
      </div>
    </div>
  );
};
