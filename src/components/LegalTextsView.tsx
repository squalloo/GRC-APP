import React, { useState, useMemo } from 'react';
import { LEGAL_FRAMEWORKS, LegalFramework, LegalArticle } from '../data/legalTextsData';
import {
  Scale,
  Shield,
  AlertTriangle,
  BookOpen,
  Search,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Building,
  UserCheck,
  FileText,
  Filter,
  ArrowRight,
  Landmark,
  Cpu,
  Stethoscope,
  Lock,
  Copy,
  Check
} from 'lucide-react';

interface LegalTextsViewProps {
  onOpenGlossary?: (termId?: string) => void;
}

export const LegalTextsView: React.FC<LegalTextsViewProps> = ({ onOpenGlossary }) => {
  const [selectedLawId, setSelectedLawId] = useState<string>('gdpr');
  const [activeTabMode, setActiveTabMode] = useState<'articles' | 'checklist' | 'pillars'>('articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [completedTasks, setCompletedTasks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('grc_legal_checklist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [copiedArticle, setCopiedArticle] = useState<string | null>(null);

  const currentLaw = useMemo(() => {
    return LEGAL_FRAMEWORKS.find((l) => l.id === selectedLawId) || LEGAL_FRAMEWORKS[0];
  }, [selectedLawId]);

  const toggleTask = (taskName: string) => {
    setCompletedTasks((prev) => {
      const updated = prev.includes(taskName)
        ? prev.filter((t) => t !== taskName)
        : [...prev, taskName];
      try {
        localStorage.setItem('grc_legal_checklist', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleCopyArticle = (art: LegalArticle) => {
    const text = `[${currentLaw.shortName} - ${art.articleNumber}] ${art.articleTitle}
Référence : ${currentLaw.officialReference}

EXTRAIT OFFICIEL :
${art.officialSnippet}

INTERPRÉTATION GRC OPÉRATIONNELLE :
${art.grcInterpretation}

ACTIONS REQUISES :
${art.actionItems.map((a) => `• ${a}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedArticle(art.articleNumber);
    setTimeout(() => setCopiedArticle(null), 2000);
  };

  // Filtered articles
  const filteredArticles = useMemo(() => {
    return currentLaw.articles.filter((art) => {
      if (selectedSeverity !== 'all' && art.severityLevel !== selectedSeverity) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesNum = art.articleNumber.toLowerCase().includes(q);
        const matchesTitle = art.articleTitle.toLowerCase().includes(q);
        const matchesSnippet = art.officialSnippet.toLowerCase().includes(q);
        const matchesInterp = art.grcInterpretation.toLowerCase().includes(q);
        const matchesActions = art.actionItems.some((a) => a.toLowerCase().includes(q));
        return matchesNum || matchesTitle || matchesSnippet || matchesInterp || matchesActions;
      }
      return true;
    });
  }, [currentLaw, selectedSeverity, searchQuery]);

  const getLawIcon = (id: string) => {
    switch (id) {
      case 'gdpr':
        return <Scale className="w-5 h-5 text-blue-600" />;
      case 'nis2':
        return <Shield className="w-5 h-5 text-indigo-600" />;
      case 'dora':
        return <Landmark className="w-5 h-5 text-amber-600" />;
      case 'ai-act':
        return <Cpu className="w-5 h-5 text-purple-600" />;
      case 'eu-mdr':
        return <Stethoscope className="w-5 h-5 text-emerald-600" />;
      case 'cra':
        return <Lock className="w-5 h-5 text-rose-600" />;
      default:
        return <FileText className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 flex items-center gap-1.5">
              <span>🇪🇺</span>
              <span>Droit Européen & Réglementations Numériques</span>
            </span>
            <span className="text-xs font-medium text-slate-500">
              6 Textes Légaux Majeurs Décryptés
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Textes Juridiques Officiels & Exigences GRC
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
            Explorez les articles de loi complets (extraits officiels, sanctions maximales, responsabilités personnelles des dirigeants) et leur traduction opérationnelle pour l'analyste GRC.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenGlossary && (
            <button
              onClick={() => onOpenGlossary(selectedLawId)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl border border-indigo-200 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Voir dans le Glossaire</span>
            </button>
          )}
          <a
            href={currentLaw.eurLexLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs transition"
          >
            <span>Texte EUR-Lex</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
          </a>
        </div>
      </div>

      {/* Law Selection Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1 text-xs sm:text-sm font-medium">
        {LEGAL_FRAMEWORKS.map((law) => {
          const isSelected = law.id === selectedLawId;
          return (
            <button
              key={law.id}
              onClick={() => {
                setSelectedLawId(law.id);
                setSearchQuery('');
                setSelectedSeverity('all');
              }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl transition shrink-0 border cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
              }`}
            >
              {getLawIcon(law.id)}
              <div className="text-left">
                <div className="font-bold">{law.shortName}</div>
                <div className={`text-[10px] truncate max-w-[150px] ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                  {law.fullName}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Law Overview Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <span>{currentLaw.officialReference}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              {getLawIcon(currentLaw.id)}
              <span>{currentLaw.fullName} ({currentLaw.shortName})</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-4xl leading-relaxed">
              {currentLaw.summaryPitch}
            </p>
          </div>

          {currentLaw.personalLiability && (
            <div className="flex items-center gap-2.5 bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-rose-900 text-xs shrink-0 max-w-md">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
              <div>
                <strong className="block font-bold">Responsabilité Personnelle des Dirigeants</strong>
                <span className="text-[11px] text-rose-700 leading-tight">
                  {currentLaw.personalLiabilityDetails || 'Les dirigeants peuvent être tenus personnellement responsables avec interdiction d\'exercer.'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Key Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
            <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>Date d'application</span>
            </div>
            <div className="font-semibold text-slate-800">{currentLaw.effectiveDate}</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
            <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-blue-600" />
              <span>Autorité de contrôle</span>
            </div>
            <div className="font-semibold text-slate-800">{currentLaw.enforcementAuthority}</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
            <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>Sanction maximale</span>
            </div>
            <div className="font-bold text-amber-900">{currentLaw.maxSanction}</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
            <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Périmètre & Cible</span>
            </div>
            <div className="text-slate-700 leading-snug line-clamp-2" title={currentLaw.scopeAndApplicability}>
              {currentLaw.scopeAndApplicability}
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex border-b border-slate-200 pt-2">
          <button
            onClick={() => setActiveTabMode('articles')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition flex items-center gap-2 ${
              activeTabMode === 'articles'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Articles Clés Décryptés ({currentLaw.articles.length})</span>
          </button>
          <button
            onClick={() => setActiveTabMode('checklist')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition flex items-center gap-2 ${
              activeTabMode === 'checklist'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Checklist Opérationnelle ({currentLaw.checklistForGrc.length})</span>
          </button>
          <button
            onClick={() => setActiveTabMode('pillars')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition flex items-center gap-2 ${
              activeTabMode === 'pillars'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Les Grands Piliers ({currentLaw.keyPillars.length})</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Articles Décryptés */}
      {activeTabMode === 'articles' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Rechercher dans les articles de ${currentLaw.shortName} (ex: sous-traitance, 24h, MFA, sanctions)...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs sm:text-sm bg-slate-100 rounded-lg border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0 text-xs">
              <span className="text-slate-500 font-medium">Niveau d'impact :</span>
              <button
                onClick={() => setSelectedSeverity('all')}
                className={`px-2.5 py-1 rounded-md transition ${
                  selectedSeverity === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Tous
              </button>
              <button
                onClick={() => setSelectedSeverity('Critique')}
                className={`px-2.5 py-1 rounded-md transition ${
                  selectedSeverity === 'Critique'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Critique
              </button>
              <button
                onClick={() => setSelectedSeverity('Élevé')}
                className={`px-2.5 py-1 rounded-md transition ${
                  selectedSeverity === 'Élevé'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Élevé
              </button>
            </div>
          </div>

          {/* Articles List */}
          <div className="space-y-4">
            {filteredArticles.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
                Aucun article correspondant à la recherche.
              </div>
            ) : (
              filteredArticles.map((art, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:shadow-md transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-1 bg-slate-900 text-white text-xs font-mono font-bold rounded-lg">
                        {art.articleNumber}
                      </span>
                      <h4 className="text-base font-bold text-slate-900">
                        {art.articleTitle}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                          art.severityLevel === 'Critique'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        Niveau {art.severityLevel}
                      </span>

                      <button
                        onClick={() => handleCopyArticle(art)}
                        className="flex items-center gap-1 px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                        title="Copier cet article et son analyse GRC"
                      >
                        {copiedArticle === art.articleNumber ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copié</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copier</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Verbatim Official Legal Text */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-slate-600" />
                      <span>Extrait du texte de loi officiel</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed font-serif">
                      {art.officialSnippet}
                    </p>
                  </div>

                  {/* GRC Operational Interpretation */}
                  <div className="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Décryptage & Rôle de l'Analyste GRC</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {art.grcInterpretation}
                    </p>
                  </div>

                  {/* Action Checklist */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Actions Concrètes Requises pour la Conformité :
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {art.actionItems.map((act, actIdx) => (
                        <li
                          key={actIdx}
                          className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Mode 2: Checklist */}
      {activeTabMode === 'checklist' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                Feuille de Route & Checklist de Conformité : {currentLaw.shortName}
              </h4>
              <p className="text-xs text-slate-500">
                Cochez les jalons accomplis dans votre organisation. La progression est enregistrée localement.
              </p>
            </div>

            <div className="text-xs font-mono text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200">
              {currentLaw.checklistForGrc.filter((t) => completedTasks.includes(t.task)).length} / {currentLaw.checklistForGrc.length} validés
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {currentLaw.checklistForGrc.map((item, idx) => {
              const isChecked = completedTasks.includes(item.task);
              return (
                <div
                  key={idx}
                  onClick={() => toggleTask(item.task)}
                  className={`py-3.5 flex items-center justify-between gap-3 cursor-pointer transition px-2 rounded-lg ${
                    isChecked ? 'bg-emerald-50/50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleTask(item.task)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 cursor-pointer"
                    />
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        isChecked ? 'text-slate-400 line-through' : 'text-slate-800'
                      }`}
                    >
                      {item.task}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border shrink-0 ${
                      item.priority.includes('P1')
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : item.priority.includes('P2')
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 3: Les Piliers Majeurs */}
      {activeTabMode === 'pillars' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {currentLaw.keyPillars.map((pil, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2 hover:shadow-md transition"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                  {idx + 1}
                </span>
                <h4 className="text-base font-bold text-slate-900">{pil.title}</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8">
                {pil.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
