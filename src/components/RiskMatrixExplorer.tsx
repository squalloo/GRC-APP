import React, { useState } from 'react';
import { AlertCircle, CheckCircle, ShieldAlert, FileSpreadsheet, RotateCcw } from 'lucide-react';

interface Scenario {
  id: string;
  threat: string;
  asset: string;
  vulnerability: string;
  consequence: string;
  likelihood: number; // 1 to 5
  impact: number;     // 1 to 5
  owner: string;
  treatment: 'Réduire' | 'Transférer' | 'Éviter' | 'Accepter';
  rationale: string;
  expiration?: string;
}

const INITIAL_SCENARIOS: Scenario[] = [
  {
    id: "R-01",
    threat: "Attaquant externe par campagne d'hameçonnage (phishing) ciblée",
    asset: "Identifiants ingénieur à privilèges d'administration élevés",
    vulnerability: "Console cloud AWS sans authentification multifacteur (MFA) obligatoire",
    consequence: "Accès illégitime à la base PostgreSQL de production contenant les données de santé de 2 clients (violation de la loi fédérale HIPAA avec obligation de publication de brèche)",
    likelihood: 4,
    impact: 5,
    owner: "Directeur de l'Ingénierie (VP Engineering)",
    treatment: "Réduire",
    rationale: "Implémentation immédiate de l'authentification multifacteur (MFA) obligatoire sur Okta/AWS IAM et fourniture de clés matérielles FIDO2."
  },
  {
    id: "R-02",
    threat: "Incident matériel chez le fournisseur cloud",
    asset: "Disponibilité continue de la plateforme analytique",
    vulnerability: "Sauvegardes restaurées uniquement en mode manuel non testé",
    consequence: "Interruption de service dépassant l'engagement contractuel SLA de 99.9% avec pénalités financières et fuite de clients",
    likelihood: 2,
    impact: 4,
    owner: "Responsable Infrastructure & DevOps (Lead DevOps)",
    treatment: "Réduire",
    rationale: "Activation de la réplication multi-zones de disponibilité (multi-AZ AWS) et tests de restauration automatisés chaque trimestre."
  },
  {
    id: "R-03",
    threat: "Compromission de sécurité chez un sous-traitant d'analyse de données",
    asset: "Données clients hébergées ou confiées au sous-traitant",
    vulnerability: "Contrat de sous-traitance initial sans clause de notification rapide de brèche",
    consequence: "Incapacité à respecter le délai légal de notification de 60 jours HIPAA (ou 72h RGPD) auprès des autorités et des patients",
    likelihood: 3,
    impact: 4,
    owner: "Directrice Juridique (Legal Counsel)",
    treatment: "Transférer",
    rationale: "Signature d'un accord BAA (Business Associate Agreement) avec clause d'indemnisation financière et obligation contractuelle d'alerte en 48 heures."
  },
  {
    id: "R-04",
    threat: "Exposition accidentelle sur un dépôt GitHub public",
    asset: "Clés d'API AWS et secrets d'environnement de production",
    vulnerability: "Absence d'analyseur de secrets avant validation (pré-commit) dans le pipeline d'intégration continue (CI/CD)",
    consequence: "Détection automatisée par des robots en moins de 5 minutes avec création pirate de machines virtuelles de minage de cryptomonnaies",
    likelihood: 4,
    impact: 3,
    owner: "Lead Développeur (Lead Dev)",
    treatment: "Réduire",
    rationale: "Déploiement d'un analyseur de secrets (GitGuardian) dans les GitHub Actions et révocation instantanée automatisée des clés compromises."
  },
  {
    id: "R-05",
    threat: "Fin de vie logicielle d'une version de base de données non maintenue",
    asset: "Cluster de données secondaires de pré-production",
    vulnerability: "Version PostgreSQL 11 devenue obsolète",
    consequence: "Absence de correctifs de sécurité sur les vulnérabilités publiques (CVE) futures",
    likelihood: 2,
    impact: 2,
    owner: "Directeur Général (CEO) & VP Engineering",
    treatment: "Accepter",
    rationale: "Acceptation formelle du risque signée pour 2 trimestres car la migration vers PostgreSQL 15 est planifiée au T3. Revue obligatoire au 30 septembre.",
    expiration: "30 Septembre (2 trimestres)"
  }
];

export const RiskMatrixExplorer: React.FC = () => {
  const [scenarios, setScenarios] = useState<Scenario[]>(INITIAL_SCENARIOS);
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(scenarios[0]);

  const getScoreRating = (likelihood: number, impact: number) => {
    const score = likelihood * impact;
    if (score >= 15) return { label: 'Critique', color: 'bg-red-500 text-white', border: 'border-red-600' };
    if (score >= 10) return { label: 'Élevé', color: 'bg-orange-500 text-white', border: 'border-orange-600' };
    if (score >= 5) return { label: 'Moyen', color: 'bg-amber-400 text-slate-900', border: 'border-amber-500' };
    return { label: 'Faible', color: 'bg-emerald-500 text-white', border: 'border-emerald-600' };
  };

  const getCellColor = (l: number, i: number) => {
    const score = l * i;
    if (score >= 15) return 'bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300';
    if (score >= 10) return 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 dark:hover:bg-orange-900/60 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300';
    if (score >= 5) return 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300';
    return 'bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-md border border-amber-100 dark:border-amber-800">
            Module 5 : Méthodologie du Registre des Risques
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
            Matrice 5x5 Interactive & Scénarios Concrets de la Masterclass
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Un risque est un scénario formulé en 4 blocs [Menace + Actif + Faille + Conséquence], pas un mot isolé. La cotation ordonne les priorités budgétaires.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600">
            5 Scénarios Démonstratifs
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* The 5x5 Matrix */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-4 transition-colors">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Grille d'Évaluation des Risques (5x5)</h4>
            <span className="text-xs text-slate-400">Cliquez sur une case pour inspecter</span>
          </div>

          <div className="relative">
            {/* Y axis label */}
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
              ▲ VRAISEMBLANCE / PROBABILITÉ (1 à 5)
            </div>

            <div className="grid grid-rows-5 gap-1.5">
              {[5, 4, 3, 2, 1].map((l) => (
                <div key={l} className="grid grid-cols-5 gap-1.5">
                  {[1, 2, 3, 4, 5].map((i) => {
                    const scenariosInCell = scenarios.filter(s => s.likelihood === l && s.impact === i);
                    const isSelected = selectedScenario.likelihood === l && selectedScenario.impact === i;

                    return (
                      <div
                        key={`${l}-${i}`}
                        className={`h-14 rounded-lg border flex flex-col items-center justify-center relative cursor-pointer transition p-1 ${getCellColor(l, i)} ${
                          isSelected ? 'ring-2 ring-slate-900 dark:ring-indigo-400 shadow-md font-bold' : ''
                        }`}
                        onClick={() => {
                          if (scenariosInCell.length > 0) {
                            setSelectedScenario(scenariosInCell[0]);
                          }
                        }}
                      >
                        <span className="text-[10px] opacity-70 font-mono">{l * i}</span>
                        {scenariosInCell.length > 0 && (
                          <span className="text-xs font-extrabold px-1.5 py-0.5 rounded-full bg-slate-900 text-white mt-0.5 shadow-sm">
                            {scenariosInCell.map(s => s.id).join(', ')}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* X axis label */}
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider text-right mt-2">
              GRAVITÉ / IMPACT MÉTIER (1 à 5) ▶
            </div>
          </div>

          <div className="flex justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-700">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> 1-4 : Faible</span>
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> 5-9 : Moyen</span>
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> 10-14 : Élevé</span>
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> 15-25 : Critique</span>
          </div>
        </div>

        {/* Selected Scenario Details & 4-Sentence Rule */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-5 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-bold">
                {selectedScenario.id}
              </span>
              <span className={`px-2.5 py-1 rounded text-xs font-bold ${getScoreRating(selectedScenario.likelihood, selectedScenario.impact).color}`}>
                Score {selectedScenario.likelihood * selectedScenario.impact} · {getScoreRating(selectedScenario.likelihood, selectedScenario.impact).label}
              </span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Responsable : <strong className="text-slate-900 dark:text-white">{selectedScenario.owner}</strong>
            </div>
          </div>

          {/* The 4-slot Canonical Formula Box */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 block">
              Formulation Canonique du Risque (La Règle d'Or en 4 Blocs)
            </span>
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                <span className="font-bold text-red-600 dark:text-red-400">[Menace]</span> {selectedScenario.threat}, cible{' '}
                <span className="font-bold text-blue-600 dark:text-blue-400">[Actif]</span> {selectedScenario.asset}, en exploitant{' '}
                <span className="font-bold text-purple-600 dark:text-purple-400">[Faiblesse]</span> {selectedScenario.vulnerability}, provoquant{' '}
                <span className="font-bold text-emerald-700 dark:text-emerald-400">[Conséquence]</span> {selectedScenario.consequence}.
              </p>
            </div>
          </div>

          {/* Treatment Decision */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Traitement Décidé (par le Métier)
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 inline-block border border-indigo-200 dark:border-indigo-800">
                {selectedScenario.treatment}
              </span>
              {selectedScenario.expiration && (
                <span className="text-xs text-amber-700 dark:text-amber-400 block mt-1 font-medium">
                  Échéance : {selectedScenario.expiration}
                </span>
              )}
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-700">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Mesure / Justification
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedScenario.rationale}
              </p>
            </div>
          </div>

          {/* Scenarios Quick Selector */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">Choisir un autre scénario :</span>
            <div className="flex flex-wrap gap-2">
              {scenarios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedScenario(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    s.id === selectedScenario.id
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-600 shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {s.id} : {s.threat.slice(0, 24)}...
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
