import React, { useState } from 'react';
import { generateGrcMasterclassPdf } from '../utils/pdfExportGenerator';
import {
  FileText,
  Download,
  X,
  CheckCircle2,
  Eye,
  Building2,
  Scale,
  BookOpen,
  Printer,
  AlertCircle
} from 'lucide-react';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({ isOpen, onClose }) => {
  const [includeSummary, setIncludeSummary] = useState(true);
  const [includeSlides, setIncludeSlides] = useState(true);
  const [includeHarbor, setIncludeHarbor] = useState(true);
  const [includeLegalTexts, setIncludeLegalTexts] = useState(true);
  const [includeGlossary, setIncludeGlossary] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [hasCompleted, setHasCompleted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGeneratePdf = async () => {
    setIsGenerating(true);
    setProgressPercent(5);
    setProgressMessage('Préparation des données...');
    setHasCompleted(false);
    setErrorMessage(null);

    try {
      await generateGrcMasterclassPdf({
        includeSummary,
        includeSlides,
        includeHarbor,
        includeLegalTexts,
        includeGlossary,
        onProgress: (percent, msg) => {
          setProgressPercent(percent);
          setProgressMessage(msg);
        }
      });
      setHasCompleted(true);
    } catch (err) {
      console.error('Erreur lors de la génération du PDF:', err);
      setErrorMessage('Une erreur est survenue lors de la génération du fichier PDF. Veuillez réessayer.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrintView = () => {
    window.print();
  };

  const selectedCount = [
    includeSummary,
    includeSlides,
    includeHarbor,
    includeLegalTexts,
    includeGlossary
  ].filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="bg-slate-900 dark:bg-slate-950 text-white p-6 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center shadow-lg shadow-indigo-600/30 text-white shrink-0">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Exporter le Dossier Harbor Analytics (PDF)
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 font-mono">
                  · Hors-Ligne
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Téléchargez votre dossier complet et paginé pour lecture hors-ligne ou révision imprimée.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer la fenêtre d'export PDF"
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
          {/* Section Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Contenu à intégrer au document PDF :
              </span>
              <button
                onClick={() => {
                  const allSelected = selectedCount === 5;
                  setIncludeSummary(!allSelected);
                  setIncludeSlides(!allSelected);
                  setIncludeHarbor(!allSelected);
                  setIncludeLegalTexts(!allSelected);
                  setIncludeGlossary(!allSelected);
                }}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-semibold whitespace-nowrap shrink-0"
              >
                {selectedCount === 5 ? 'Tout désélectionner' : 'Tout sélectionner'}
              </button>
            </div>

            <div className="space-y-2.5">
              {/* Option 1: Programme Guidé */}
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition ${
                  includeSummary
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeSummary}
                  onChange={(e) => setIncludeSummary(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      1. Programme Guidé & Principes GRC (11 Modules)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Fil rouge Harbor Analytics, arguments méthodologiques complets, points d'ancrage sans code et citations bilingues.
                  </p>
                </div>
              </label>

              {/* Option 2: Modèles & Schémas */}
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition ${
                  includeSlides
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeSlides}
                  onChange={(e) => setIncludeSlides(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      2. Modèles, Grilles & Schémas Opérationnels
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Décryptage des tableaux de gouvernance, schémas de contrôle et application directe aux défis d'Harbor.
                  </p>
                </div>
              </label>

              {/* Option 3: Harbor Case & Risk Matrix */}
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition ${
                  includeHarbor
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeHarbor}
                  onChange={(e) => setIncludeHarbor(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      3. Cas Pratique Harbor Analytics & Matrice 5x5
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Les 5 scénarios de risques critiques formulés en 4 champs, calculs inhérents/résiduels et contrôles compensatoires.
                  </p>
                </div>
              </label>

              {/* Option 4: Textes Juridiques Européens */}
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition ${
                  includeLegalTexts
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeLegalTexts}
                  onChange={(e) => setIncludeLegalTexts(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      4. Textes Juridiques Européens (RGPD, NIS 2, DORA, AI ACT, EU MDR, CRA)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Extraits textuels de loi, responsabilité personnelle des dirigeants, sanctions maximales et devoirs GRC.
                  </p>
                </div>
              </label>

              {/* Option 5: Glossaire */}
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition ${
                  includeGlossary
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={includeGlossary}
                  onChange={(e) => setIncludeGlossary(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      5. Glossaire & Référentiel Exhaustif des Termes GRC
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Lexique bilingue EN/FR, définitions de SOC 2, NIST, BAA, HIPAA, ISO 27001, TPRM, 3LoD, et rôle quotidien de l'analyste.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Progress Bar when generating */}
          {isGenerating && (
            <div className="bg-indigo-50 dark:bg-indigo-950/40 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                <span>{progressMessage}</span>
                <span className="font-mono tabular-nums">{progressPercent}%</span>
              </div>
              <div className="w-full bg-indigo-200 dark:bg-indigo-900 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-indigo-600 dark:bg-indigo-400 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-2xl border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-rose-900 dark:text-rose-200 text-xs">
              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <div>
                <strong className="block font-bold">Erreur d'export PDF</strong>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          {hasCompleted && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 flex items-center gap-3 text-emerald-900 dark:text-emerald-200 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <strong className="block font-bold">Téléchargement lancé avec succès !</strong>
                <span>Le fichier PDF complet a été généré et enregistré dans votre dossier de téléchargements.</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-slate-950/80 p-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <button
            onClick={handlePrintView}
            className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white py-2 px-3 rounded-xl hover:bg-slate-200/60 dark:hover:bg-slate-800 transition whitespace-nowrap shrink-0"
            title="Ouvrir la boîte d'impression native du navigateur"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer via le navigateur</span>
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition whitespace-nowrap shrink-0"
            >
              Fermer
            </button>

            <button
              onClick={handleGeneratePdf}
              disabled={isGenerating || selectedCount === 0}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white rounded-xl shadow-md transition whitespace-nowrap shrink-0 ${
                isGenerating || selectedCount === 0
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20 cursor-pointer'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>
                {isGenerating
                  ? 'Génération en cours...'
                  : `Générer & Télécharger le PDF (${selectedCount} sections)`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
