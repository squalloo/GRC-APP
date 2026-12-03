import React, { useState, useMemo, useRef } from 'react';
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
  ArrowRight,
  Printer,
  Download,
  Filter,
  Sparkles,
  Languages,
  HelpCircle,
  Clock,
  ExternalLink
} from 'lucide-react';

export const GlossaryView: React.FC<{ onOpenDrawer?: (termId?: string) => void }> = ({ onOpenDrawer }) => {
  const [activeSubTab, setActiveSubTab] = useState<'frameworks' | 'bilingual'>('bilingual');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Frameworks tab states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>('all');
  const [selectedTermId, setSelectedTermId] = useState<string>(GLOSSARY_TERMS[0].id);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('grc_glossary_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Bilingual tab states
  const [selectedBilingualCategory, setSelectedBilingualCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const detailPanelRef = useRef<HTMLDivElement>(null);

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
Traduction Française : ${term.fullNameFr}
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

  // Copy bilingual card
  const handleCopyBilingualTerm = (bt: BilingualTerm) => {
    const textToCopy = `[TERMINOLOGIE GRC BILINGUE] ${bt.termFr} (${bt.termEn})
Acronymes : ${bt.acronymFr || bt.acronymEn || 'N/A'} ⇄ ${bt.acronymEn || 'N/A'}
Source / Recommandation : ${bt.officialSource || 'Standard'}
Catégorie : ${bt.categoryLabel}

DÉFINITION EN FRANÇAIS :
${bt.definitionFr}

PIÈGE DE TRADUCTION / FAUX-AMI :
${bt.translationTrapFr}

APPLICATION EN PRATIQUE :
${bt.practicalUsageFr}
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopiedId(bt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export full markdown
  const handleExportMarkdown = () => {
    const md = `# GUIDE OFFICIEL GRC : RÉFÉRENTIELS, DROIT EUROPÉEN & LEXIQUE BILINGUE

Document de synthèse exhaustif comprenant :
- 20 Référentiels et réglementations majeurs (RGPD, NIS 2, DORA, SOC 2, HIPAA, ISO 27001, AI Act...)
- Lexique bilingue Anglais ⇄ Français de ${BILINGUAL_TERMS.length} termes techniques corrigés et contextualisés.

---

# I. LEXIQUE BILINGUE ANGLAIS ⇄ FRANÇAIS GRC

${BILINGUAL_TERMS.map(
  (bt) => `
## ${bt.termFr} (${bt.termEn})
- **Acronymes :** ${bt.acronymFr ? `${bt.acronymFr} (FR) / ` : ''}${bt.acronymEn || 'N/A'} (EN)
- **Source :** ${bt.officialSource || 'Standard'}
- **Catégorie :** ${bt.categoryLabel}
- **Définition :** ${bt.definitionFr}
- **Piège de traduction / Faux ami :** ${bt.translationTrapFr}
- **Usage en entreprise :** ${bt.practicalUsageFr}
`
).join('\n')}

---

# II. RÉFÉRENTIELS ET LOIS MAJEURS (GRC)

${GLOSSARY_TERMS.map(
  (t) => `
## ${t.term} (${t.acronym})
- **Intitulé officiel (EN) :** ${t.fullNameEn}
- **Intitulé français :** ${t.fullNameFr}
- **Juridiction :** ${t.jurisdiction} | **Statut juridique :** ${t.legalStatus}
- **Synthèse :** ${t.shortSummary}

### Définition détaillée
${t.fullDefinition}

### Rôle de l'analyste GRC
${t.grcAnalystRole}

### Sanctions & Impacts
${t.sanctionsOrImpact}

### Cas d'application Harbor Analytics
${t.concreteExample}

---
`
).join('\n')}`;

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'guide-terminologie-et-glossaire-grc.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
        if (
          selectedJurisdiction === 'EU' &&
          !term.jurisdiction.includes('UE') &&
          !term.jurisdiction.includes('France')
        ) {
          return false;
        }
        if (selectedJurisdiction === 'US' && !term.jurisdiction.includes('US')) {
          return false;
        }
        if (
          selectedJurisdiction === 'Int' &&
          !term.jurisdiction.includes('International') &&
          !term.jurisdiction.includes('Transversal')
        ) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesAcronym = term.acronym.toLowerCase().includes(query);
        const matchesTerm = term.term.toLowerCase().includes(query);
        const matchesFullName =
          term.fullNameEn.toLowerCase().includes(query) ||
          term.fullNameFr.toLowerCase().includes(query);
        const matchesSummary = term.shortSummary.toLowerCase().includes(query);
        const matchesDefinition = term.fullDefinition.toLowerCase().includes(query);
        const matchesRole = term.grcAnalystRole.toLowerCase().includes(query);
        const matchesTags = term.tags.some((tag) => tag.toLowerCase().includes(query));

        return (
          matchesAcronym ||
          matchesTerm ||
          matchesFullName ||
          matchesSummary ||
          matchesDefinition ||
          matchesRole ||
          matchesTags
        );
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedJurisdiction, showBookmarksOnly, bookmarkedIds]);

  // Filtered bilingual terms
  const filteredBilingualTerms = useMemo(() => {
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
        const matchesUsage = bt.practicalUsageFr.toLowerCase().includes(query);

        return matchesEn || matchesFr || matchesAcronym || matchesDef || matchesTrap || matchesUsage;
      }

      return true;
    });
  }, [searchQuery, selectedBilingualCategory]);

  const currentSelectedTerm = useMemo(() => {
    const found = GLOSSARY_TERMS.find((t) => t.id === selectedTermId);
    if (found) return found;
    return filteredTerms[0] || GLOSSARY_TERMS[0];
  }, [selectedTermId, filteredTerms]);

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

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner & Mode Switcher */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-700 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-md flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                Guide Terminologique & Référentiels GRC
              </span>
              <span className="text-xs px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md font-semibold">
                Version Française Corrigée
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
              Glossaire & Lexique Bilingue GRC (Anglais ⇄ Français)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Traduction rigoureuse, définitions opérationnelles et élimination des faux-amis pour une parfaite maîtrise du vocabulaire d'audit.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportMarkdown}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition"
              title="Exporter tout le glossaire et lexique en Markdown"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exporter (.md)</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimer</span>
            </button>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveSubTab('bilingual')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                activeSubTab === 'bilingual'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>1. Lexique Bilingue (Anglais ⇄ Français GRC)</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white">
                {BILINGUAL_TERMS.length}
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('frameworks')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                activeSubTab === 'frameworks'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>2. Normes, Lois & Référentiels Majeurs</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white">
                {GLOSSARY_TERMS.length}
              </span>
            </button>
          </div>

          {/* Quick Search Input */}
          <div className="relative flex-1 min-w-[280px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeSubTab === 'bilingual'
                  ? "Rechercher un terme anglais ou français (ex: Accountability, Blast Radius, Moindre Privilège...)"
                  : "Rechercher une norme, un acronyme (ex: RGPD, SOC 2, HIPAA, NIST, ISO 27001...)"
              }
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: BILINGUAL TERMINOLOGY (ANGLAIS ⇄ FRANÇAIS) */}
      {activeSubTab === 'bilingual' && (
        <div className="space-y-6">
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1 mr-2" />
            {BILINGUAL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedBilingualCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg shrink-0 transition ${
                  selectedBilingualCategory === cat.id
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Bilingual Term Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredBilingualTerms.map((bt) => {
              const isCopied = copiedId === bt.id;
              return (
                <div
                  key={bt.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-600 transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header with FR and EN */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            {bt.categoryLabel}
                          </span>
                          {bt.officialSource && (
                            <span className="text-[10px] text-slate-400 font-mono">
                              Source : {bt.officialSource}
                            </span>
                          )}
                        </div>

                        {/* French Term (Prominent) */}
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1.5 flex items-center gap-2">
                          <span>{bt.termFr}</span>
                          {bt.acronymFr && (
                            <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 font-mono font-bold">
                              {bt.acronymFr}
                            </span>
                          )}
                        </h3>

                        {/* English VO Term */}
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          <span className="font-semibold text-slate-600 dark:text-slate-300">Terme anglais (VO) :</span>
                          <span className="italic font-medium text-indigo-900 dark:text-indigo-300">{bt.termEn}</span>
                          {bt.acronymEn && (
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono text-[10px]">
                              {bt.acronymEn}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => handleCopyBilingualTerm(bt)}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition shrink-0"
                        title="Copier la fiche terminologique"
                      >
                        {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                      </button>
                    </div>

                    {/* Definition in French */}
                    <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                      {bt.definitionFr}
                    </div>

                    {/* False Friend / Translation Trap */}
                    <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/20 border-l-4 border-amber-500 text-xs space-y-1">
                      <span className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        Piège de traduction / Faux-ami récurrent :
                      </span>
                      <p className="text-amber-800/90 dark:text-amber-200/90 leading-relaxed pl-5">
                        {bt.translationTrapFr}
                      </p>
                    </div>
                  </div>

                  {/* Practical Enterprise Usage */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 italic">
                    <span className="font-semibold text-slate-700 dark:text-slate-300 not-italic mr-1.5">
                      💡 En pratique :
                    </span>
                    {bt.practicalUsageFr}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: MAJOR FRAMEWORKS & LAWS */}
      {activeSubTab === 'frameworks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Frameworks List Column */}
          <div className="lg:col-span-4 space-y-2.5 max-h-[820px] overflow-y-auto pr-1">
            {/* Quick Filters */}
            <div className="flex items-center gap-1.5 pb-2">
              <button
                onClick={() => setSelectedJurisdiction('all')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
                  selectedJurisdiction === 'all'
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                Tous
              </button>
              <button
                onClick={() => setSelectedJurisdiction('EU')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
                  selectedJurisdiction === 'EU'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                }`}
              >
                🇪🇺 Europe (UE)
              </button>
              <button
                onClick={() => setSelectedJurisdiction('US')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
                  selectedJurisdiction === 'US'
                    ? 'bg-red-600 text-white'
                    : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                }`}
              >
                🇺🇸 USA
              </button>
              <button
                onClick={() => setSelectedJurisdiction('Int')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
                  selectedJurisdiction === 'Int'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                🌐 ISO / Monde
              </button>
            </div>

            {filteredTerms.map((term) => {
              const isSelected = term.id === currentSelectedTerm.id;
              const isBookmarked = bookmarkedIds.includes(term.id);

              return (
                <button
                  key={term.id}
                  onClick={() => setSelectedTermId(term.id)}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-600 ring-1 ring-indigo-500/20 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                        {term.acronym}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {term.jurisdiction}
                      </span>
                    </div>
                    <h4 className={`text-sm font-semibold leading-snug ${isSelected ? 'text-indigo-950 dark:text-indigo-200 font-bold' : 'text-slate-800 dark:text-slate-200'}`}>
                      {term.term}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                      VO : {term.fullNameEn}
                    </p>
                  </div>

                  <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition ${isSelected ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Framework Detail Column */}
          <div ref={detailPanelRef} className="lg:col-span-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-6 transition-colors">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-700">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 rounded-md">
                    {currentSelectedTerm.categoryLabel}
                  </span>
                  <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md font-medium">
                    {currentSelectedTerm.legalStatus}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2">
                  {currentSelectedTerm.term}
                </h3>
                <div className="mt-1 flex flex-col gap-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <p><strong className="text-slate-700 dark:text-slate-300">Intitulé officiel (VO) :</strong> {currentSelectedTerm.fullNameEn}</p>
                  <p><strong className="text-slate-700 dark:text-slate-300">Traduction française :</strong> {currentSelectedTerm.fullNameFr}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleBookmark(currentSelectedTerm.id)}
                  className={`p-2 rounded-xl border transition ${
                    bookmarkedIds.includes(currentSelectedTerm.id)
                      ? 'bg-amber-50 dark:bg-amber-950 border-amber-300 text-amber-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600'
                  }`}
                  title="Ajouter aux favoris"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleCopyDefinition(currentSelectedTerm)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition"
                  title="Copier la fiche"
                >
                  {copiedId === currentSelectedTerm.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Core Definition */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Définition Opérationnelle & Périmètre
              </h4>
              <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-xl border border-slate-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">
                {currentSelectedTerm.fullDefinition}
              </div>
            </div>

            {/* GRC Analyst Role */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Missions Concrètes de l'Analyste GRC
              </h4>
              <div className="bg-emerald-50/60 dark:bg-emerald-950/30 p-5 rounded-xl border border-emerald-200/70 dark:border-emerald-800/60 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">
                {currentSelectedTerm.grcAnalystRole}
              </div>
            </div>

            {/* Sanctions & Impact */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Sanctions Juridiques & Impact Business
              </h4>
              <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200/70 dark:border-amber-800/60 text-slate-800 dark:text-amber-200 text-sm leading-relaxed">
                {currentSelectedTerm.sanctionsOrImpact}
              </div>
            </div>

            {/* Concrete Example / Harbor */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                Cas d'Application Harbor Analytics / SaaS
              </h4>
              <div className="bg-purple-50/60 dark:bg-purple-950/20 p-4 rounded-xl border border-purple-200/70 dark:border-purple-800/60 text-purple-950 dark:text-purple-200 text-sm leading-relaxed">
                {currentSelectedTerm.concreteExample}
              </div>
            </div>

            {/* Tags and Related */}
            <div className="border-t border-slate-100 dark:border-slate-700 pt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-400">Mots-clés :</span>
                {currentSelectedTerm.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-0.5 rounded-full text-[11px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    #{tag}
                  </span>
                ))}
              </div>

              {currentSelectedTerm.relatedTermIds.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">Notions associées :</span>
                  {currentSelectedTerm.relatedTermIds.map((rid) => (
                    <button
                      key={rid}
                      onClick={() => handleJumpToTerm(rid)}
                      className="px-2 py-0.5 rounded text-[11px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition"
                    >
                      {rid}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
