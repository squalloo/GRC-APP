import React, { useState, useEffect } from 'react';
import { useTheme } from './context/ThemeContext';
import { GuidedHomeView } from './components/GuidedHomeView';
import { PitchSection } from './components/PitchSection';
import { VisualSlidesSection } from './components/VisualSlidesSection';
import { HarborSimulator } from './components/HarborSimulator';
import { RiskMatrixExplorer } from './components/RiskMatrixExplorer';
import { FrameworksComparison } from './components/FrameworksComparison';
import { LegalTextsView } from './components/LegalTextsView';
import { GlossaryView } from './components/GlossaryView';
import { GrcGlossaryModal } from './components/GrcGlossaryModal';
import { PdfExportModal } from './components/PdfExportModal';
import { MODULES_DATA } from './data/videoCourseData';
import {
  Shield,
  BookOpen,
  Download,
  Sun,
  Moon,
  Building2,
  Grid,
  Layout,
  Award,
  Scale,
  ChevronRight,
  Compass
} from 'lucide-react';

export type MainTabId = 'guide' | 'modules' | 'atelier' | 'norms' | 'lexicon';
export type AtelierSubTab = 'simulator' | 'matrix' | 'schemas';
export type NormsSubTab = 'frameworks' | 'legal';

interface NavItem {
  id: MainTabId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'guide', label: 'Parcours Guidé' },
  { id: 'modules', label: 'Les 11 Modules' },
  { id: 'atelier', label: 'Atelier Harbor' },
  { id: 'norms', label: 'Normes & Droit UE' },
  { id: 'lexicon', label: 'Lexique Bilingue' }
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<MainTabId>('guide');
  const [atelierSubTab, setAtelierSubTab] = useState<AtelierSubTab>('simulator');
  const [normsSubTab, setNormsSubTab] = useState<NormsSubTab>('frameworks');
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);

  const [completedModules, setCompletedModules] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('grc_completed_modules');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isGlossaryModalOpen, setIsGlossaryModalOpen] = useState(false);
  const [glossaryInitialTermId, setGlossaryInitialTermId] = useState<string | null>(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const handleToggleModuleComplete = (moduleId: number) => {
    setCompletedModules((prev) => {
      const updated = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem('grc_completed_modules', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleResetProgress = () => {
    setCompletedModules([]);
    try {
      localStorage.removeItem('grc_completed_modules');
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenGlossary = (termId?: string) => {
    if (termId) {
      setGlossaryInitialTermId(termId);
    }
    setIsGlossaryModalOpen(true);
  };

  const handleStartModule = (moduleId: number) => {
    setSelectedModuleId(moduleId);
    setActiveTab('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: MainTabId, subTab?: string) => {
    setActiveTab(tab);
    if (tab === 'atelier' && (subTab === 'simulator' || subTab === 'matrix' || subTab === 'schemas')) {
      setAtelierSubTab(subTab);
    }
    if (tab === 'norms' && (subTab === 'frameworks' || subTab === 'legal')) {
      setNormsSubTab(subTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = document.activeElement;
      const isInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlossaryModalOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsPdfModalOpen(true);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        setIsGlossaryModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  const nextModule =
    MODULES_DATA.find((m) => !completedModules.includes(m.id)) || MODULES_DATA[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line, no clutter) */}
          <button
            onClick={() => handleNavigateTab('guide')}
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shield className="w-5 h-5 text-indigo-400" />
            <span>Parcours GRC · Harbor</span>
          </button>

          {/* Zone 2: 5 Primary Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigateTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-white border-indigo-400 font-semibold'
                      : 'text-slate-400 border-transparent hover:text-white hover:border-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              title={`Basculer en mode ${theme === 'dark' ? 'clair' : 'sombre'} (Ctrl+T)`}
              aria-label="Basculer le thème"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-300" />
              )}
            </button>

            <button
              onClick={() => handleOpenGlossary()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition whitespace-nowrap shrink-0 cursor-pointer"
              title="Accès rapide au Lexique GRC (Ctrl+K)"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>Lexique</span>
            </button>

            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer"
              title="Exporter le dossier complet en PDF (Ctrl+P)"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Dossier PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Secondary Nav Strip */}
        <div className="lg:hidden border-t border-slate-800 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigateTab(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Compact Fil Rouge Context Bar (shown on inner tabs so user never feels lost) */}
        {activeTab !== 'guide' && (
          <div className="bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
              <button
                onClick={() => handleNavigateTab('guide')}
                className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Fil rouge Harbor Analytics</span>
              </button>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {completedModules.length}/{MODULES_DATA.length} modules validés
              </span>
            </div>

            <div className="flex items-center gap-2">
              {activeTab !== 'modules' && (
                <button
                  onClick={() => handleStartModule(nextModule.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white font-semibold transition cursor-pointer"
                >
                  <span>Reprendre : Module {nextModule.id}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* View 1: Parcours Guidé (Landing Hub) */}
        {activeTab === 'guide' && (
          <GuidedHomeView
            completedModules={completedModules}
            onStartModule={handleStartModule}
            onNavigateTab={handleNavigateTab}
            onOpenPdfModal={() => setIsPdfModalOpen(true)}
            onResetProgress={handleResetProgress}
          />
        )}

        {/* View 2: Les 11 Modules */}
        {activeTab === 'modules' && (
          <PitchSection
            completedModules={completedModules}
            onToggleComplete={handleToggleModuleComplete}
            selectedModuleId={selectedModuleId}
            onSelectModuleId={setSelectedModuleId}
            onOpenHarborAtelier={() => handleNavigateTab('atelier', 'simulator')}
          />
        )}

        {/* View 3: Atelier Pratique Harbor (Simulateur + Matrice 5x5 + Schémas) */}
        {activeTab === 'atelier' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Atelier Pratique : Cas d'Étude Harbor Analytics
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mettez en pratique la méthode GRC sur le scénario réel d'Harbor Analytics.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <button
                  onClick={() => setAtelierSubTab('simulator')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition cursor-pointer ${
                    atelierSubTab === 'simulator'
                      ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Plan d'action 90 jours</span>
                </button>
                <button
                  onClick={() => setAtelierSubTab('matrix')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition cursor-pointer ${
                    atelierSubTab === 'matrix'
                      ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Matrice des risques 5x5</span>
                </button>
                <button
                  onClick={() => setAtelierSubTab('schemas')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition cursor-pointer ${
                    atelierSubTab === 'schemas'
                      ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Layout className="w-3.5 h-3.5" />
                  <span>Schémas & Modèles GRC</span>
                </button>
              </div>
            </div>

            {atelierSubTab === 'simulator' && <HarborSimulator />}
            {atelierSubTab === 'matrix' && <RiskMatrixExplorer />}
            {atelierSubTab === 'schemas' && <VisualSlidesSection />}
          </div>
        )}

        {/* View 4: Normes & Droit UE */}
        {activeTab === 'norms' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Référentiels, Certifications & Droit Européen
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Comparez les standards internationaux (SOC 2, ISO 27001, NIST) et les règlements UE applicables.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setNormsSubTab('frameworks')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition cursor-pointer ${
                    normsSubTab === 'frameworks'
                      ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Normes & Certifications</span>
                </button>
                <button
                  onClick={() => setNormsSubTab('legal')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition cursor-pointer ${
                    normsSubTab === 'legal'
                      ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Textes Juridiques UE (6)</span>
                </button>
              </div>
            </div>

            {normsSubTab === 'frameworks' && (
              <FrameworksComparison onOpenGlossary={handleOpenGlossary} />
            )}
            {normsSubTab === 'legal' && (
              <LegalTextsView onOpenGlossary={handleOpenGlossary} />
            )}
          </div>
        )}

        {/* View 5: Lexique Bilingue & Glossaire */}
        {activeTab === 'lexicon' && (
          <GlossaryView onOpenDrawer={handleOpenGlossary} />
        )}
      </main>

      {/* Slide-over Drawer / Modal */}
      <GrcGlossaryModal
        isOpen={isGlossaryModalOpen}
        onClose={() => setIsGlossaryModalOpen(false)}
        initialTermId={glossaryInitialTermId}
      />

      {/* PDF Export Modal */}
      <PdfExportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />

      {/* Clean Quiet Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            Parcours Interactif <strong>De Zéro à Analyste GRC</strong> · Cas fil rouge <strong>Harbor Analytics</strong>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 dark:text-slate-300">
            <button
              onClick={() => handleNavigateTab('guide')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Parcours guidé
            </button>
            <button
              onClick={() => handleNavigateTab('norms', 'legal')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Textes Juridiques UE
            </button>
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Exporter PDF
            </button>
            <button
              onClick={toggleTheme}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              {theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
