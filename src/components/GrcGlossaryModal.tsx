import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  GLOSSARY_TERMS,
  GLOSSARY_CATEGORIES,
  GlossaryTerm
} from '../data/glossaryData';
import {
  BILINGUAL_TERMS,
  BILINGUAL_CATEGORIES,
  BilingualTerm
} from '../data/bilingualTerminologyData';
import {
  Search,
  X,
  BookOpen,
  Shield,
  ShieldCheck,
  Scale,
  FileText,
  Check,
  Copy,
  Bookmark,
  Globe,
  Building2,
  AlertTriangle,
  ChevronRight,
  Cpu,
  Stethoscope,
  Landmark,
  Maximize2,
  Minimize2,
  Languages,
  Filter
} from 'lucide-react';

interface GrcGlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTermId?: string | null;
}

export const GrcGlossaryModal: React.FC<GrcGlossaryModalProps> = ({
  isOpen,
  onClose,
  initialTermId
}) => {
  const [modalMode, setModalMode] = useState<'bilingual' | 'frameworks'>('bilingual');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Frameworks mode states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>('all');
  const [selectedTermId, setSelectedTermId] = useState<string>(
    initialTermId || GLOSSARY_TERMS[0].id
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('grc_glossary_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Bilingual mode states
  const [selectedBilingualCategory, setSelectedBilingualCategory] = useState<string>('all');
  const [selectedBilingualId, setSelectedBilingualId] = useState<string>(BILINGUAL_TERMS[0].id);

  const [isFullWidth, setIsFullWidth] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);

  // Sync initialTermId if changed
  useEffect(() => {
    if (initialTermId) {
      const isFramework = GLOSSARY_TERMS.some(t => t.id === initialTermId);
      if (isFramework) {
        setModalMode('frameworks');
        setSelectedTermId(initialTermId);
      } else {
        const isBilingual = BILINGUAL_TERMS.some(t => t.id === initialTermId);
        if (isBilingual) {
          setModalMode('bilingual');
          setSelectedBilingualId(initialTermId);
        }
      }
      setShowBookmarksOnly(false);
    }
  }, [initialTermId]);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle keyboard shortcut Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Bookmark toggle
  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setBookmarkedIds((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem('grc_glossary_bookmarks', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });
  };

  // Copy framework definition
  const handleCopyDefinition = (term: GlossaryTerm) => {
    const textToCopy = `[RÉFÉRENTIEL GRC] ${term.term} (${term.fullNameEn})
Traduction : ${term.fullNameFr}
Catégorie : ${term.categoryLabel} | Statut : ${term.legalStatus} | Juridiction : ${term.jurisdiction}

DÉFINITION OPÉRATIONNELLE :
${term.fullDefinition}

RÔLE DE L'ANALYSTE GRC :
${term.grcAnalystRole}

IMPACTS & SANCTIONS :
${term.sanctionsOrImpact}

EXEMPLE CONCRET :
${term.concreteExample}
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopiedId(term.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Copy bilingual definition
  const handleCopyBilingual = (bt: BilingualTerm) => {
    const textToCopy = `[TERMINOLOGIE GRC BILINGUE] ${bt.termFr} (${bt.termEn})
Catégorie : ${bt.categoryLabel} | Source : ${bt.officialSource || 'Standard'}

DÉFINITION EN FRANÇAIS :
${bt.definitionFr}

PIÈGE DE TRADUCTION / FAUX-AMI :
${bt.translationTrapFr}

EN PRATIQUE :
${bt.practicalUsageFr}
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopiedId(bt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered framework terms
  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((term) => {
      if (showBookmarksOnly && !bookmarkedIds.includes(term.id)) {
        return false;
      }

      if (selectedCategory !== 'all' && term.category !== selectedCategory) {
        return false;
      }

      if (selectedJurisdiction !== 'all') {
        if (selectedJurisdiction === 'EU' && !term.jurisdiction.includes('UE') && !term.jurisdiction.includes('France')) {
          return false;
        }
        if (selectedJurisdiction === 'US' && !term.jurisdiction.includes('US')) {
          return false;
        }
        if (selectedJurisdiction === 'Int' && !term.jurisdiction.includes('International') && !term.jurisdiction.includes('Transversal')) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesAcronym = term.acronym.toLowerCase().includes(query);
        const matchesTerm = term.term.toLowerCase().includes(query);
        const matchesFullName = term.fullNameEn.toLowerCase().includes(query) || term.fullNameFr.toLowerCase().includes(query);
        const matchesSummary = term.shortSummary.toLowerCase().includes(query);
        const matchesDefinition = term.fullDefinition.toLowerCase().includes(query);
        const matchesRole = term.grcAnalystRole.toLowerCase().includes(query);
        const matchesTags = term.tags.some(tag => tag.toLowerCase().includes(query));

        return matchesAcronym || matchesTerm || matchesFullName || matchesSummary || matchesDefinition || matchesRole || matchesTags;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedJurisdiction, showBookmarksOnly, bookmarkedIds]);

  // Filtered bilingual terms
  const filteredBilingual = useMemo(() => {
    return BILINGUAL_TERMS.filter((bt) => {
      if (selectedBilingualCategory !== 'all' && bt.category !== selectedBilingualCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesEn = bt.termEn.toLowerCase().includes(query);
        const matchesFr = bt.termFr.toLowerCase().includes(query);
        const matchesAcronym =
          (bt.acronymEn && bt.acronymEn.toLowerCase().includes(query)) ||
          (bt.acronymFr && bt.acronymFr.toLowerCase().includes(query));
        const matchesDef = bt.definitionFr.toLowerCase().includes(query);
        const matchesTrap = bt.translationTrapFr.toLowerCase().includes(query);

        return matchesEn || matchesFr || matchesAcronym || matchesDef || matchesTrap;
      }

      return true;
    });
  }, [searchQuery, selectedBilingualCategory]);

  // Selected framework term object
  const currentSelectedTerm = useMemo(() => {
    const found = GLOSSARY_TERMS.find((t) => t.id === selectedTermId);
    if (found) return found;
    return filteredTerms[0] || GLOSSARY_TERMS[0];
  }, [selectedTermId, filteredTerms]);

  // Selected bilingual term object
  const currentSelectedBilingual = useMemo(() => {
    const found = BILINGUAL_TERMS.find((t) => t.id === selectedBilingualId);
    if (found) return found;
    return filteredBilingual[0] || BILINGUAL_TERMS[0];
  }, [selectedBilingualId, filteredBilingual]);

  const handleJumpToTerm = (termId: string) => {
    setSelectedTermId(termId);
    setSearchQuery('');
    setShowBookmarksOnly(false);
    setSelectedCategory('all');
    setSelectedJurisdiction('all');

    if (detailPanelRef.current) {
      detailPanelRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getIcon = (type?: string) => {
    switch (type) {
      case 'medical':
        return <Stethoscope className="w-4 h-4 text-emerald-600" />;
      case 'cpu':
        return <Cpu className="w-4 h-4 text-purple-600" />;
      case 'bank':
        return <Landmark className="w-4 h-4 text-amber-600" />;
      case 'scale':
        return <Scale className="w-4 h-4 text-blue-600" />;
      case 'globe':
        return <Globe className="w-4 h-4 text-teal-600" />;
      case 'file':
        return <FileText className="w-4 h-4 text-indigo-600" />;
      case 'shield':
      default:
        return <ShieldCheck className="w-4 h-4 text-indigo-600" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm flex justify-end transition-opacity animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer / Modal Container */}
      <div
        className={`relative z-10 bg-slate-50 dark:bg-slate-900 h-full shadow-2xl flex flex-col transition-all duration-300 ease-out border-l border-slate-200 dark:border-slate-800 ${
          isFullWidth ? 'w-full' : 'w-full lg:w-[1100px] xl:w-[1240px]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-tight">
                  Glossaire & Guide Terminologique GRC
                </h2>
                <span className="text-[11px] font-medium text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded-full">
                  Version Française Corrigée
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Lexique bilingue Anglais ⇄ Français, normes européennes (RGPD, NIS 2, DORA, AI Act) et standards US (SOC 2, NIST, BAA)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullWidth(!isFullWidth)}
              title={isFullWidth ? "Mode panneau latéral" : "Mode plein écran"}
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              {isFullWidth ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              title="Fermer (Échap)"
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-Mode Switcher */}
        <div className="bg-slate-100 dark:bg-slate-950 px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => {
                setModalMode('bilingual');
                setSearchQuery('');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                modalMode === 'bilingual'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>Lexique Bilingue (Anglais ⇄ Français)</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white">
                {BILINGUAL_TERMS.length}
              </span>
            </button>

            <button
              onClick={() => {
                setModalMode('frameworks');
                setSearchQuery('');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                modalMode === 'frameworks'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Normes & Lois Majeures</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white">
                {GLOSSARY_TERMS.length}
              </span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500 hidden sm:inline-block">
            Raccourci : <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[10px]">Ctrl+K</kbd>
          </span>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={
                  modalMode === 'bilingual'
                    ? "Rechercher un terme (ex: Accountability, Blast Radius, Inherent, PoLP...)"
                    : "Rechercher par mot-clé, acronyme (ex: SOC 2, NIS 2, BAA, DORA, IA, RTO)..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-100/80 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mode-specific filters */}
            {modalMode === 'frameworks' ? (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border transition ${
                    showBookmarksOnly
                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-amber-500 text-amber-500' : ''}`} />
                  <span>Favoris ({bookmarkedIds.length})</span>
                </button>

                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setSelectedJurisdiction('all')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition ${
                      selectedJurisdiction === 'all'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Tous
                  </button>
                  <button
                    onClick={() => setSelectedJurisdiction('EU')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition ${
                      selectedJurisdiction === 'EU'
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    🇪🇺 UE
                  </button>
                  <button
                    onClick={() => setSelectedJurisdiction('US')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition ${
                      selectedJurisdiction === 'US'
                        ? 'bg-white dark:bg-slate-900 text-red-700 dark:text-red-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    🇺🇸 US
                  </button>
                  <button
                    onClick={() => setSelectedJurisdiction('Int')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition ${
                      selectedJurisdiction === 'Int'
                        ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    🌐 Global
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs shrink-0">
                {BILINGUAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedBilingualCategory(cat.id)}
                    className={`px-2.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition ${
                      selectedBilingualCategory === cat.id
                        ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        {modalMode === 'bilingual' ? (
          /* BILINGUAL TWO-COLUMN VIEW */
          <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
            {/* Left Column: Bilingual List */}
            <div className="w-full md:w-5/12 lg:w-4/12 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 shrink-0">
              {filteredBilingual.map((bt) => {
                const isSelected = bt.id === currentSelectedBilingual.id;
                return (
                  <div
                    key={bt.id}
                    onClick={() => setSelectedBilingualId(bt.id)}
                    className={`p-3.5 cursor-pointer transition text-left relative flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-l-4 border-indigo-600'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 border-l-4 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                        {bt.categoryLabel}
                      </span>
                      {bt.acronymEn && (
                        <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500">
                          {bt.acronymEn}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {bt.termFr}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                      VO : {bt.termEn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Bilingual Term Detail */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50 dark:bg-slate-900/50">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {currentSelectedBilingual.categoryLabel}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5 flex items-center gap-2">
                      <span>{currentSelectedBilingual.termFr}</span>
                      {currentSelectedBilingual.acronymFr && (
                        <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 font-mono font-bold">
                          {currentSelectedBilingual.acronymFr}
                        </span>
                      )}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Terme d'origine anglaise :</span>
                      <span className="italic text-indigo-900 dark:text-indigo-300 font-medium">{currentSelectedBilingual.termEn}</span>
                      {currentSelectedBilingual.acronymEn && (
                        <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono text-[10px]">
                          {currentSelectedBilingual.acronymEn}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyBilingual(currentSelectedBilingual)}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
                    title="Copier la fiche"
                  >
                    {copiedId === currentSelectedBilingual.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Definition */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Définition Pédagogique en Français :
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    {currentSelectedBilingual.definitionFr}
                  </p>
                </div>

                {/* Translation Trap */}
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 space-y-1">
                  <span className="font-bold text-amber-900 dark:text-amber-300 text-xs flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Piège de Traduction / Faux-Ami :
                  </span>
                  <p className="text-amber-800/90 dark:text-amber-200/90 text-xs leading-relaxed pl-5">
                    {currentSelectedBilingual.translationTrapFr}
                  </p>
                </div>

                {/* Practical Usage */}
                <div className="pt-2 text-xs text-slate-600 dark:text-slate-400 italic">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 not-italic mr-1.5">
                    💡 Application en entreprise :
                  </span>
                  {currentSelectedBilingual.practicalUsageFr}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* FRAMEWORKS TWO-COLUMN VIEW */
          <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
            {/* Left Column: Frameworks List */}
            <div className="w-full md:w-5/12 lg:w-4/12 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 shrink-0">
              {filteredTerms.map((term) => {
                const isSelected = term.id === currentSelectedTerm.id;
                const isBookmarked = bookmarkedIds.includes(term.id);

                return (
                  <div
                    key={term.id}
                    onClick={() => setSelectedTermId(term.id)}
                    className={`p-3.5 cursor-pointer transition text-left relative flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-l-4 border-indigo-600'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 border-l-4 border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {getIcon(term.iconType)}
                        <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                          {term.acronym}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => toggleBookmark(term.id, e)}
                          title={isBookmarked ? "Retirer des favoris" : "Ajouter aux favoris"}
                          className="p-1 text-slate-400 hover:text-amber-500 transition"
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${
                              isBookmarked ? 'fill-amber-500 text-amber-500' : ''
                            }`}
                          />
                        </button>
                        <ChevronRight
                          className={`w-4 h-4 transition ${
                            isSelected ? 'text-indigo-600 translate-x-0.5' : 'text-slate-300'
                          }`}
                        />
                      </div>
                    </div>

                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                      {term.term}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                      VO : {term.fullNameEn}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Framework Detail */}
            <div ref={detailPanelRef} className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50 dark:bg-slate-900/50">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300">
                        {currentSelectedTerm.categoryLabel}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                        {currentSelectedTerm.legalStatus}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
                      {currentSelectedTerm.term}
                    </h3>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
                      <p><strong className="text-slate-700 dark:text-slate-300">Intitulé officiel (VO) :</strong> {currentSelectedTerm.fullNameEn}</p>
                      <p><strong className="text-slate-700 dark:text-slate-300">Traduction française :</strong> {currentSelectedTerm.fullNameFr}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyDefinition(currentSelectedTerm)}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
                  >
                    {copiedId === currentSelectedTerm.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Definition */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Définition Opérationnelle & Périmètre
                  </h5>
                  <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
                    {currentSelectedTerm.fullDefinition}
                  </div>
                </div>

                {/* GRC Role */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Rôle de l'Analyste GRC
                  </h5>
                  <div className="bg-emerald-50/60 dark:bg-emerald-950/30 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/60 text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
                    {currentSelectedTerm.grcAnalystRole}
                  </div>
                </div>

                {/* Sanctions & Impact */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Sanctions & Impact Business
                  </h5>
                  <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800/60 text-slate-800 dark:text-amber-200 text-xs sm:text-sm leading-relaxed">
                    {currentSelectedTerm.sanctionsOrImpact}
                  </div>
                </div>

                {/* Harbor Application */}
                <div className="space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Cas d'Application Harbor Analytics
                  </h5>
                  <div className="bg-purple-50/60 dark:bg-purple-950/20 p-4 rounded-xl border border-purple-200 dark:border-purple-800/60 text-purple-950 dark:text-purple-200 text-xs sm:text-sm leading-relaxed">
                    {currentSelectedTerm.concreteExample}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
