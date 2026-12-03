export interface LegalArticle {
  articleNumber: string;
  articleTitle: string;
  officialSnippet: string;
  grcInterpretation: string;
  actionItems: string[];
  severityLevel: 'Critique' | 'Élevé' | 'Moyen';
}

export interface LegalFramework {
  id: string;
  shortName: string;
  fullName: string;
  officialReference: string;
  effectiveDate: string;
  enforcementAuthority: string;
  scopeAndApplicability: string;
  maxSanction: string;
  personalLiability: boolean;
  personalLiabilityDetails?: string;
  summaryPitch: string;
  keyPillars: { title: string; description: string }[];
  articles: LegalArticle[];
  checklistForGrc: { task: string; priority: 'P1 - Immédiat' | 'P2 - 3 mois' | 'P3 - Continu' }[];
  eurLexLink: string;
}

export const LEGAL_FRAMEWORKS: LegalFramework[] = [
  {
    id: 'gdpr',
    shortName: 'RGPD / GDPR',
    fullName: 'Règlement Général sur la Protection des Données',
    officialReference: 'Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016',
    effectiveDate: '25 mai 2018 (Directement applicable sans transposition)',
    enforcementAuthority: 'Autorités nationales de protection des données (CNIL en France, DPC en Irlande, BfDI en Allemagne, CEPD au niveau UE)',
    scopeAndApplicability: 'Toute entreprise ou organisation publique/privée, établie dans l\'UE ou hors UE (extraterritorialité Art. 3.2), qui traite des données à caractère personnel de résidents européens dans le cadre d\'offres de biens/services ou du suivi de leur comportement.',
    maxSanction: 'Jusqu\'à 20 000 000 € ou 4 % du chiffre d\'affaires annuel mondial total de l\'exercice précédent (le montant le plus élevé étant retenu).',
    personalLiability: false,
    personalLiabilityDetails: 'Responsabilité financière et administrative pesant sur la personne morale (l\'entreprise), mais risque de poursuites pénales du dirigeant en droit français (Art. 226-16 du Code pénal : jusqu\'à 5 ans de prison et 300 000 € d\'amende).',
    summaryPitch: 'Le texte fondamental établissant la souveraineté des personnes sur leurs données personnelles et imposant le principe d\'Accountability (responsabilité proactive documentée).',
    keyPillars: [
      { title: 'Principes fondamentaux (Art. 5)', description: 'Licéité, loyauté, transparence, limitation des finalités, minimisation des données, exactitude, conservation limitée et intégrité/confidentialité.' },
      { title: 'Droits des personnes (Art. 12-22)', description: 'Droits d\'accès, rectification, effacement (oubli), limitation, portabilité, opposition et non-soumission à une décision automatisée.' },
      { title: 'Sécurité & Sous-traitance (Art. 28 & 32)', description: 'Contrats DPA obligatoires avec tous les tiers SaaS/cloud et mesures techniques/organisationnelles (chiffrement, résilience).' },
      { title: 'Gestion des violations (Art. 33 & 34)', description: 'Notification obligatoire à l\'autorité de contrôle sous 72 heures au plus tard après en avoir pris connaissance.' }
    ],
    articles: [
      {
        articleNumber: 'Article 5',
        articleTitle: 'Principes relatifs au traitement des données à caractère personnel',
        officialSnippet: '« Les données à caractère personnel doivent être : a) traitées de manière licite, loyale et transparente [...]; b) collectées pour des finalités déterminées, explicites et légitimes [...]; c) adéquates, pertinentes et limitées à ce qui est nécessaire au regard des finalités (minimisation des données) [...]; e) conservées pendant une durée n\'excédant pas celle nécessaire [...]; f) traitées de façon à garantir une sécurité appropriée [...]. Le responsable du traitement est responsable du respect du paragraphe 1 et est en mesure de démontrer que celui-ci est respecté (responsabilité). »',
        grcInterpretation: 'L\'analyste GRC doit instaurer une gouvernance où chaque nouveau champ de base de données fait l\'objet d\'une justification stricte de finalité. La minimisation interdit la collecte opportuniste ("au cas où"). L\'Accountability impose de pouvoir prouver la conformité à tout moment aux auditeurs et à la CNIL.',
        actionItems: [
          'Réaliser une revue annuelle des formulaires de collecte (web, app, API) pour supprimer les champs superflus.',
          'Établir une matrice de durées de conservation (Data Retention Policy) et automatiser la purge ou l\'archivage intermédiaire.',
          'Consigner les consentements ou l\'intérêt légitime dans un journal d\'audit inaltérable.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 25',
        articleTitle: 'Protection des données dès la conception et par défaut (Privacy by Design / by Default)',
        officialSnippet: '« Le responsable du traitement met en œuvre, tant au moment de la détermination des moyens du traitement qu\'au moment du traitement lui-même, des mesures techniques et organisationnelles appropriées, telles que la pseudonymisation [...]. Le responsable du traitement met en œuvre les mesures techniques et organisationnelles appropriées pour garantir que, par défaut, seules les données à caractère personnel qui sont nécessaires sont traitées. »',
        grcInterpretation: 'Intégration du GRC directement dans le cycle de vie de développement logiciel (SDLC). Les options par défaut des applications doivent toujours être les plus protectrices de la vie privée. Aucun profilage ni tracking sans action délibérée de l\'utilisateur.',
        actionItems: [
          'Mettre en place une "Privacy Gate" dans le pipeline CI/CD avant toute mise en production d\'une nouvelle feature.',
          'Vérifier que les configurations SaaS et cookies activent par défaut la restriction maximale.',
          'Former les ingénieurs logiciels et Product Managers aux patrons de conception respectueux de la vie privée.'
        ],
        severityLevel: 'Élevé'
      },
      {
        articleNumber: 'Article 28',
        articleTitle: 'Sous-traitant (Obligation de contrat DPA)',
        officialSnippet: '« Le traitement par un sous-traitant est régi par un contrat ou un autre acte juridique [...] qui lie le sous-traitant à l\'égard du responsable du traitement, définit l\'objet et la durée du traitement, la nature et la finalité du traitement, le type de données à caractère personnel et les catégories de personnes concernées [...]. Le sous-traitant ne recrute pas un autre sous-traitant sans l\'autorisation écrite préalable du responsable du traitement [...]. »',
        grcInterpretation: 'Au cœur de la pratique GRC : interdiction formelle de faire appel à un prestataire cloud (AWS, Azure, GCP, Salesforce, SendGrid, etc.) sans un contrat de traitement des données (DPA) dûment signé reprenant les clauses obligatoires de l\'Art. 28.',
        actionItems: [
          'Recenser tous les sous-traitants TIC et SaaS dans un registre centralisé des tiers (TPRM).',
          'Vérifier la présence et la validité du DPA pour chaque outil (y compris les outils freemium utilisés par les équipes).',
          'Vérifier les mécanismes de transfert hors EEE (Clauses Contractuelles Types CCT/SCC, Data Privacy Framework).'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 30',
        articleTitle: 'Registre des activités de traitement',
        officialSnippet: '« Chaque responsable du traitement et, le cas échéant, le représentant du responsable du traitement, tiennent un registre des activités de traitement effectuées sous leur responsabilité. Ce registre contient : le nom et les coordonnées du responsable [...], les finalités du traitement, une description des catégories de personnes concernées et des données [...], les catégories de destinataires [...], les transferts vers des pays tiers [...], les délais prévus pour l\'effacement [...], une description générale des mesures de sécurité techniques et organisationnelles. »',
        grcInterpretation: 'Le registre des traitements est la pièce maîtresse réclamée immédiatement par la CNIL ou un auditeur externe. Il cartographie l\'intégralité des flux de données de l\'entreprise.',
        actionItems: [
          'Maintenir le registre Art. 30 à jour avec une revue semestrielle auprès de chaque direction métier.',
          'Lier chaque fiche de traitement aux risques identifiés dans le registre des risques.',
          'Identifier les traitements à risque nécessitant une AIPD (Art. 35).'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 32',
        articleTitle: 'Sécurité du traitement',
        officialSnippet: '« Compte tenu de l\'état des connaissances, des coûts de mise en œuvre et de la nature, de la portée, du contexte et des finalités du traitement ainsi que des risques [...], le responsable du traitement et le sous-traitant mettent en œuvre les mesures techniques et organisationnelles appropriées afin de garantir un niveau de sécurité adapté au risque, comprenant entre autres : a) la pseudonymisation et le chiffrement [...]; b) des moyens permettant de garantir la confidentialité, l\'intégrité, la disponibilité et la résilience constantes [...]; c) des moyens permettant de rétablir la disponibilité des données et l\'accès à celles-ci dans des délais appropriés [...]; d) une procédure visant à tester, à analyser et à évaluer régulièrement l\'efficacité [...]. »',
        grcInterpretation: 'L\'article qui fait le pont direct entre conformité légale et cybersécurité technique. Il impose le chiffrement au repos et en transit, la gestion des sauvegardes testées (RTO/RPO), et des tests de pénétration réguliers.',
        actionItems: [
          'Généraliser le chiffrement TLS 1.3 en transit et AES-256 au repos pour toutes les bases et buckets de stockage.',
          'Tester la restauration des sauvegardes au moins 2 fois par an avec PV d\'exercice.',
          'Déployer l\'authentification multifacteur (MFA) sur 100 % des accès administratifs et applicatifs.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 33 & 34',
        articleTitle: 'Notification d\'une violation de données personnelles à l\'autorité et aux personnes',
        officialSnippet: '« En cas de violation de données à caractère personnel, le responsable du traitement en notifie la violation à l\'autorité de contrôle compétente [...] sans retard indu et, si possible, 72 heures au plus tard après en avoir pris connaissance [...]. Lorsqu\'une violation est susceptible d\'engendrer un risque élevé pour les droits et libertés [...], le responsable du traitement communique la violation à la personne concernée dans les meilleurs délais. »',
        grcInterpretation: 'L\'analyste GRC doit avoir préparé en amont un Incident Response Plan (IRP) rôdé, avec un template de déclaration CNIL pré-rempli et une cellule de crise identifiée.',
        actionItems: [
          'Établir une procédure d\'escalade d\'incident cyber garantissant la qualification en moins de 12 heures.',
          'Documenter un registre interne de toutes les violations de données (même celles non notifiées à la CNIL, Art. 33.5).',
          'Réaliser au moins un exercice de simulation de brèche de données par an avec le DPO et le CISO.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 35',
        articleTitle: 'Analyse d\'impact relative à la protection des données (AIPD / DPIA)',
        officialSnippet: '« Lorsqu\'un type de traitement, en particulier par le recours à de nouvelles technologies, et compte tenu de la nature, de la portée, du contexte et des finalités du traitement, est susceptible d\'engendrer un risque élevé pour les droits et libertés des personnes physiques, le responsable du traitement effectue, préalablement au traitement, une évaluation de l\'impact des opérations de traitement envisagées sur la protection des données. »',
        grcInterpretation: 'Obligatoire dès qu\'il y a profilage à grande échelle, surveillance systématique ou traitement de données sensibles (santé, biométrie, opinions politiques). Méthode formalisée requise.',
        actionItems: [
          'Utiliser l\'outil PIA officiel de la CNIL pour structurer les analyses.',
          'Soumettre l\'AIPD à l\'approbation formelle du DPO.',
          'Si le risque résiduel reste élevé après mesures, saisir obligatoirement la CNIL pour consultation préalable (Art. 36).'
        ],
        severityLevel: 'Élevé'
      }
    ],
    checklistForGrc: [
      { task: 'Désigner formellement un DPO (interne ou externe) si requis par l\'Art. 37', priority: 'P1 - Immédiat' },
      { task: 'Tenir à jour le registre des activités de traitement (Art. 30)', priority: 'P1 - Immédiat' },
      { task: 'Signer un contrat DPA conforme Art. 28 avec 100 % des sous-traitants cloud & SaaS', priority: 'P1 - Immédiat' },
      { task: 'Formaliser la procédure de notification de brèche sous 72h (Art. 33)', priority: 'P1 - Immédiat' },
      { task: 'Conduire les AIPD / DPIA sur les flux à risque élevé (notamment données de santé)', priority: 'P2 - 3 mois' },
      { task: 'Mettre en place la politique de durées de conservation et purge automatique', priority: 'P2 - 3 mois' },
      { task: 'Former annuellement 100 % des salariés à la protection des données personnelles', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R0679'
  },
  {
    id: 'nis2',
    shortName: 'Directive NIS 2',
    fullName: 'Directive sur la sécurité des réseaux et des systèmes d\'information 2',
    officialReference: 'Directive (UE) 2022/2555 du Parlement européen et du Conseil du 14 décembre 2022',
    effectiveDate: 'Transposition dans les lois nationales requise d\'ici octobre 2024',
    enforcementAuthority: 'Autorités nationales de cybersécurité (ANSSI en France, BSI en Allemagne, CCN en Espagne, etc.)',
    scopeAndApplicability: 'Plus de 18 secteurs de l\'économie divisés en Entités Essentielles (EE) et Entités Importantes (EI) : énergie, transports, santé, eau, banque, marchés financiers, infrastructures numériques (DNS, Cloud, Datacenters), télécoms, gestion des déchets, chimie, agroalimentaire, fabrication de dispositifs médicaux et informatique.',
    maxSanction: 'EE : Jusqu\'à 10 000 000 € ou 2 % du CA annuel mondial. EI : Jusqu\'à 7 000 000 € ou 1,4 % du CA annuel mondial.',
    personalLiability: true,
    personalLiabilityDetails: 'Responsabilité personnelle directe des organes de direction (PDG, directeurs généraux, membres du directoire) pour non-respect des obligations de cybersécurité, avec possibilité d\'interdiction temporaire d\'exercer des fonctions de direction.',
    summaryPitch: 'La directive qui fait de la cybersécurité une obligation légale de gouvernance C-Level avec sanctions personnelles et renforcement draconien de la chaîne d\'approvisionnement.',
    keyPillars: [
      { title: 'Gouvernance & Responsabilité C-Level (Art. 20)', description: 'Approbation obligatoire des mesures de sécurité par les dirigeants et formation obligatoire continue aux cyber-risques.' },
      { title: 'Mesures obligatoires de gestion des risques (Art. 21)', description: 'Socle obligatoire de 10 catégories de mesures (PSSI, continuité, supply chain, chiffrement, MFA, hygiène cyber).' },
      { title: 'Notification des incidents en 3 étapes (Art. 23)', description: 'Alerte précoce en 24h, notification formelle en 72h, et rapport final sous 1 mois à l\'ANSSI / CSIRT national.' },
      { title: 'Sécurité de la chaîne d\'approvisionnement (Supply Chain)', description: 'Évaluation obligatoire de la posture cyber des fournisseurs de services et éditeurs logiciels tiers.' }
    ],
    articles: [
      {
        articleNumber: 'Article 20',
        articleTitle: 'Gouvernance et responsabilité des organes de direction',
        officialSnippet: '« Les organes de direction des entités essentielles et des entités importantes approuvent les mesures de gestion des risques de cybersécurité prises par ces entités [...], supervisent leur mise en œuvre et peuvent être tenus pour responsables de la violation par les entités desdites obligations. Les membres des organes de direction des entités sont tenus de suivre une formation afin d\'acquérir des connaissances et des compétences suffisantes pour recenser les risques et évaluer les pratiques de gestion des risques de cybersécurité. »',
        grcInterpretation: 'Changement de paradigme historique : la cybersécurité n\'est plus un sujet délégué au seul DSI. Le conseil d\'administration et le CEO doivent signer formellement la stratégie cyber et assister à des sessions de formation certifiées. L\'analyste GRC prépare les dossiers de décision C-Level.',
        actionItems: [
          'Organiser une formation cyber annuelle dédiée aux membres du Comité de Direction et du Conseil d\'Administration.',
          'Faire approuver formellement la Politique de Sécurité des Systèmes d\'Information (PSSI) par le CEO.',
          'Consigner les arbitrages de risques signés dans le registre de gouvernance.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 21',
        articleTitle: 'Mesures de gestion des risques de cybersécurité (Le socle des 10 exigences)',
        officialSnippet: '« Les entités essentielles et importantes prennent des mesures techniques, opérationnelles et organisationnelles appropriées et proportionnées pour gérer les risques [...]. Ces mesures comprennent au moins : a) des politiques relatives à l\'analyse des risques et à la sécurité des systèmes d\'information; b) la gestion des incidents; c) la continuité des activités (sauvegardes, reprise après sinistre, gestion de crise); d) la sécurité de la chaîne d\'approvisionnement [...]; e) la sécurité de l\'acquisition, du développement et de la maintenance des réseaux et des systèmes [...]; f) des politiques et procédures pour évaluer l\'efficacité des mesures [...]; g) des pratiques de base en matière d\'hygiène informatique et de formation à la cybersécurité; h) des politiques et des procédures relatives à l\'utilisation de la cryptographie et, le cas échéant, du chiffrement; i) la sécurité des ressources humaines, les politiques de contrôle d\'accès et la gestion des actifs; j) l\'utilisation de solutions d\'authentification à plusieurs facteurs (MFA) ou d\'authentification continue [...]. »',
        grcInterpretation: 'L\'Article 21 est la "bible" opérationnelle de l\'analyste GRC pour NIS 2. Chacun des 10 alinéas doit correspondre à une politique écrite, un ensemble de contrôles vérifiés et des métriques d\'efficacité.',
        actionItems: [
          'Déployer le MFA sur tous les accès distants et administratifs sans exception.',
          'Formaliser le Plan de Continuité d\'Activité (PCA/PRA) et tester le basculement annuel.',
          'Établir un processus formel de gestion des vulnérabilités avec patch management sous SLA contractuel.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 21.2 (d)',
        articleTitle: 'Sécurité de la chaîne d\'approvisionnement et des relations avec les tiers',
        officialSnippet: '« Les entités tiennent compte des vulnérabilités propres à chaque prestataire direct de services et fournisseur, de la qualité globale et des pratiques de cybersécurité de leurs produits et des services de cybersécurité, y compris de leurs procédures de développement sécurisé. »',
        grcInterpretation: 'Les entreprises régies par NIS 2 ont l\'obligation légale d\'auditer la cybersécurité de tous leurs fournisseurs de logiciels et de services cloud. Par ricochet, toute startup ou éditeur SaaS vendant à une entité NIS 2 doit prouver sa conformité sous peine d\'exclusion des contrats.',
        actionItems: [
          'Soumettre un questionnaire d\'évaluation cyber approfondi à tous les fournisseurs tiers critiques.',
          'Exiger la fourniture d\'un rapport SOC 2 Type II ou d\'une certification ISO 27001 dans les contrats fournisseurs.',
          'Insérer des clauses contractuelles de droit d\'audit et de notification d\'incident sous 24h.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 23',
        articleTitle: 'Obligations de signalement et calendrier d\'alerte (24h / 72h / 1 mois)',
        officialSnippet: '« Les entités notifient sans retard indu au CSIRT ou à l\'autorité compétente tout incident qui a un impact significatif : a) une alerte précoce dans les 24 heures après avoir eu connaissance de l\'incident significatif [...]; b) une notification d\'incident dans les 72 heures [...]; c) un rapport final au plus tard un mois après la soumission de la notification d\'incident. »',
        grcInterpretation: 'Le calendrier 24h est le plus strict jamais imposé en Europe. L\'alerte précoce doit préciser si l\'incident est susceptible d\'être causé par un acte illicite et s\'il pourrait avoir un impact transfrontière.',
        actionItems: [
          'Établir un canal direct pré-configuré vers le portail de télédéclaration de l\'ANSSI.',
          'Formaliser les seuils de gravité qualifiant un "incident significatif" (arrêt de service, pertes financières, impact sur tiers).',
          'Tester la chaîne d\'alerte en moins de 18 heures lors d\'exercices de crise semestriels.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 34',
        articleTitle: 'Sanctions administratives et responsabilité des dirigeants',
        officialSnippet: '« Les États membres veillent à ce que les autorités compétentes aient le pouvoir d\'imposer aux personnes physiques responsables [...] d\'ordonner la suspension temporaire de la certification ou de l\'autorisation accordée à l\'entité, voire l\'interdiction temporaire pour toute personne exerçant des responsabilités dirigeantes au niveau de directeur général ou de représentant légal d\'exercer des fonctions de direction au sein de ladite entité. »',
        grcInterpretation: 'La sanction d\'interdiction d\'exercer est l\'arme ultime qui a convaincu les comités de direction d\'accorder les budgets réclamés par les analystes GRC et RSSI.',
        actionItems: [
          'Présenter une note de synthèse juridique au Board détaillant l\'exposition personnelle des mandataires sociaux.',
          'Souscrire une assurance responsabilité des dirigeants (RCMS) en vérifiant les exclusions relatives aux cyber-sanctions.'
        ],
        severityLevel: 'Élevé'
      }
    ],
    checklistForGrc: [
      { task: 'Qualifier l\'entité en Entité Essentielle (EE) ou Entité Importante (EI) selon les seuils sectoriels', priority: 'P1 - Immédiat' },
      { task: 'Sensibiliser et faire former formellement les membres du Conseil d\'Administration (Art. 20)', priority: 'P1 - Immédiat' },
      { task: 'Vérifier la couverture des 10 mesures obligatoires de gestion des risques (Art. 21)', priority: 'P1 - Immédiat' },
      { task: 'Adapter l\'Incident Response Plan au jalon d\'alerte précoce 24h auprès de l\'ANSSI (Art. 23)', priority: 'P1 - Immédiat' },
      { task: 'Auditer l\'ensemble des prestataires tiers de la chaîne d\'approvisionnement (Supply Chain Art. 21.2.d)', priority: 'P2 - 3 mois' },
      { task: 'Tester le plan de continuité et reprise d\'activité (PCA/PRA)', priority: 'P2 - 3 mois' },
      { task: 'Mettre en œuvre des audits de sécurité et tests d\'intrusion réguliers', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32022L2555'
  },
  {
    id: 'dora',
    shortName: 'DORA',
    fullName: 'Règlement sur la résilience opérationnelle numérique du secteur financier',
    officialReference: 'Règlement (UE) 2022/2554 du Parlement européen et du Conseil du 14 décembre 2022',
    effectiveDate: '17 janvier 2025 (Directement applicable sans transposition)',
    enforcementAuthority: 'Autorités européennes de surveillance (ABE/EBA, AEAPP/EIOPA, AEMF/ESMA) et régulateurs nationaux (ACPR, AMF, BCE)',
    scopeAndApplicability: 'Plus de 22 000 institutions financières dans l\'UE (banques, assurances, fonds d\'investissement, établissements de paiement, plateformes de crypto-actifs) ET les prestataires tiers critiques de services TIC (hyperscalers cloud, éditeurs de logiciels bancaires et analytiques SaaS).',
    maxSanction: 'Sanctions administratives des régulateurs financiers nationaux. Pour les prestataires TIC tiers critiques (CTPP), astreintes journalières pouvant atteindre 1 % de leur CA mondial moyen quotidien pendant jusqu\'à 6 mois.',
    personalLiability: true,
    personalLiabilityDetails: 'L\'organe de direction de l\'entité financière porte la responsabilité finale de la gestion du risque TIC (Art. 5.2).',
    summaryPitch: 'Le cadre européen unique qui harmonise la résilience opérationnelle du monde financier et met sous surveillance directe les géants du cloud et fournisseurs SaaS.',
    keyPillars: [
      { title: '1. Gestion des risques TIC (Art. 5-16)', description: 'Stratégie formelle de résilience, protection des systèmes, tolérance aux pannes, RTO/RPO stricts et PCA testé.' },
      { title: '2. Gestion & Notification des incidents TIC (Art. 17-23)', description: 'Classification harmonisée des incidents majeurs et déclaration immédiate aux autorités de supervision.' },
      { title: '3. Tests de résilience opérationnelle (Art. 24-27)', description: 'Tests annuels et tests avancés de pénétration guidés par la menace (TLPT - Threat-Led Penetration Testing / TIBER-EU).' },
      { title: '4. Risque lié aux tiers prestataires TIC (Art. 28-44)', description: 'Registre d\'information sur les prestataires tiers, clauses contractuelles obligatoires et stratégie de sortie (Exit strategy).' },
      { title: '5. Partage d\'informations sur les cybermenaces (Art. 45)', description: 'Accords volontaires d\'échange de renseignements sur les menaces (Threat Intelligence) entre pairs financiers.' }
    ],
    articles: [
      {
        articleNumber: 'Article 5',
        articleTitle: 'Gouvernance et organisation : responsabilité ultime du Board',
        officialSnippet: '« L\'organe de direction de l\'entité financière définit, approuve, supervise et est responsable de la mise en œuvre de toutes les dispositions relatives au cadre de gestion des risques TIC [...]. Les membres de l\'organe de direction suivent régulièrement une formation spécifique afin d\'acquérir et de maintenir des connaissances et des compétences suffisantes pour comprendre et évaluer les risques TIC. »',
        grcInterpretation: 'Tout comme NIS 2, DORA sanctuarise la responsabilité de l\'organe de direction. Le Board doit approuver la politique de résilience, les budgets informatiques et la politique de recours aux prestataires cloud.',
        actionItems: [
          'Instaurer un reporting trimestriel des métriques de résilience TIC directement au Comité des Risques.',
          'Consigner l\'approbation de la politique de gestion des risques tiers TIC par le Board.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 11 & 12',
        articleTitle: 'Continuité des activités TIC, RTO et RPO',
        officialSnippet: '« Les entités financières mettent en place un plan de continuité des activités TIC [...]. Ce plan est conçu pour limiter les perturbations au minimum, préserver les fonctions critiques ou importantes et permettre la reprise dans des délais d\'indisponibilité maximaux acceptables (RTO) et avec une perte de données maximale acceptable (RPO). »',
        grcInterpretation: 'Chaque application supportant une fonction financière critique doit se voir attribuer des objectifs stricts de RTO (Recovery Time Objective) et RPO (Recovery Point Objective), documentés et testés.',
        actionItems: [
          'Calculer et auditer le RTO et RPO de chaque service applicatif en production.',
          'Conduire des tests de basculement vers l\'environnement de secours au moins une fois par an.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 26 & 27',
        articleTitle: 'Tests avancés de pénétration guidés par la menace (TLPT / TIBER-EU)',
        officialSnippet: '« Les entités financières identifiées effectuent, au moins tous les trois ans, des tests avancés au moyen de tests de pénétration fondés sur la menace (TLPT) [...]. Ces tests couvrent au moins les fonctions critiques ou importantes et sont menés sur des systèmes de production en direct [...]. Les prestataires tiers de services TIC sont tenus de coopérer pleinement à ces tests. »',
        grcInterpretation: 'Les tests TLPT (framework TIBER) simulent une attaque hostile sophistiquée par une équipe de Red Teaming certifiée. Les fournisseurs SaaS critiques doivent contractuellement autoriser et faciliter ces tests.',
        actionItems: [
          'Programmer l\'exercice triennal TLPT avec un prestataire Red Team accrédité.',
          'Vérifier que les contrats avec les hébergeurs prévoient une clause explicite de coopération aux tests TLPT.'
        ],
        severityLevel: 'Élevé'
      },
      {
        articleNumber: 'Article 28 & 30',
        articleTitle: 'Gestion du risque lié aux tiers prestataires TIC et clauses contractuelles clés',
        officialSnippet: '« Les entités financières gèrent le risque lié aux tiers TIC [...]. Elles tiennent un registre d\'information sur tous les accords contractuels d\'utilisation de services TIC fournis par des prestataires tiers [...]. Les contrats contiennent obligatoirement : une description complète des services, les lieux de traitement et de stockage des données, des engagements stricts sur le niveau de service (SLA), des droits complets d\'accès, d\'inspection et d\'audit, ainsi que des stratégies de sortie (exit plans) et des périodes de transition ordonnées. »',
        grcInterpretation: 'L\'analyste GRC doit auditer la clause de sortie (réversibilité des données) et vérifier qu\'aucun "Vendor Lock-in" n\'empêche la banque de migrer vers un prestataire alternatif en cas de défaillance.',
        actionItems: [
          'Construire et maintenir le "Registre d\'Information DORA" recensant 100 % des contrats TIC tiers.',
          'Formaliser un Plan de Sortie (Exit Strategy) pour chaque prestataire TIC soutenant une fonction critique.',
          'Vérifier que tous les contrats incluent le droit d\'audit sans restriction pour le régulateur et la banque.'
        ],
        severityLevel: 'Critique'
      }
    ],
    checklistForGrc: [
      { task: 'Établir et maintenir le Registre d\'Information des prestataires tiers TIC (Art. 28)', priority: 'P1 - Immédiat' },
      { task: 'Revoir 100 % des contrats avec les prestataires cloud/SaaS pour intégrer les clauses Art. 30', priority: 'P1 - Immédiat' },
      { task: 'Définir formellement les RTO et RPO pour toutes les fonctions critiques (Art. 11)', priority: 'P1 - Immédiat' },
      { task: 'Mettre en place la procédure de classification et signalement d\'incidents TIC (Art. 19)', priority: 'P1 - Immédiat' },
      { task: 'Élaborer une stratégie de sortie (Exit Plan) et réversibilité pour les services cloud critiques', priority: 'P2 - 3 mois' },
      { task: 'Préparer la campagne de tests TLPT / TIBER-EU avec les fournisseurs tiers', priority: 'P2 - 3 mois' },
      { task: 'Présenter la revue annuelle de résilience opérationnelle au Comité des Risques', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32022R2554'
  },
  {
    id: 'ai-act',
    shortName: 'EU AI ACT',
    fullName: 'Législation européenne sur l\'intelligence artificielle',
    officialReference: 'Règlement (UE) 2024/1689 du Parlement européen et du Conseil du 13 juin 2024',
    effectiveDate: 'Entrée en vigueur août 2024, application échelonnée (février 2025 pour les interdictions, août 2025 pour l\'IA générative/GPAI, août 2026/2027 pour le Haut Risque)',
    enforcementAuthority: 'Bureau européen de l\'IA (AI Office) au sein de la Commission européenne et autorités nationales de surveillance',
    scopeAndApplicability: 'Fournisseurs (développeurs) et déployeurs (utilisateurs professionnels) de systèmes d\'IA établis dans l\'UE ou dont les résultats des systèmes d\'IA sont utilisés dans l\'UE.',
    maxSanction: 'Jusqu\'à 35 000 000 € ou 7 % du CA annuel mondial pour utilisation d\'IA interdite. Jusqu\'à 15 000 000 € ou 3 % pour non-respect des règles sur les systèmes à haut risque.',
    personalLiability: false,
    personalLiabilityDetails: 'Responsabilité de la personne morale, mais obligation d\'auditabilité et de désignation de responsables qualifiés pour la supervision humaine.',
    summaryPitch: 'Le premier cadre légal mondial contraignant régissant l\'intelligence artificielle selon une approche graduée en 4 niveaux de risques.',
    keyPillars: [
      { title: '1. Risque Inacceptable (Art. 5)', description: 'Pratiques d\'IA strictement interdites (notation sociale, manipulation comportementale, biométrie en temps réel dans l\'espace public).' },
      { title: '2. Haut Risque (Art. 6-15)', description: 'Systèmes critiques (recrutement, crédit, santé, justice, infrastructures) soumis à de lourdes exigences techniques et documentaires.' },
      { title: '3. Risque Spécifique de Transparence (Art. 50)', description: 'Obligation d\'informer les utilisateurs de l\'interaction avec une IA (chatbots, deepfakes, contenus générés).' },
      { title: '4. Modèles d\'IA à usage général (GPAI - Art. 51-56)', description: 'Obligations pesant sur les créateurs de modèles de fondation (documentation, copyright, risque systémique).' }
    ],
    articles: [
      {
        articleNumber: 'Article 5',
        articleTitle: 'Pratiques d\'intelligence artificielle interdites',
        officialSnippet: '« Sont interdits : la mise sur le marché, la mise en service ou l\'utilisation d\'un système d\'IA qui recourt à des techniques subliminales [...] causant un préjudice physique ou psychologique; les systèmes d\'évaluation sociale (social scoring); les systèmes d\'identification biométrique à distance "en temps réel" dans des espaces accessibles au public à des fins répressives [...]. »',
        grcInterpretation: 'L\'analyste GRC doit faire un inventaire exhaustif et s\'assurer qu\'aucun projet R&D ou marketing interne n\'utilise ces techniques prohibées.',
        actionItems: [
          'Réaliser une revue de conformité Art. 5 sur tous les modèles d\'IA en production et en laboratoire.',
          'Consigner l\'absence d\'usage interdit dans la charte éthique IA de l\'entreprise.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Articles 9 & 10',
        articleTitle: 'Gestion des risques et gouvernance des données pour l\'IA à Haut Risque',
        officialSnippet: '« Un système de gestion des risques est établi, mis en œuvre, documenté et tenu à jour pour les systèmes d\'IA à haut risque [...]. Les jeux de données d\'entraînement, de validation et de test sont soumis à des pratiques appropriées de gouvernance et de gestion des données [...]. Ils sont pertinents, suffisamment représentatifs et, dans toute la mesure du possible, exempts d\'erreurs et complets compte tenu de la finalité prévue. »',
        grcInterpretation: 'Obligation d\'analyser les biais statistiques des jeux de données d\'entraînement, de tracer leur provenance et de documenter la méthode de nettoyage des données.',
        actionItems: [
          'Documenter les fiches de métadonnées (Datasheets for Datasets) pour chaque modèle entraîné.',
          'Mettre en œuvre des tests formels de détection de biais et de discrimination algorithmique.',
          'Aligner le système de management de l\'IA sur la norme certifiable ISO/IEC 42001.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 14',
        articleTitle: 'Contrôle humain (Human-in-the-loop)',
        officialSnippet: '« Les systèmes d\'IA à haut risque sont conçus et développés de manière à pouvoir être surveillés efficacement par des personnes physiques pendant leur période d\'utilisation [...]. Les personnes chargées du contrôle humain doivent être en mesure de comprendre les capacités et limites du système, de ne pas se fier aveuglément à la sortie ("automation bias"), et de pouvoir interrompre le système ("bouton d\'arrêt d\'urgence"). »',
        grcInterpretation: 'Interdiction de l\'automatisation aveugle pour les décisions à fort impact. Un être humain qualifié doit avoir la possibilité matérielle de rejeter ou modifier la décision de l\'algorithme.',
        actionItems: [
          'Intégrer une étape de validation humaine systématique dans les workflows décisionnels assistés par IA.',
          'Former les opérateurs humains à l\'esprit critique face aux suggestions de l\'IA pour éviter le biais d\'automatisation.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 50',
        articleTitle: 'Obligations de transparence pour les systèmes d\'IA générative',
        officialSnippet: '« Les fournisseurs veillent à ce que les systèmes d\'IA destinés à interagir directement avec des personnes physiques soient conçus de manière à informer celles-ci qu\'elles interagissent avec un système d\'IA [...]. Les contenus audio, image, vidéo ou texte générés artificiellement (deepfakes) doivent être marqués de façon lisible par machine et détectables comme ayant été générés par une IA. »',
        grcInterpretation: 'Les chatbots, assistants virtuels et générateurs de médias doivent afficher une mention claire et explicite.',
        actionItems: [
          'Ajouter une mention visible "Généré par une intelligence artificielle" sur toutes les interfaces conversationnelles.',
          'Implémenter des métadonnées de filigrane numérique (watermarking / C2PA) sur les images et documents générés.'
        ],
        severityLevel: 'Élevé'
      }
    ],
    checklistForGrc: [
      { task: 'Établir le registre centralisé de tous les systèmes d\'IA utilisés ou développés dans l\'entreprise', priority: 'P1 - Immédiat' },
      { task: 'Qualifier chaque système dans la matrice des 4 niveaux de risques de l\'AI Act', priority: 'P1 - Immédiat' },
      { task: 'Vérifier l\'absence totale de pratiques d\'IA interdites (Art. 5)', priority: 'P1 - Immédiat' },
      { task: 'Mettre en conformité les mentions de transparence des chatbots et outils génératifs (Art. 50)', priority: 'P1 - Immédiat' },
      { task: 'Structurer le dossier technique et la gouvernance des données pour les systèmes à Haut Risque (Art. 10-11)', priority: 'P2 - 3 mois' },
      { task: 'Mettre en place la supervision humaine effective (Human-in-the-loop - Art. 14)', priority: 'P2 - 3 mois' },
      { task: 'Étudier l\'alignement avec la norme ISO/IEC 42001 (AIMS)', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32024R1689'
  },
  {
    id: 'eu-mdr',
    shortName: 'EU MDR',
    fullName: 'Règlement européen relatif aux dispositifs médicaux',
    officialReference: 'Règlement (UE) 2017/745 du Parlement européen et du Conseil du 5 avril 2017',
    effectiveDate: 'Pleinement applicable depuis le 26 mai 2021',
    enforcementAuthority: 'Organismes Notifiés (Notified Bodies accrédités : LNE/G-MED, TÜV SÜD, BSI...) et agences nationales de santé (ANSM en France)',
    scopeAndApplicability: 'Tout dispositif médical commercialisé dans l\'UE, y compris expressément les logiciels médicaux autonomes (SaMD - Software as a Medical Device) utilisés à des fins de diagnostic, prédiction, pronostic ou traitement.',
    maxSanction: 'Retrait immédiat du marquage CE (interdisant la vente dans toute l\'Union européenne), rappels de produits, et sanctions pénales nationales.',
    personalLiability: true,
    personalLiabilityDetails: 'Responsabilité pénale des dirigeants et de la "Personne Responsable du Respect de la Réglementation" (PRRC - Art. 15) en cas de défaillance clinique causant un préjudice.',
    summaryPitch: 'La réglementation qui transforme un logiciel d\'analytique de santé en dispositif médical certifié avec exigences drastiques de cybersécurité et de traçabilité clinique.',
    keyPillars: [
      { title: 'Qualification & Classification SaMD (Règle 11 Annexe VIII)', description: 'Tout logiciel fournissant des informations servant à prendre des décisions à des fins diagnostiques ou thérapeutiques est classé au moins en classe IIa, IIb ou III.' },
      { title: 'Cybersécurité tout au long du cycle de vie (MDCG 2019-16)', description: 'Exigences formelles de sécurité dès la conception, gestion du risque cyber clinique et plan de surveillance post-marché (PMS).' },
      { title: 'Norme CEI 62304 & ISO 13485', description: 'Processus de cycle de vie du logiciel de santé et système de management de la qualité des dispositifs médicaux.' },
      { title: 'Traçabilité UDI & EUDAMED', description: 'Identifiant Unique des Dispositifs et enregistrement dans la base européenne EUDAMED.' }
    ],
    articles: [
      {
        articleNumber: 'Annexe I, Chapitre II, Section 17.2',
        articleTitle: 'Exigences de sécurité et de performances : logiciels et cybersécurité',
        officialSnippet: '« Pour les dispositifs qui intègrent des logiciels ou pour les logiciels qui constituent des dispositifs en eux-mêmes, le logiciel est développé et fabriqué conformément à l\'état de la technique, en tenant compte des principes du cycle de développement, de la gestion des risques, y compris la sécurité de l\'information, la vérification et la validation. Les fabricants établissent des exigences minimales concernant le matériel, les caractéristiques des réseaux informatiques et les mesures de sécurité informatique, y compris la protection contre les accès non autorisés. »',
        grcInterpretation: 'Fait la jonction entre le GRC informatique et l\'ingénierie biomédicale. Le logiciel ne peut pas être mis en production sans dossier d\'analyse des risques de sécurité de l\'information aligné sur le risque patient.',
        actionItems: [
          'Documenter l\'analyse des risques de sécurité selon le guide officiel MDCG 2019-16.',
          'Établir un inventaire complet des composants tiers et librairies open-source (SBOM).',
          'Vérifier que les mécanismes de chiffrement et de contrôle d\'accès protègent les données de santé contre toute altération.'
        ],
        severityLevel: 'Critique'
      },
      {
        articleNumber: 'Article 10.9 & ISO 13485',
        articleTitle: 'Système de gestion de la qualité (SMQ) et gestion des risques cliniques',
        officialSnippet: '« Les fabricants de dispositifs [...] établissent, documentent, appliquent, maintiennent, mettent à jour et améliorent continuellement un système de gestion de la qualité [...]. Le SMQ couvre au moins : la gestion des risques (ISO 14971), l\'évaluation clinique, la surveillance après commercialisation (PMS), et la communication avec les autorités. »',
        grcInterpretation: 'L\'analyste GRC dans la MedTech doit articuler le SMSI (ISO 27001) avec le SMQ Médical (ISO 13485) et la gestion des risques cliniques (ISO 14971).',
        actionItems: [
          'Formaliser les procédures croisées entre les incidents cyber et les déclarations de matériovigilance.',
          'Consigner les revues d\'audit qualité internes obligatoires dans le dossier technique.'
        ],
        severityLevel: 'Critique'
      }
    ],
    checklistForGrc: [
      { task: 'Qualifier juridiquement si le logiciel est un SaMD sous la Règle 11 de l\'Annexe VIII', priority: 'P1 - Immédiat' },
      { task: 'Nommer la personne responsable du respect de la réglementation (PRRC - Art. 15)', priority: 'P1 - Immédiat' },
      { task: 'Mettre en place la documentation de cybersécurité conforme MDCG 2019-16 et CEI 62304', priority: 'P1 - Immédiat' },
      { task: 'Générer et auditer le SBOM (Software Bill of Materials) du produit médical', priority: 'P2 - 3 mois' },
      { task: 'Organiser le plan de surveillance après commercialisation (Post-Market Surveillance - PMS)', priority: 'P2 - 3 mois' },
      { task: 'Préparer le dossier technique pour l\'audit de l\'Organisme Notifié (marquage CE)', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32017R0745'
  },
  {
    id: 'cra',
    shortName: 'EU CRA',
    fullName: 'Règlement sur la cyber-résilience (Cyber Resilience Act)',
    officialReference: 'Règlement (UE) 2024/2847 du Parlement européen et du Conseil',
    effectiveDate: 'Adopté en 2024, applicable sur 36 mois (pleine application 2027, notification des vulnérabilités dès 2026)',
    enforcementAuthority: 'Autorités de surveillance du marché nationales et ENISA',
    scopeAndApplicability: 'Tous les produits comportant des éléments numériques connectés (matériels et logiciels) mis sur le marché européen : OS, routeurs, pare-feu, IoT, logiciels bureautiques, microcontrôleurs.',
    maxSanction: 'Jusqu\'à 15 000 000 € ou 2,5 % du CA annuel mondial, assorties du retrait et rappel des produits du marché.',
    personalLiability: false,
    personalLiabilityDetails: 'Responsabilité financière et commerciale des fabricants et distributeurs.',
    summaryPitch: 'Le règlement instaurant le marquage CE Cyber obligatoire et la fourniture systématique d\'un inventaire SBOM pour tout produit numérique.',
    keyPillars: [
      { title: 'Sécurité dès la conception', description: 'Interdiction des mots de passe par défaut, interfaces d\'administration sécurisées, minimisation de la surface d\'attaque.' },
      { title: 'Gestion continue des vulnérabilités', description: 'Fourniture obligatoire de correctifs de sécurité pendant la durée de vie du produit (minimum 5 ans).' },
      { title: 'SBOM (Software Bill of Materials)', description: 'Inventaire lisible par machine de l\'ensemble des composants logiciels et dépendances tiers.' },
      { title: 'Notification des failles activement exploitées sous 24h', description: 'Signalement immédiat à l\'ENISA et au CSIRT national.' }
    ],
    articles: [
      {
        articleNumber: 'Annexe I, Partie I',
        articleTitle: 'Exigences essentielles de cybersécurité dès la conception',
        officialSnippet: '« Les produits comportant des éléments numériques sont conçus, développés et fabriqués de manière à garantir un niveau approprié de cybersécurité fondé sur les risques [...]. Ils sont livrés sans vulnérabilités exploitables connues, avec une configuration sécurisée par défaut, y compris la possibilité de rétablir la configuration initiale d\'origine. »',
        grcInterpretation: 'Les équipes de développement logiciel doivent intégrer des tests de sécurité applicative statiques et dynamiques (SAST/DAST) obligatoires dans le pipeline CI/CD.',
        actionItems: [
          'Bannir les identifiants par défaut et forcer la personnalisation lors de l\'initialisation.',
          'Mettre en œuvre la signature cryptographique des binaires et des mises à jour (Secure Boot).'
        ],
        severityLevel: 'Élevé'
      },
      {
        articleNumber: 'Annexe I, Partie II & Article 11',
        articleTitle: 'Gestion des vulnérabilités, SBOM et notification d\'exploitation en 24h',
        officialSnippet: '« Les fabricants identifient et documentent les composants et les vulnérabilités, y compris en établissant un inventaire logiciel des composants (SBOM) [...]. Les fabricants notifient sans retard indu, et en tout état de cause dans les 24 heures après en avoir pris connaissance, toute vulnérabilité activement exploitée à l\'ENISA. »',
        grcInterpretation: 'L\'analyste GRC doit s\'assurer que l\'équipe d\'ingénierie utilise des outils automatisés de scan de dépendances (ex: Snyk, Dependabot, Trivy) générant des SBOMs aux formats CycloneDX ou SPDX.',
        actionItems: [
          'Automatiser la génération du SBOM à chaque release logicielle.',
          'Mettre en place un plan de remédiation d\'urgence pour corriger les CVE critiques en moins de 72h.'
        ],
        severityLevel: 'Critique'
      }
    ],
    checklistForGrc: [
      { task: 'Mettre en place la politique de sécurité dès la conception (Security by Design)', priority: 'P1 - Immédiat' },
      { task: 'Automatiser la génération et la conservation des SBOM pour chaque version logicielle', priority: 'P1 - Immédiat' },
      { task: 'Formaliser la procédure de notification des vulnérabilités exploitées en 24h à l\'ENISA', priority: 'P1 - Immédiat' },
      { task: 'Garantir contractuellement le support et la diffusion des patchs de sécurité pendant au moins 5 ans', priority: 'P2 - 3 mois' },
      { task: 'Préparer la documentation technique en vue de l\'apposition du marquage CE', priority: 'P3 - Continu' }
    ],
    eurLexLink: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32024R2847'
  }
];
