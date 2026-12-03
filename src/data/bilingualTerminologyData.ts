export interface BilingualTerm {
  id: string;
  termEn: string;
  acronymEn?: string;
  termFr: string;
  acronymFr?: string;
  officialSource?: string; // e.g. "ANSSI / AFNOR", "CNIL / RGPD", "AICPA / SOC 2", "ISO/IEC 27000"
  category: 'gouvernance' | 'risque' | 'conformite-audit' | 'securite-technique' | 'contrats-tiers' | 'continuite';
  categoryLabel: string;
  definitionFr: string;
  translationTrapFr: string; // Faux-ami ou erreur courante de traduction
  practicalUsageFr: string; // Exemple en situation réelle d'entreprise ou d'audit
}

export const BILINGUAL_CATEGORIES = [
  { id: 'all', label: 'Tous les termes bilingues', icon: 'grid' },
  { id: 'gouvernance', label: '🏛️ Gouvernance & Rôles', icon: 'scale' },
  { id: 'risque', label: '⚠️ Gestion des Risques', icon: 'alert' },
  { id: 'conformite-audit', label: '📋 Conformité & Audit', icon: 'check' },
  { id: 'securite-technique', label: '🔒 Contrôles & IAM', icon: 'shield' },
  { id: 'contrats-tiers', label: '🤝 Tiers & Sous-traitance', icon: 'file' },
  { id: 'continuite', label: '⏱️ Résilience & Continuité', icon: 'clock' }
] as const;

export const BILINGUAL_TERMS: BilingualTerm[] = [
  // --- GOUVERNANCE & RÔLES ---
  {
    id: 'grc',
    termEn: 'Governance, Risk and Compliance',
    acronymEn: 'GRC',
    termFr: 'Gouvernance, Risque et Conformité',
    acronymFr: 'GRC',
    officialSource: 'Standard international',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Triptyque stratégique unifiant le pilotage des règles et de l\'autorité (Gouvernance), l\'évaluation des scénarios menaçant les objectifs (Risque) et la démonstration formelle du respect des engagements contractuels et légaux (Conformité).',
    translationTrapFr: 'Ne pas confondre la Conformité (prouver à un tiers qu\'on applique ce qu\'on dit) avec la Sécurité absolue (être invulnérable). La conformité est un exercice de démonstration et d\'éléments probants.',
    practicalUsageFr: '« Le département GRC structure les politiques de l\'entreprise et prépare les audits SOC 2 et ISO 27001 sans interférer avec le développement logiciel. »'
  },
  {
    id: 'accountability',
    termEn: 'Accountability / Accountable',
    termFr: 'Responsabilité managériale / Obligation de rendre compte',
    officialSource: 'Art. 5.2 RGPD / Cadre IIA (RACI)',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Principe selon lequel une personne ou une entité doit être en mesure de documenter, justifier et prouver ses choix et la maîtrise de ses risques devant la direction ou les régulateurs.',
    translationTrapFr: 'FAUX-AMI MAJEUR : "Accountability" ne signifie JAMAIS "comptabilité" (accounting). Il désigne l\'autorité décisionnelle finale et la pleine responsabilité juridique et managériale.',
    practicalUsageFr: '« Dans une matrice RACI, l\'analyste GRC est Responsible (il rédige la procédure), mais le CTO est Accountable (il porte la responsabilité finale de la validation). »'
  },
  {
    id: 'risk-owner',
    termEn: 'Risk Owner / Business Owner',
    termFr: 'Propriétaire du risque / Responsable métier du risque',
    officialSource: 'ISO 31000 / ISO 27001',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Personne physique ayant l\'autorité hiérarchique, managériale et budgétaire pour décider du traitement d\'un risque (réduire, transférer, éviter ou accepter).',
    translationTrapFr: 'L\'analyste GRC n\'est JAMAIS le Risk Owner. L\'analyste produit l\'évaluation et présente les options ; le directeur métier (ex: VP Sales, CFO, VP Eng) décide d\'arbitrer ou d\'investir.',
    practicalUsageFr: '« Le propriétaire du risque pour la base de données clients est le directeur commercial, car c\'est son activité qui subit l\'impact d\'une fuite. »'
  },
  {
    id: 'data-owner-system-owner',
    termEn: 'Data Owner vs System Owner',
    termFr: 'Propriétaire de la donnée vs Propriétaire du système',
    officialSource: 'NIST SP 800-18',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Distinction fondamentale : le Data Owner est le responsable métier qui comprend la sensibilité des données et autorise les accès. Le System Owner est l\'administrateur technique qui gère l\'infrastructure et applique les droits.',
    translationTrapFr: 'L\'ingénieur système ne doit jamais décider unilatéralement qui a le droit d\'accéder aux données : il ne fait qu\'exécuter l\'approbation formelle donnée par le propriétaire de la donnée.',
    practicalUsageFr: '« Le Lead DevOps est le System Owner du cluster PostgreSQL AWS, mais la directrice des opérations médicales est la Data Owner qui approuve chaque création de compte. »'
  },
  {
    id: 'oversight',
    termEn: 'Oversight / Board Oversight',
    termFr: 'Supervision / Surveillance par les organes de direction',
    officialSource: 'NIST CSF 2.0 (Govern) / Code de commerce',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Mécanisme par lequel le conseil d\'administration et le comité de direction s\'assurent régulièrement que le programme de sécurité est effectif, aligné sur la stratégie et financé.',
    translationTrapFr: 'Attention à ne pas traduire par "oubli" ou "négligence" (qui est l\'autre sens d\'oversight en anglais courant). Dans un contexte de gouvernance d\'entreprise, c\'est strictement la surveillance et le contrôle de haut niveau.',
    practicalUsageFr: '« Le comité d\'audit exerce une surveillance trimestrielle (oversight) sur le registre des risques résiduels majeurs. »'
  },
  {
    id: 'three-lines',
    termEn: 'Three Lines of Defense Model',
    acronymEn: '3LoD',
    termFr: 'Modèle des trois lignes de maîtrise et de défense',
    officialSource: 'Institute of Internal Auditors (IIA)',
    category: 'gouvernance',
    categoryLabel: 'Gouvernance & Rôles',
    definitionFr: 'Cadre organisationnel séparant la 1ère ligne (métiers et ingénieurs qui gèrent le risque au quotidien), la 2ème ligne (GRC et conformité qui fixent les règles et surveillent), et la 3ème ligne (audit interne indépendant qui rend compte au conseil).',
    translationTrapFr: 'Ne pas confondre la 2ème ligne (GRC / Sécurité) avec la 3ème ligne (Audit interne). La 3ème ligne doit rester totalement indépendante pour auditer la 2ème sans conflit d\'intérêts.',
    practicalUsageFr: '« En tant qu\'analyste GRC, je me positionne en deuxième ligne : j\'aide les développeurs de la première ligne à concevoir leurs contrôles sans coder à leur place. »'
  },

  // --- GESTION DES RISQUES ---
  {
    id: 'inherent-vs-residual',
    termEn: 'Inherent Risk vs Residual Risk',
    termFr: 'Risque brut (inhérent) vs Risque net (résiduel)',
    officialSource: 'ISO 31000 / EBIOS RM',
    category: 'risque',
    categoryLabel: 'Gestion des Risques',
    definitionFr: 'Le risque brut (inhérent) mesure la gravité et la vraisemblance d\'une menace en l\'absence totale de contrôles de sécurité. Le risque net (résiduel) est le niveau de risque subsistant une fois les contrôles et mesures de sécurité mis en œuvre.',
    translationTrapFr: 'En français d\'entreprise, on emploie indifféremment "Risque brut / Risque inhérent" et "Risque net / Risque résiduel". Le risque résiduel n\'est jamais égal à zéro.',
    practicalUsageFr: '« Le risque brut d\'exposition de la base AWS sans mot de passe était Critique (20/25) ; après activation du MFA et du chiffrement, le risque résiduel tombe à Faible (4/25). »'
  },
  {
    id: 'risk-appetite',
    termEn: 'Risk Appetite and Tolerance',
    termFr: 'Appétence au risque et seuil de tolérance',
    officialSource: 'COSO ERM / ISO 31000',
    category: 'risque',
    categoryLabel: 'Gestion des Risques',
    definitionFr: 'Niveau global de risque qu\'une direction générale est prête à accepter ou à assumer pour atteindre ses objectifs stratégiques et commerciaux.',
    translationTrapFr: 'L\'appétence au risque est fixée par la direction (CEO/Conseil), jamais par l\'analyste GRC. Tout risque dépassant ce seuil exige obligatoirement une mesure de remédiation ou une acceptation formelle dérogatoire.',
    practicalUsageFr: '« Harbor Analytics a une appétence au risque nulle concernant la perte de données de santé (violation HIPAA), mais tolère une indisponibilité de 4h sur son reporting interne. »'
  },
  {
    id: 'risk-acceptance',
    termEn: 'Risk Acceptance / Sign-off',
    termFr: 'Acceptation formelle du risque / Visa dérogatoire',
    officialSource: 'NIST SP 800-30 / ISO 27001',
    category: 'risque',
    categoryLabel: 'Gestion des Risques',
    definitionFr: 'Décision documentée et signée par laquelle un responsable métier assume consciemment de ne pas corriger une vulnérabilité en raison du coût, de la complexité ou de contraintes d\'exploitation.',
    translationTrapFr: 'Une acceptation orale ou informelle n\'existe pas : c\'est une négligence. Toute acceptation doit comporter une justification chiffrée, des mesures compensatoires temporaires et une date d\'expiration stricte (généralement 6 mois à 1 an).',
    practicalUsageFr: '« Le CEO a signé un formulaire d\'acceptation formelle pour conserver le serveur hérité pendant 6 mois, sous réserve de surveillance accrue par journalisation AWS CloudTrail. »'
  },
  {
    id: 'blast-radius',
    termEn: 'Blast Radius',
    termFr: 'Périmètre d\'impact / Rayon d\'explosion / Étendue du sinistre',
    officialSource: 'Architecture Cloud (AWS / ANSSI)',
    category: 'risque',
    categoryLabel: 'Gestion des Risques',
    definitionFr: 'Périmètre maximal des systèmes, données ou activités susceptibles d\'être endommagés ou compromis si une défaillance ou une attaque se produit sur un composant donné.',
    translationTrapFr: 'Terme imagé issu du vocabulaire militaire et de l\'ingénierie cloud. En français formel d\'audit, privilégier "Périmètre d\'impact" ou "Étendue des dommages collatéraux".',
    practicalUsageFr: '« En cloisonnant les données médicales dans un sous-compte AWS distinct avec son propre VPC, nous réduisons drastiquement le périmètre d\'impact en cas de compromission d\'une machine de développement. »'
  },
  {
    id: 'threat-vs-vulnerability',
    termEn: 'Threat vs Vulnerability vs Risk',
    termFr: 'Menace vs Vulnérabilité vs Scénario de risque',
    officialSource: 'ISO 27005 / EBIOS RM',
    category: 'risque',
    categoryLabel: 'Gestion des Risques',
    definitionFr: 'Une menace est un acteur ou événement extérieur potentiel (ex: cybercriminel par hameçonnage). Une vulnérabilité est une faiblesse interne (ex: console sans MFA). Le risque est le scénario complet combinant la menace exploitant la faille pour causer un dommage métier concret.',
    translationTrapFr: 'Erreur classique de débutant : noter "Le phishing" ou "L\'absence de MFA" comme un risque dans un tableau. Ce ne sont que la menace ou la faille. Le risque est l\'histoire complète en 4 éléments.',
    practicalUsageFr: '« Formule canonique : [Menace] exploite [Vulnérabilité] sur [Actif], provoquant [Conséquence chiffrée]. »'
  },

  // --- CONFORMITÉ & AUDIT ---
  {
    id: 'evidence',
    termEn: 'Audit Evidence / Evidenced',
    termFr: 'Éléments probants d\'audit / Preuves vérifiables',
    officialSource: 'AICPA AT-C 205 / Normes ISA / ISO 19011',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Informations, extraits de configurations, journaux horodatés ou documents attestant de manière irréfutable et vérifiable qu\'un contrôle de sécurité a opéré conformément à la description écrite.',
    translationTrapFr: 'FAUX-AMI : "Evidence" en anglais d\'audit ne se traduit pas par "évidence" (qui signifie quelque chose d\'évident), mais par "Preuve matérielle / Élément probant". Un contrôle non prouvé est réputé inexistant.',
    practicalUsageFr: '« Pour prouver que la revue trimestrielle des accès a eu lieu, l\'auditeur exige un élément probant (evidence) sous forme d\'un ticket Jira signé et de la liste horodatée avant/après. »'
  },
  {
    id: 'scoping-scope-reduction',
    termEn: 'Scope / Scope Reduction',
    termFr: 'Périmètre d\'audit / Réduction du périmètre',
    officialSource: 'AICPA SOC 2 / PCI-DSS / ISO 27001',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Délimitation précise des systèmes, personnes, locaux et processus soumis à l\'évaluation de conformité. La réduction de périmètre consiste à isoler techniquement les flux sensibles pour exclure les systèmes non critiques de l\'audit.',
    translationTrapFr: 'Le "scoping" n\'est pas figé par l\'auditeur : c\'est l\'entreprise auditée qui le propose et le négocie. Une mauvaise définition du périmètre gonfle le coût de l\'audit par 5.',
    practicalUsageFr: '« En déportant les formulaires de carte bancaire chez Stripe, nous réduisons le périmètre d\'audit PCI-DSS de 300 contrôles à un simple questionnaire déclaratif SAQ A de 22 questions. »'
  },
  {
    id: 'gap-assessment',
    termEn: 'Gap Assessment / Gap Analysis',
    termFr: 'Analyse d\'écarts / Diagnostic d\'état des lieux',
    officialSource: 'Méthodologie standard d\'audit',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Évaluation préliminaire mesurant la distance séparant les pratiques réelles actuelles de l\'entreprise des exigences formelles d\'une norme ou d\'une réglementation cible.',
    translationTrapFr: 'L\'analyse d\'écarts est un diagnostic interne préparatoire : elle ne sanctionne pas et ne génère aucun constat public. Elle sert à bâtir le plan d\'action budgétaire (roadmap de remédiation).',
    practicalUsageFr: '« L\'analyse d\'écarts initiale d\'Harbor face au critère SOC 2 CC6.1 a révélé 3 écarts majeurs : absence de MFA sur AWS, absence de revue trimestrielle des accès et absence d\'inventaire validé. »'
  },
  {
    id: 'remediation',
    termEn: 'Remediation / Corrective Action Plan',
    termFr: 'Plan de remédiation / Traitement des écarts et non-conformités',
    officialSource: 'ISO 27001 (Clause 10) / NIST SP 800-53',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Ensemble d\'actions techniques, organisationnelles ou procédurales destinées à corriger une vulnérabilité identifiée ou un écart constaté lors d\'un audit.',
    translationTrapFr: 'En français soigné, on parle de "plan d\'action correctif" ou de "remédiation". Veiller à ce que chaque action de remédiation soit assignée à un responsable unique avec une date butoir mesurable.',
    practicalUsageFr: '« Le plan de remédiation des comptes inactifs a été clôturé sous 14 jours grâce à la synchronisation automatique de l\'annuaire Google Workspace avec AWS IAM. »'
  },
  {
    id: 'finding-repeat-finding',
    termEn: 'Audit Finding / Repeat Finding',
    termFr: 'Constat d\'audit / Non-conformité récurrente (récidive)',
    officialSource: 'AICPA / ISO 19011',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Un constat (finding) est une défaillance observée par l\'auditeur lorsqu\'un contrôle prévu ne fonctionne pas ou ne peut pas être prouvé. Un "repeat finding" désigne le même constat relevé deux années de suite.',
    translationTrapFr: 'Un simple constat lors d\'un premier audit est tolérable s\'il est corrigé. En revanche, un constat récurrent (repeat finding) traduit une négligence managériale grave et détruit la confiance des auditeurs et des clients.',
    practicalUsageFr: '« L\'auditeur a émis un constat d\'exception mineur sur un échantillon de 2 comptes développeurs déprovisionnés avec 5 jours de retard, exigeant une remédiation sous 60 jours. »'
  },
  {
    id: 'trust-services-criteria',
    termEn: 'Trust Services Criteria',
    acronymEn: 'TSC',
    termFr: 'Critères des services de confiance de l\'AICPA',
    officialSource: 'AICPA (TSP Section 100)',
    category: 'conformite-audit',
    categoryLabel: 'Conformité & Audit',
    definitionFr: 'Les 5 piliers d\'évaluation d\'un audit SOC 2 : Sécurité (Security - Common Criteria, obligatoire pour tous), Disponibilité (Availability), Intégrité du traitement (Processing Integrity), Confidentialité (Confidentiality) et Protection des données personnelles (Privacy).',
    translationTrapFr: 'Le critère Sécurité (Security) est le seul obligatoire dans tout rapport SOC 2. Les 4 autres sont optionnels et choisis par l\'entreprise en fonction de ses promesses contractuelles aux clients.',
    practicalUsageFr: '« Pour son premier rapport SOC 2 Type II, Harbor limite son périmètre aux critères Sécurité et Disponibilité, car ajouter la Confidentialité aurait allongé la durée d\'observation de 6 mois. »'
  },

  // --- SÉCURITÉ TECHNIQUE & IAM ---
  {
    id: 'least-privilege',
    termEn: 'Principle of Least Privilege',
    acronymEn: 'PoLP',
    termFr: 'Principe du moindre privilège d\'accès',
    officialSource: 'ANSSI / NIST SP 800-53 (AC-6)',
    category: 'securite-technique',
    categoryLabel: 'Contrôles & IAM',
    definitionFr: 'Règle de sécurité imposant qu\'aucun utilisateur, programme ou compte de service ne dispose de droits excédant le strict nécessaire à l\'accomplissement de sa tâche, et pour la durée minimale indispensable.',
    translationTrapFr: 'Le moindre privilège implique de bannir les comptes administrateur permanents ("Root" ou "Global Admin"). Les élévations de privilèges doivent être temporaires et tracées.',
    practicalUsageFr: '« L\'application du principe du moindre privilège a permis de retirer les accès super-administrateur AWS des 12 ingénieurs pour ne leur octroyer que des rôles IAM restreints à leurs microservices. »'
  },
  {
    id: 'compensating-control',
    termEn: 'Compensating Control',
    termFr: 'Mesure de sécurité compensatoire / Contrôle alternatif',
    officialSource: 'PCI-DSS / NIST SP 800-53',
    category: 'securite-technique',
    categoryLabel: 'Contrôles & IAM',
    definitionFr: 'Dispositif de sécurité de substitution mis en œuvre lorsqu\'une exigence technique standard ne peut pas être respectée en raison de contraintes techniques ou financières légitimes.',
    translationTrapFr: 'Une mesure compensatoire n\'est pas un passe-droit : elle doit atteindre un niveau de protection équivalent ou supérieur, être documentée avec sa justification et préalablement validée par l\'auditeur.',
    practicalUsageFr: '« Ne pouvant installer d\'agent MFA sur un serveur médical ancien, Harbor a déployé une mesure compensatoire : accès restreint depuis un bastion VPN avec double authentification matérielle et enregistrement vidéo de session. »'
  },
  {
    id: 'shadow-it',
    termEn: 'Shadow IT / Unsanctioned IT',
    termFr: 'Informatique fantôme / Outils informatiques clandestins',
    officialSource: 'ANSSI / Clusif',
    category: 'securite-technique',
    categoryLabel: 'Contrôles & IAM',
    definitionFr: 'Ensemble des matériels, logiciels, applications SaaS ou services cloud adoptés et utilisés par des collaborateurs ou des équipes métier sans l\'approbation ni la visibilité de la DSI ou du GRC.',
    translationTrapFr: 'Le meilleur moyen de détecter le Shadow IT dans une PME n\'est pas de scanner le réseau, mais de collaborer avec le service comptabilité pour analyser les notes de frais et les cartes bancaires professionnelles.',
    practicalUsageFr: '« L\'audit des notes de frais a révélé l\'usage clandestin (Shadow IT) d\'un outil d\'IA générative non approuvé par les commerciaux, où transitaient des extraits de bases clients confidentielles. »'
  },
  {
    id: 'onboarding-offboarding',
    termEn: 'Onboarding & Offboarding Lifecycle',
    termFr: 'Cycle d\'arrivée et de départ des collaborateurs (Gestion des habilitations)',
    officialSource: 'ISO 27001 (A.6) / SOC 2 CC6.2-CC6.3',
    category: 'securite-technique',
    categoryLabel: 'Contrôles & IAM',
    definitionFr: 'Processus formalisé régissant l\'attribution des accès lors de l\'embauche (onboarding), la modification des droits lors d\'un changement de poste (movers), et la révocation immédiate et exhaustive des accès lors de la rupture de contrat (offboarding).',
    translationTrapFr: 'Le motif d\'échec numéro 1 en audit SOC 2 est l\'oubli de révocation des accès d\'un ancien salarié dans un délai de 24h à 48h après son départ physique de l\'entreprise.',
    practicalUsageFr: '« Grâce à l\'intégration SCIM entre le SIRH et Okta, l\'offboarding d\'un salarié révoque l\'intégralité de ses 27 comptes SaaS en moins de 60 secondes. »'
  },
  {
    id: 'four-eye-peer-review',
    termEn: 'Four-Eye Principle / Peer Code Review',
    termFr: 'Principe des quatre yeux / Revue par les pairs',
    officialSource: 'ISO 27001 (A.8.28) / SOC 2 CC8.1',
    category: 'securite-technique',
    categoryLabel: 'Contrôles & IAM',
    definitionFr: 'Règle de séparation des pouvoirs imposant qu\'aucune modification critique (code source, virement bancaire, changement de configuration réseau) ne puisse être mise en production par une seule personne sans la revue et l\'approbation formelle d\'un second regard qualifié.',
    translationTrapFr: 'Ce contrôle est systématiquement audité dans les entreprises de logiciel (SaaS) : l\'auditeur vérifie sur un échantillon aléatoire de 25 déploiements GitHub qu\'aucun développeur n\'a fusionné (mergé) son propre code directement sur la branche principale.',
    practicalUsageFr: '« La règle des 4 yeux est configurée comme bloquante sur GitHub : toute Pull Request requiert obligatoirement la signature d\'un pair senior avant déploiement sur la production AWS. »'
  },

  // --- CONTRATS & SOUS-TRAITANCE (TIERS) ---
  {
    id: 'tprm-vrm',
    termEn: 'Third-Party Risk Management / Vendor Risk Management',
    acronymEn: 'TPRM / VRM',
    termFr: 'Gestion des risques liés aux tiers et aux fournisseurs',
    officialSource: 'NIST CSF 2.0 (GV.SC) / DORA / NIS 2',
    category: 'contrats-tiers',
    categoryLabel: 'Tiers & Sous-traitance',
    definitionFr: 'Démarche méthodologique visant à identifier, évaluer, encadrer contractuellement et surveiller les risques de sécurité et de conformité introduits par les fournisseurs, éditeurs SaaS et sous-traitants d\'une organisation.',
    translationTrapFr: '« On peut sous-traiter une tâche technique (ex: héberger sur AWS), mais on ne peut jamais sous-traiter la responsabilité légale finale (accountability). » Si AWS a une brèche, c\'est Harbor qui en répond devant ses clients.',
    practicalUsageFr: '« Le programme TPRM classe les 40 fournisseurs d\'Harbor en 3 tiers de criticité : seuls les fournisseurs de Tier 1 hébergeant des données de santé doivent impérativement fournir un rapport SOC 2 Type II annuel. »'
  },
  {
    id: 'data-processing-agreement',
    termEn: 'Data Processing Agreement / Addendum',
    acronymEn: 'DPA',
    termFr: 'Accord de sous-traitance des données à caractère personnel (Art. 28 RGPD)',
    officialSource: 'Règlement UE 2016/679 (RGPD, Art. 28)',
    category: 'contrats-tiers',
    categoryLabel: 'Tiers & Sous-traitance',
    definitionFr: 'Contrat juridique bilatéral obligatoire conclu entre un responsable de traitement et chacun de ses sous-traitants, encadrant les finalités de traitement, la confidentialité, les mesures de sécurité et les droits d\'audit.',
    translationTrapFr: 'Il est illégal de faire transiter des données personnelles de résidents européens vers un outil sans DPA signé. L\'équivalent américain sous la loi santé HIPAA est le BAA (Business Associate Agreement).',
    practicalUsageFr: '« Avant de connecter un nouvel outil SaaS d\'envoi de courriels, l\'analyste GRC vérifie la présence d\'un DPA conforme intégrant les clauses contractuelles types (SCC). »'
  },
  {
    id: 'business-associate-agreement',
    termEn: 'Business Associate Agreement',
    acronymEn: 'BAA',
    termFr: 'Accord de partenariat commercial sous la loi américaine HIPAA',
    officialSource: 'Loi fédérale US HIPAA (45 CFR § 164.502)',
    category: 'contrats-tiers',
    categoryLabel: 'Tiers & Sous-traitance',
    definitionFr: 'Contrat fédéral américain impératif conclu entre une entité médicale couverte (Covered Entity) et un prestataire technologique manipulant des données de santé protégées (ePHI), transférant l\'obligation de respecter les règles HIPAA.',
    translationTrapFr: 'Même si un cloud provider comme AWS est certifié HIPAA, les bases de données ne sont couvertes par HIPAA que SI l\'accord BAA officiel a été explicitement souscrit et signé dans la console.',
    practicalUsageFr: '« Harbor a signé un BAA avec ses 2 clients hôpitaux américains, puis a souscrit le BAA AWS pour garantir la conformité fédérale de ses bases de données de production. »'
  },
  {
    id: 'addressable-controls',
    termEn: 'Addressable Implementation Specifications',
    termFr: 'Spécifications de mise en œuvre modulables / opposables',
    officialSource: 'HIPAA Security Rule (45 CFR § 164.306)',
    category: 'contrats-tiers',
    categoryLabel: 'Tiers & Sous-traitance',
    definitionFr: 'Dans la réglementation américaine HIPAA, exigence technique que l\'organisation doit soit implémenter telle quelle, soit remplacer par une mesure alternative équivalente rigoureusement justifiée et documentée.',
    translationTrapFr: 'FAUX-AMI MAJEUR : "Addressable" ne signifie ABSOLUMENT PAS "facultatif" ou "optionnel". Cela signifie qu\'il faut obligatoirement l\'appliquer ou prouver par écrit pourquoi une solution alternative est plus adaptée.',
    practicalUsageFr: '« Le chiffrement des données au repos est qualifié d\'"addressable" sous HIPAA : Harbor ne peut pas s\'en dispenser, elle doit soit l\'activer sur AWS KMS, soit prouver que ses données ne contiennent aucun identifiant patient. »'
  },

  // --- RÉSILIENCE & CONTINUITÉ D'ACTIVITÉ ---
  {
    id: 'rto-dmia',
    termEn: 'Recovery Time Objective',
    acronymEn: 'RTO',
    termFr: 'Durée maximale d\'interruption admissible',
    acronymFr: 'DMIA',
    officialSource: 'ISO 22301 / DORA',
    category: 'continuite',
    categoryLabel: 'Résilience & Continuité',
    definitionFr: 'Durée maximale tolérable pendant laquelle un service informatique ou un processus métier peut demeurer indisponible à la suite d\'un sinistre avant que l\'impact financier ou légal ne devienne inacceptable.',
    translationTrapFr: 'Le RTO cible un objectif de temps (en heures ou jours). Il ne se décide pas arbitrairement par les ingénieurs : il découle de l\'analyse d\'impact sur l\'activité (BIA) réalisée avec les dirigeants et des engagements contractuels SLA.',
    practicalUsageFr: '« Le contrat d\'Harbor garantit un RTO de 4 heures pour son service analytique en cas de défaillance majeure d\'un datacenter AWS. »'
  },
  {
    id: 'rpo-pdma',
    termEn: 'Recovery Point Objective',
    acronymEn: 'RPO',
    termFr: 'Perte de données maximale admissible',
    acronymFr: 'PDMA',
    officialSource: 'ISO 22301 / DORA',
    category: 'continuite',
    categoryLabel: 'Résilience & Continuité',
    definitionFr: 'Quantité maximale de données qu\'une organisation peut tolérer de perdre lors d\'un incident, exprimée en durée d\'historique écoulé depuis la dernière sauvegarde intègre.',
    translationTrapFr: 'Un RPO de zéro (aucune perte tolérée) est extrêmement coûteux car il impose une réplication synchrone en temps réel sur plusieurs datacenters distants.',
    practicalUsageFr: '« Grâce aux sauvegardes incrémentales continues d\'AWS Aurora, le RPO d\'Harbor est inférieur à 5 minutes, limitant la perte de données en cas de panne brutale. »'
  },
  {
    id: 'bia',
    termEn: 'Business Impact Analysis',
    acronymEn: 'BIA',
    termFr: 'Bilan d\'impact sur l\'activité / Analyse d\'impact métier',
    officialSource: 'ISO 22301 / ISO 27031',
    category: 'continuite',
    categoryLabel: 'Résilience & Continuité',
    definitionFr: 'Démarche d\'évaluation méthodique permettant d\'identifier les activités et processus vitaux de l\'entreprise et d\'évaluer les conséquences opérationnelles, financières et réputationnelles d\'une interruption prolongée.',
    translationTrapFr: 'Le BIA est le préalable obligatoire à tout plan de continuité d\'activité (PCA) ou plan de reprise d\'activité (PRA). C\'est le BIA qui dicte les valeurs cibles du RTO et du RPO.',
    practicalUsageFr: '« Les entretiens de BIA ont montré qu\'une panne du portail client coûte 15 000 $ par heure de retard en pénalités contractuelles. »'
  }
];
