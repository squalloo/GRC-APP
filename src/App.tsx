import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from './context/ThemeContext';
import { ExecutiveSummaryView } from './components/ExecutiveSummaryView';
import { PitchSection } from './components/PitchSection';
import { VisualSlidesSection } from './components/VisualSlidesSection';
import { HarborSimulator } from './components/HarborSimulator';
import { RiskMatrixExplorer } from './components/RiskMatrixExplorer';
import { FrameworksComparison } from './components/FrameworksComparison';
import { LegalTextsView } from './components/LegalTextsView';
import { GlossaryView } from './components/GlossaryView';
import { GrcGlossaryModal } from './components/GrcGlossaryModal';
import { PdfExportModal } from './components/PdfExportModal';
import { COURSE_METADATA } from './data/videoCourseData';
import { GLOSSARY_TERMS } from './data/glossaryData';
import { LEGAL_FRAMEWORKS } from './data/legalTextsData';
import {
  FileText,
  MessageSquareQuote,
  Eye,
  Building2,
  Grid,
  Award,
  Shield,
  BookOpen,
  Search,
  Sparkles,
  Command,
  Download,
  Scale,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Menu,
  ChevronDown,
  Layers,
  Compass,
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';

export type TabId =
  | 'summary'
  | 'pitch'
  | 'visuals'
  | 'harbor'
  | 'matrix'
  | 'frameworks'
  | 'legal'
  | 'glossary';

interface TabItem {
  id: TabId;
  label: string;
  shortLabel: string;
  category: 'masterclass' | 'practical' | 'legal-frameworks';
  categoryLabel: string;
  icon: any;
  description: string;
}

const TABS: TabItem[] = [
  {
    id: 'summary',
    label: 'Compte-Rendu Intégral',
    shortLabel: 'Compte-Rendu',
    category: 'masterclass',
    categoryLabel: 'Masterclass',
    icon: FileText,
    description: 'Synthèse d\'expert et plan global de la vidéo de 1h50'
  },
  {
    id: 'pitch',
    label: '1. Le Pitch Oral (11 Modules)',
    shortLabel: 'Pitch Oral',
    category: 'masterclass',
    categoryLabel: 'Masterclass',
    icon: MessageSquareQuote,
    description: 'Transcription logique des arguments et citations clés'
  },
  {
    id: 'visuals',
    label: '2. Le Contenu Visuel (Slides)',
    shortLabel: 'Slides Annotées',
    category: 'masterclass',
    categoryLabel: 'Masterclass',
    icon: Eye,
    description: 'Analyse scénographique des diapositives de cours'
  },
  {
    id: 'harbor',
    label: 'Cas Pratique : Harbor',
    shortLabel: 'Cas Harbor',
    category: 'practical',
    categoryLabel: 'Cas Pratique',
    icon: Building2,
    description: 'Simulation en 5 étapes du déblocage du contrat SaaS'
  },
  {
    id: 'matrix',
    label: 'Matrice 5x5 des Risques',
    shortLabel: 'Matrice 5x5',
    category: 'practical',
    categoryLabel: 'Cas Pratique',
    icon: Grid,
    description: 'Calculateur inhérent/résiduel et méthode en 4 slots'
  },
  {
    id: 'frameworks',
    label: 'Normes & Certifications',
    shortLabel: 'Normes & Certifs',
    category: 'legal-frameworks',
    categoryLabel: 'Normes & Droit',
    icon: Award,
    description: 'SOC 2, NIST CSF, ISO 27001 et roadmap des certifications'
  },
  {
    id: 'legal',
    label: `🇪🇺 Textes Juridiques UE (${LEGAL_FRAMEWORKS.length})`,
    shortLabel: 'Textes UE',
    category: 'legal-frameworks',
    categoryLabel: 'Normes & Droit',
    icon: Scale,
    description: 'RGPD, NIS 2, DORA, AI ACT, EU MDR et CRA'
  },
  {
    id: 'glossary',
    label: `Lexique Bilingue & Glossaire (${GLOSSARY_TERMS.length})`,
    shortLabel: 'Lexique & Glossaire',
    category: 'legal-frameworks',
    categoryLabel: 'Normes & Droit',
    icon: BookOpen,
    description: 'Lexique bilingue Anglais ⇄ Français, 20 référentiels et rôles métier'
  }
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabId>('summary');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'masterclass' | 'practical' | 'legal-frameworks'>('all');
  const [isGlossaryModalOpen, setIsGlossaryModalOpen] = useState(false);
  const [glossaryInitialTermId, setGlossaryInitialTermId] = useState<string | null>(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isQuickNavOpen, setIsQuickNavOpen] = useState(false);

  const handleOpenGlossary = (termId?: string) => {
    if (termId) {
      setGlossaryInitialTermId(termId);
    }
    setIsGlossaryModalOpen(true);
  };

  const handleOpenPdfModal = () => {
    setIsPdfModalOpen(true);
  };

  // Keyboard shortcut Ctrl+K / Ctrl+P / Ctrl+T / Arrow Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input or textarea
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

  // Current tab index and navigation helpers
  const currentTabIndex = useMemo(() => {
    return TABS.findIndex((t) => t.id === activeTab);
  }, [activeTab]);

  const currentTab = useMemo(() => {
    return TABS[currentTabIndex] || TABS[0];
  }, [currentTabIndex]);

  const prevTab = useMemo(() => {
    if (currentTabIndex > 0) return TABS[currentTabIndex - 1];
    return null;
  }, [currentTabIndex]);

  const nextTab = useMemo(() => {
    if (currentTabIndex < TABS.length - 1) return TABS[currentTabIndex + 1];
    return null;
  }, [currentTabIndex]);

  const visibleTabs = useMemo(() => {
    if (categoryFilter === 'all') return TABS;
    return TABS.filter((t) => t.category === categoryFilter);
  }, [categoryFilter]);

  const navigateToTab = (id: TabId) => {
    setActiveTab(id);
    setIsQuickNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      {/* Top Brand & Controls Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md bg-slate-900/95 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-600/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  GRC Masterclass : De Zéro à Analyste GRC
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  1h50 Analysée
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Compte-Rendu d'Expert · Décryptage Visuel & Juridique · Cas Harbor Analytics
              </p>
            </div>
          </div>

          {/* Action Tools & Theme Selector */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Theme Toggle Selector (Clair / Sombre) */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-medium border border-slate-700 transition cursor-pointer shadow-xs"
              title={`Basculer en mode ${theme === 'dark' ? 'clair' : 'sombre'} (Raccourci: Ctrl+T)`}
              aria-label="Basculer le thème"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Mode Clair</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-300" />
                  <span className="hidden sm:inline">Mode Sombre</span>
                </>
              )}
              <kbd className="hidden lg:inline text-[9px] font-mono text-slate-400 bg-slate-900/60 px-1 py-0.5 rounded">
                Ctrl+T
              </kbd>
            </button>

            {/* Quick Access PDF Export Button */}
            <button
              onClick={handleOpenPdfModal}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs transition border border-emerald-400/40 cursor-pointer"
              title="Générer et télécharger le dossier complet en PDF (Raccourci: Ctrl+P)"
            >
              <Download className="w-3.5 h-3.5 text-emerald-100" />
              <span>Dossier PDF</span>
              <span className="hidden md:inline text-[10px] bg-emerald-700/80 text-emerald-100 px-1 rounded font-mono">
                Hors-Ligne
              </span>
            </button>

            {/* Quick Access Glossary Trigger Button */}
            <button
              onClick={() => handleOpenGlossary()}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-xs transition border border-indigo-400/40 cursor-pointer"
              title="Ouvrir le panneau Glossaire GRC (Raccourci: Ctrl+K ou /)"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-100" />
              <span>Glossaire GRC</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 bg-indigo-700/80 text-indigo-200 text-[10px] px-1.5 py-0.5 rounded font-mono">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>

        {/* Enhanced Category Bar & Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 py-2">
          {/* Sub-bar with Category Filtering & Quick Menu */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pb-2 text-xs">
            {/* Category Cluster Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] sm:text-xs">
              <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1 shrink-0">
                <SlidersHorizontal className="w-3 h-3 text-slate-400" />
                <span>Afficher :</span>
              </span>
              <button
                onClick={() => setCategoryFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-medium transition shrink-0 cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                Toutes les rubriques (8)
              </button>
              <button
                onClick={() => setCategoryFilter('masterclass')}
                className={`px-2.5 py-1 rounded-lg font-medium transition shrink-0 cursor-pointer ${
                  categoryFilter === 'masterclass'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                🎓 Masterclass & Pitch (3)
              </button>
              <button
                onClick={() => setCategoryFilter('practical')}
                className={`px-2.5 py-1 rounded-lg font-medium transition shrink-0 cursor-pointer ${
                  categoryFilter === 'practical'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                💼 Cas Pratique & Risques (2)
              </button>
              <button
                onClick={() => setCategoryFilter('legal-frameworks')}
                className={`px-2.5 py-1 rounded-lg font-medium transition shrink-0 cursor-pointer ${
                  categoryFilter === 'legal-frameworks'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                ⚖️ Normes & Textes UE (3)
              </button>
            </div>

            {/* Quick Menu Selector Dropdown */}
            <div className="relative shrink-0 flex items-center gap-2">
              <button
                onClick={() => setIsQuickNavOpen(!isQuickNavOpen)}
                className="flex items-center gap-2 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium border border-slate-700 transition cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden sm:inline">Aller directement à :</span>
                <span className="font-bold text-white truncate max-w-[130px]">
                  {currentTab.shortLabel}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isQuickNavOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-72 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150 divide-y divide-slate-800"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="p-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Sauter directement à une section
                  </div>
                  <div className="py-1 space-y-1">
                    {TABS.map((tab, idx) => {
                      const Icon = tab.icon;
                      const isCurrent = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => navigateToTab(tab.id)}
                          className={`w-full flex items-start gap-2.5 p-2 rounded-xl text-left transition cursor-pointer ${
                            isCurrent
                              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                            {idx + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold truncate">{tab.label}</div>
                            <div className="text-[10px] text-slate-400 truncate">{tab.description}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Tab Links */}
          <nav className="flex space-x-1.5 overflow-x-auto pb-1 text-xs sm:text-sm font-medium scrollbar-thin">
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigateToTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl transition shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm font-bold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Contextual Stepper & Breadcrumb Bar for Intuitive Sequential Reading */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Section {currentTabIndex + 1} sur {TABS.length}</span>
            <span>·</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
              {currentTab.categoryLabel}
            </span>
            <span>·</span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{currentTab.label}</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            {prevTab ? (
              <button
                onClick={() => navigateToTab(prevTab.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                title={`Aller à : ${prevTab.label}`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Précédent : {prevTab.shortLabel}</span>
              </button>
            ) : (
              <div />
            )}

            {nextTab && (
              <button
                onClick={() => navigateToTab(nextTab.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer shadow-xs"
                title={`Aller à : ${nextTab.label}`}
              >
                <span>Suivant : {nextTab.shortLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Tab Views */}
        {activeTab === 'summary' && <ExecutiveSummaryView />}
        {activeTab === 'pitch' && <PitchSection />}
        {activeTab === 'visuals' && <VisualSlidesSection />}
        {activeTab === 'harbor' && <HarborSimulator />}
        {activeTab === 'matrix' && <RiskMatrixExplorer />}
        {activeTab === 'frameworks' && <FrameworksComparison onOpenGlossary={handleOpenGlossary} />}
        {activeTab === 'legal' && <LegalTextsView onOpenGlossary={handleOpenGlossary} />}
        {activeTab === 'glossary' && <GlossaryView onOpenDrawer={handleOpenGlossary} />}

        {/* Bottom Sequential Navigator */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
          <div>
            <div className="text-xs text-slate-400">Progression dans la Masterclass :</div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {currentTab.label} ({currentTabIndex + 1} / {TABS.length})
            </div>
          </div>

          <div className="flex items-center gap-3">
            {prevTab && (
              <button
                onClick={() => navigateToTab(prevTab.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{prevTab.shortLabel}</span>
              </button>
            )}

            {nextTab && (
              <button
                onClick={() => navigateToTab(nextTab.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition cursor-pointer"
              >
                <span>Continuer : {nextTab.shortLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Floating Action Button for the Glossary and PDF */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-2.5 items-end">
        <button
          onClick={handleOpenPdfModal}
          className="flex items-center gap-2 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl shadow-lg hover:shadow-xl border border-emerald-500/50 transition transform hover:-translate-y-0.5 cursor-pointer text-xs font-bold"
          title="Générer & Télécharger le Dossier PDF complet (Ctrl+P)"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Télécharger PDF</span>
        </button>

        <button
          onClick={() => handleOpenGlossary()}
          className="flex items-center gap-2.5 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl shadow-xl hover:shadow-2xl border border-slate-700 transition transform hover:-translate-y-0.5 cursor-pointer group"
          title="Ouvrir le panneau latéral Glossaire GRC (Ctrl+K)"
        >
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white group-hover:bg-indigo-500 transition">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
              <span>Glossaire GRC</span>
              <span className="text-[10px] font-mono px-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Ctrl+K
              </span>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              SOC 2, NIST, RGPD, NIS 2, DORA...
            </div>
          </div>
        </button>
      </div>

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

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            Synthèse d'expert et analyse exhaustive de la vidéo <strong>"From Zero to GRC Analyst"</strong> (1h50m20s).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
            <button
              onClick={() => navigateToTab('legal')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition underline decoration-dotted font-semibold text-blue-600 dark:text-blue-400"
            >
              🇪🇺 Textes Juridiques UE
            </button>
            <span>•</span>
            <button
              onClick={handleOpenPdfModal}
              className="hover:text-emerald-700 dark:hover:text-emerald-400 transition underline decoration-dotted font-semibold text-emerald-600 dark:text-emerald-400"
            >
              Télécharger PDF
            </button>
            <span>•</span>
            <button
              onClick={toggleTheme}
              className="hover:text-amber-500 transition underline decoration-dotted font-semibold"
            >
              {theme === 'dark' ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
