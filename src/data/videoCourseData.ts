export interface VisualHighlight {
  timestamp: string;
  slideTitle: string;
  slideTitleFr: string;
  description: string;
  visualComposition: string;
  synergyWithVoiceover: string;
}

export interface BilingualQuote {
  quoteEn: string;
  quoteFr: string;
  contextFr?: string;
}

export interface ModuleData {
  id: number;
  timecode: string;
  titleFr: string;
  titleEn: string;
  block: 'Fondations' | 'Le Travail Pratique' | 'La Profession';
  pitchSummary: string;
  keyArguments: string[];
  keyQuotes: string[]; // Quotes in French for immediate display & backwards compatibility
  keyQuotesBilingual: BilingualQuote[];
  visualHighlights: VisualHighlight[];
  harborContext?: string;
  takeaways: string[];
}

export const COURSE_METADATA = {
  title: "De Zéro à Analyste GRC : Masterclass Complète (From Zero to GRC Analyst)",
  duration: "1 heure 50 minutes (01:50:20)",
  instructorStyle: "Pédagogique, pragmatique, sans jargon superflu, axé sur la réalité du terrain d'entreprise.",
  caseStudy: {
    name: "Harbor Analytics",
    type: "Entreprise SaaS B2B commercialisant un logiciel analytique",
    size: "80 collaborateurs, dont 12 ingénieurs logiciels",
    infrastructure: "100% hébergé sur le cloud AWS",
    particularity: "2 clients dans le secteur médical (données de santé protégées ePHI)",
    problem: "Leur contrat commercial le plus stratégique est bloqué et non signé car le grand compte prospect exige impérativement un rapport d'audit SOC 2 Type II qu'Harbor ne possède pas."
  }
};

export const MODULES_DATA: ModuleData[] = [
  {
    id: 1,
    timecode: "00:00 - 03:37",
    titleFr: "Module 1 : Introduction & Cadrage du Métier GRC",
    titleEn: "Orientation & Course Setup",
    block: "Fondations",
    pitchSummary: "Présentation du cas concret d'Harbor Analytics, bloqué par un prospect exigeant un audit SOC 2 Type II. Cadrage du métier GRC : un rôle sans programmation informatique (no-code), reposant sur la clarté rédactionnelle, la rigueur de suivi et la traduction entre technique et business.",
    keyArguments: [
      "Le travail en GRC n'exige pas de savoir coder : ce n'est ni du test d'intrusion (pentest), ni un poste en centre opérationnel de sécurité (SOC).",
      "Le rôle est particulièrement accessible aux personnes en reconversion (gestion de projet, audit, assurance qualité, juristes) et aux techniciens IT souhaitant évoluer vers la gouvernance.",
      "Le cours est structuré en 11 modules et 3 blocs progressifs : Fondations (2-3), Pratique réelle (4-9), Insertion professionnelle (10-11).",
      "Le prérequis réel n'est pas un diplôme informatique mais une aisance générale avec les concepts informatiques fondamentaux (comprendre ce que sont le MFA, un VPN, un compte cloud)."
    ],
    keyQuotes: [
      "Il n'y a pas de programmation en GRC. C'est le pan de la cybersécurité où la clarté rédactionnelle et la rigueur d'exécution comptent bien plus qu'un bagage technique préalable.",
      "Si votre objectif est le pentest ou le travail en SOC, ce n'est pas la bonne voie — autant le dire franchement dès le départ.",
      "L'entreprise est fictive, mais la situation ne l'est pas : elle reflète très fidèlement ce que découvre sur le terrain le tout premier analyste GRC recruté dans une organisation."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "There is no coding in GRC. This is the part of security where clear writing and reliable follow-through matter more than a technical background.",
        quoteFr: "Il n'y a pas de programmation en GRC. C'est le pan de la cybersécurité où la clarté rédactionnelle et la rigueur d'exécution comptent bien plus qu'un bagage technique préalable.",
        contextFr: "Démystification de la barrière technique pour les profils non-développeurs."
      },
      {
        quoteEn: "If your goal is pentesting or SOC work, this is not the right path – better said up front.",
        quoteFr: "Si votre objectif est le test d'intrusion (pentest) ou le travail en SOC, ce n'est pas la bonne voie — autant le dire franchement dès le départ.",
        contextFr: "Clarification du périmètre : gouvernance organisationnelle vs technique offensive."
      },
      {
        quoteEn: "The company is invented. The situation is not. It is close to what a first GRC hire actually walks into.",
        quoteFr: "L'entreprise est fictive, mais la situation ne l'est pas : elle reflète très fidèlement ce que découvre sur le terrain le premier analyste GRC recruté dans une organisation.",
        contextFr: "Ancrage dans la réalité opérationnelle des startups et PME en forte croissance."
      }
    ],
    visualHighlights: [
      {
        timestamp: "00:00 - 00:29",
        slideTitle: "The Example Company & The Blocker",
        slideTitleFr: "L'Entreprise Témoin et l'Obstacle Commercial Bloquant",
        description: "Apparition progressive de 4 badges d'information (80 collaborateurs, 12 ingénieurs, Tout sur AWS, 2 clients dans la santé avec surbrillance dorée). Transition vers le titre alarmant : « L'Obstacle : leur plus gros contrat est en attente, non signé ».",
        visualComposition: "Typographie épurée, fond crème, contrastes bleu marine et rouge d'alerte pour les 3 lacunes majeures (Aucune politique écrite, Aucun registre des risques, Personne ne sait exactement où sont les données).",
        synergyWithVoiceover: "La slide matérialise l'état d'urgence : la mise en avant dorée des 2 clients santé annonce un piège réglementaire HIPAA qui ne sera révélé que plus tard."
      },
      {
        timestamp: "01:18 - 02:35",
        slideTitle: "Who this course is for & No coding",
        slideTitleFr: "Profils Cibles & L'Absence de Programmation",
        description: "Affichage de 4 colonnes thématiques représentant les profils cibles (Reconversion professionnelle, Déjà en informatique, Sécurité technique, Étudiants). Transition vers l'affirmation centrale : « Il n'y a pas de programmation en GRC ».",
        visualComposition: "Cartes colorées (bleu, vert, violet, jaune), typographie imposante sur fond contrasté pour démystifier la barrière technique.",
        synergyWithVoiceover: "Renforce visuellement le sentiment de légitimité pour les apprenants non-développeurs."
      }
    ],
    harborContext: "Harbor Analytics a grossi trop vite sans documenter : zéro politique formelle, zéro registre des risques, et une cartographie des données inexistante.",
    takeaways: [
      "Le GRC valorise la rédaction, la clarté et l'organisation plutôt que les compétences de développement logiciel.",
      "L'audit n'est pas qu'une formalité administrative : c'est un enjeu direct de clôture de contrats commerciaux (deal breaker)."
    ]
  },
  {
    id: 2,
    timecode: "03:38 - 14:00",
    titleFr: "Module 2 : Qu'est-ce que le GRC ? Gouvernance, Risque et Conformité",
    titleEn: "What GRC Is",
    block: "Fondations",
    pitchSummary: "Démantèlement de l'acronyme GRC en 3 disciplines distinctes mais unifiées chez une même personne dans les PME/ETI. Définition opérationnelle de chaque pilier et cartographie des interactions humaines.",
    keyArguments: [
      "La Gouvernance est la dimension qui décide des règles non techniques : qui a l'autorité pour accorder une exception, qui possède la base de données, qui tranche les litiges, comment la direction supervise.",
      "Le Risque consiste à identifier ce qui pourrait mal tourner et sa gravité : on ne peut pas tout protéger de manière égale face à des ressources finies.",
      "La Conformité consiste à prouver à un tiers extérieur qu'on applique réellement ce qu'on prétend faire (« L'élément probant / preuve d'audit est le maître-mot »).",
      "Le GRC ne décide PAS du risque : il produit l'analyse et présente les options ; le propriétaire métier (business owner) décide d'accepter le risque ou d'investir des ressources.",
      "Les 3 lignes de défense : 1ère ligne = les métiers (exploitent le risque), 2ème ligne = GRC (définit les standards et surveille), 3ème ligne = Audit interne indépendant.",
      "La conformité découle bien plus souvent de la pression commerciale des clients (rapports SOC 2) que de la réglementation légale."
    ],
    keyQuotes: [
      "On traite souvent le GRC comme un seul mot magique. Ce sont en réalité trois disciplines bien distinctes qui se trouvent être confiées à la même personne dans les PME et entreprises intermédiaires.",
      "La gouvernance est la dimension du métier qui tranche les décisions organisationnelles et fixe les règles d'autorité.",
      "Vous ne décidez PAS des risques. L'analyste en risques produit l'évaluation objective et présente les options ; la personne qui dirige la fonction métier décide d'accepter le risque ou d'investir des fonds.",
      "La conformité ne consiste pas à être invulnérable. Elle consiste à être capable de prouver et de démontrer fidèlement quelque chose à un tiers.",
      "Une mesure de sécurité qui fonctionne mais ne produit aucune trace horodatée de son fonctionnement est, du point de vue d'un auditeur de conformité, une mesure qui n'existe tout simplement pas."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "GRC gets treated as one word. It is three separate disciplines that happen to be done by the same person.",
        quoteFr: "On traite souvent le GRC comme un seul mot magique. Ce sont en réalité trois disciplines bien distinctes qui se trouvent être confiées à la même personne dans les PME et entreprises intermédiaires.",
        contextFr: "Déconstruction de l'acronyme pour comprendre les 3 casquettes quotidiennes."
      },
      {
        quoteEn: "Governance is the part of the job that decides things.",
        quoteFr: "La gouvernance est la dimension du métier qui tranche les décisions organisationnelles et fixe les règles d'autorité.",
        contextFr: "L'autorité formelle et la séparation des pouvoirs décisionnels."
      },
      {
        quoteEn: "You do NOT decide the risks. A risk analyst produces the assessment and presents options. The person who owns the business function decides whether to accept or spend money.",
        quoteFr: "Vous ne décidez PAS des risques. L'analyste en risques produit l'évaluation objective et présente les options ; la personne qui dirige la fonction métier décide d'accepter le risque ou d'investir des fonds.",
        contextFr: "Principe fondamental évitant le piège où l'analyste endosse la responsabilité financière."
      },
      {
        quoteEn: "Compliance is not about being secure. It is about being able to demonstrate something.",
        quoteFr: "La conformité ne consiste pas à être invulnérable. Elle consiste à être capable de prouver et de démontrer fidèlement quelque chose à un tiers.",
        contextFr: "Distinguer la posture technique de défense et l'obligation de preuve documentaire."
      },
      {
        quoteEn: "A control that works but produces no record of working is, from a compliance standpoint, a control that does not exist.",
        quoteFr: "Une mesure de sécurité qui fonctionne mais ne produit aucune trace horodatée de son fonctionnement est, du point de vue d'un auditeur de conformité, une mesure qui n'existe tout simplement pas.",
        contextFr: "La règle absolue de la preuve d'audit (Evidence)."
      }
    ],
    visualHighlights: [
      {
        timestamp: "04:15 - 04:47",
        slideTitle: "Questions with no technical answer",
        slideTitleFr: "Les Questions sans Réponse Technique",
        description: "4 cartes présentant des dilemmes d'organisation : Autorité (qui approuve une dérogation ?), Propriété (qui possède les données clients ?), Litige (qui arbitre en cas de désaccord ?), Supervision (comment la direction sait-elle si la sécurité est effective ?).",
        visualComposition: "Blocs d'autorité en couleurs distinctes soulignant l'absence de réponse technique ou logicielle à ces questions de gouvernance.",
        synergyWithVoiceover: "Démontre que la sécurité informatique est d'abord un problème de responsabilités humaines et managériales avant d'être une affaire de logiciel."
      },
      {
        timestamp: "10:45 - 11:35",
        slideTitle: "Customer data must be encrypted at rest",
        slideTitleFr: "Les Données Clients Doivent Être Chiffrées au Repos",
        description: "Triptyque interactif montrant l'application d'une seule exigence : 1) Gouvernance (l'inscrit dans la politique), 2) Risque (justifie l'impact d'une fuite), 3) Conformité (fournit l'export de configuration AWS chiffré).",
        visualComposition: "Trois volets coordonnés qui fusionnent en une seule bannière : « Une seule exigence, trois fonctions, une seule mesure de contrôle ».",
        synergyWithVoiceover: "Explication limpide de la raison pour laquelle ces 3 métiers sont confiés à la même personne dans les structures agiles."
      },
      {
        timestamp: "13:15 - 13:38",
        slideTitle: "The Three Lines of Defense",
        slideTitleFr: "Le Modèle des Trois Lignes de Défense (3LoD)",
        description: "Schéma étagé des 3 lignes : 1ère Ligne (Les équipes métier opérationnelles), 2ème Ligne (Risque et conformité - GRC), 3ème Ligne (Audit interne - assurance indépendante pour le conseil).",
        visualComposition: "Disposition hiérarchique verticale claire montrant l'étanchéité indispensable entre la 2ème et 3ème ligne.",
        synergyWithVoiceover: "Prépare l'apprenant aux questions récurrentes d'entretien d'embauche sur la structure organisationnelle de l'entreprise."
      }
    ],
    harborContext: "Chez Harbor, le reporting de sécurité n'a jamais figuré à l'ordre du jour du comité de direction. Personne n'a été nommé propriétaire officiel de la base de données clients.",
    takeaways: [
      "La règle d'or de l'analyste GRC : éclairer, documenter, faire trancher par la personne autorisée.",
      "Sans preuve traçable (artefact horodaté), une mesure de sécurité est juridiquement et auditablement inexistante."
    ]
  },
  {
    id: 3,
    timecode: "14:00 - 26:38",
    titleFr: "Module 3 : Le Panorama des Référentiels Normatifs et Légaux",
    titleEn: "The Framework Landscape",
    block: "Fondations",
    pitchSummary: "Tour d'horizon démystifiant de l'écosystème réglementaire et normatif américain, européen et international (SOC 2, NIST CSF, HIPAA, PCI DSS, ISO 27001, RGPD, DORA, NIS 2). Mise en évidence que 80% des exigences sont communes et qu'ajouter un référentiel relève d'un travail de traduction de contrôles.",
    keyArguments: [
      "Ne pas paniquer devant les offres d'emploi listant 4 ou 5 normes : presque tous les frameworks exigent les mêmes briques (contrôle d'accès, chiffrement, logs, gestion des vulnérabilités, réponse à incident, gestion des sous-traitants, formation).",
      "Distinction fondamentale : Obligations Légales (imposées par la loi, périmètre non négociable : HIPAA, RGPD, SOX) vs Référentiels de Marché (volontaires, périmètre modulable : SOC 2, ISO 27001, NIST CSF).",
      "SOC 2 repose sur les 5 critères de services de confiance (TSC) de l'AICPA : Sécurité (obligatoire / Common Criteria), Disponibilité, Intégrité, Confidentialité, Vie privée (optionnels).",
      "SOC 2 Type I (photo instantanée à une date T de la conception des contrôles) vs SOC 2 Type II (preuve d'efficacité opérationnelle sur une période continue de 3 à 12 mois - ce que veulent les clients).",
      "SOC 2 n'est pas prescriptif : il dicte l'objectif (« L'accès doit être restreint aux utilisateurs autorisés »), pas le moyen d'y parvenir (libre choix de la méthode).",
      "NIST CSF 2.0 (2024) introduit la fonction GOVERN en plus d'Identify, Protect, Detect, Respond, Recover, car les programmes échouent par manque de gouvernance organisationnelle.",
      "HIPAA s'applique aux Covered Entities ET à leurs sous-traitants (Business Associates - BAA). 'Addressable' ne signifie pas facultatif mais 'à implémenter ou justifier d'une alternative documentée'.",
      "PCI DSS est hyper-prescriptif : la stratégie clé est la réduction du périmètre (déporter les paiements chez Stripe)."
    ],
    keyQuotes: [
      "Presque tous les référentiels de sécurité exigent les mêmes fondations. Se conformer à un second référentiel relève essentiellement d'un exercice de traduction et de mise en correspondance des contrôles.",
      "Les obligations légales fixent le seuil minimal non négociable. Les référentiels de marché (comme SOC 2), quant à eux, sont délimités dans leur périmètre par l'entreprise elle-même.",
      "SOC 2 n'est pas un standard prescriptif : ses critères décrivent les résultats attendus, et non la méthode technique exacte pour les atteindre.",
      "Il est rigoureusement impossible de créer rétroactivement trois mois de preuves d'audit. Il n'existe aucun raccourci temporel.",
      "Dans la réglementation HIPAA, le terme 'Addressable' ne signifie absolument pas 'optionnel' : cela signifie que vous devez soit appliquer la mesure prescrite, soit documenter une alternative technique équivalente et justifiée."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Nearly every framework requires the same things. Adding a second framework is mostly a translation exercise.",
        quoteFr: "Presque tous les référentiels de sécurité exigent les mêmes fondations. Se conformer à un second référentiel relève essentiellement d'un exercice de traduction et de mise en correspondance des contrôles.",
        contextFr: "Cartographie unifiée des normes pour éviter de réinventer la roue à chaque audit."
      },
      {
        quoteEn: "Legal requirements set the floor. Market frameworks are scoped by you.",
        quoteFr: "Les obligations légales fixent le seuil minimal non négociable. Les référentiels de marché (comme SOC 2), quant à eux, sont délimités dans leur périmètre par l'entreprise elle-même.",
        contextFr: "Pouvoir de délimitation du périmètre (scoping) en audit de marché."
      },
      {
        quoteEn: "SOC 2 is not prescriptive. The criteria describe outcomes, not implementations.",
        quoteFr: "SOC 2 n'est pas un standard prescriptif : ses critères décrivent les résultats attendus, et non la méthode technique exacte pour les atteindre.",
        contextFr: "Comprendre la liberté méthodologique laissée par l'AICPA."
      },
      {
        quoteEn: "You cannot retroactively create three months of evidence. There is no shortcut.",
        quoteFr: "Il est rigoureusement impossible de créer rétroactivement trois mois de preuves d'audit. Il n'existe aucun raccourci temporel.",
        contextFr: "L'obligation d'attendre la fin de la période d'observation en SOC 2 Type II."
      },
      {
        quoteEn: "Addressable does not mean optional. It means you either implement it, or document a justified alternative.",
        quoteFr: "Dans la réglementation HIPAA, le terme 'Addressable' ne signifie absolument pas 'optionnel' : cela signifie que vous devez soit appliquer la mesure prescrite, soit documenter une alternative technique équivalente et justifiée.",
        contextFr: "Piège classique de traduction juridique sous la loi HIPAA."
      }
    ],
    visualHighlights: [
      {
        timestamp: "15:10 - 15:35",
        slideTitle: "Frameworks Overlap & Translation",
        slideTitleFr: "Chevauchement des Référentiels et Exercice de Traduction",
        description: "Nuage de bulles représentant les contrôles transversaux (Contrôle d'accès, Chiffrement, Journalisation, Gestion des vulnérabilités...) montrant que chaque framework utilise simplement un vocabulaire différent pour désigner la même exigence.",
        visualComposition: "Animation de regroupement des pastilles de contrôles vers le centre, illustrant le concept d'exercice de traduction.",
        synergyWithVoiceover: "Désamorce l'angoisse du candidat junior face au labyrinthe d'acronymes de la cybersécurité."
      },
      {
        timestamp: "17:45 - 18:18",
        slideTitle: "Type I vs Type II & The Observation Period",
        slideTitleFr: "SOC 2 Type I vs Type II et la Période d'Observation",
        description: "Comparaison graphique entre la photo ponctuelle à date fixe (Type I) et la frise chronologique avec barre d'accumulation continue de preuves (Type II, 3 à 12 mois).",
        visualComposition: "Ligne temporelle avec avertissement encadré : « Il n'existe aucun raccourci temporel rétroactif ».",
        synergyWithVoiceover: "Explique visuellement pourquoi le contrat commercial d'Harbor Analytics ne peut pas être débloqué en 2 semaines."
      },
      {
        timestamp: "20:09 - 20:31",
        slideTitle: "NIST CSF 2.0: Six Functions",
        slideTitleFr: "NIST CSF 2.0 : Les Six Fonctions Fondamentales",
        description: "Les 6 fonctions du NIST CSF 2.0 affichées en boutons interactifs avec 'Govern' mis en avant en jaune.",
        visualComposition: "Mise en page épurée mettant l'accent sur l'ajout majeur de la gouvernance en 2024.",
        synergyWithVoiceover: "Souligne que l'échec des politiques de sécurité est presque toujours organisationnel et managérial."
      }
    ],
    harborContext: "Harbor doit obtenir un SOC 2 Type II avec une période d'observation de minimum 3 mois. De plus, hébergeant des données de santé de 2 clients, Harbor est qualifié de 'Business Associate' sous HIPAA et doit signer des BAA.",
    takeaways: [
      "La réduction du périmètre (scoping) est l'arme absolue pour rendre un audit abordable et rapide.",
      "La période d'observation d'un SOC 2 Type II ne commence que le jour où tous les contrôles sont opérationnels."
    ]
  },
  {
    id: 4,
    timecode: "26:39 - 37:04",
    titleFr: "Module 4 : Inventaire des Actifs, Classification et Modélisation des Menaces",
    titleEn: "Assets, Classification and Threats",
    block: "Le Travail Pratique",
    pitchSummary: "Le véritable point de départ de tout programme GRC : l'inventaire des actifs axé sur les données (Data-first), la classification en 4 niveaux de sensibilité et la modélisation réaliste des cybermenaces.",
    keyArguments: [
      "Erreur d'instinct numéro 1 : commencer par lister les serveurs et l'infrastructure. Résultat : des centaines de lignes inexploitables et aucune priorité.",
      "Bonne approche : commencer par la donnée (« Où résident les données clients ? »), puis remonter aux systèmes qui la touchent.",
      "Les 4 sources pour bâtir l'inventaire : Lead ingénieur (architecture), Admin SaaS (outils souscrits), Finance (les notes de frais découvrent l'informatique fantôme / Shadow IT !), Équipe commerciale (où vont les exports clients).",
      "Tableau d'inventaire en 9 colonnes indispensables, notamment la colonne critique souvent oubliée : 'Date de dernière vérification' (Last verified).",
      "Distinction vitale : Propriétaire du système (System Owner = ingénieur/IT, responsable du fonctionnement et des patchs) vs Propriétaire de la donnée (Data Owner = responsable métier, seul habilité à approuver les accès).",
      "Classification des données en 4 niveaux (Public, Interne, Confidentiel, Restreint) : l'enjeu n'est pas d'étiqueter pour faire joli, mais d'isoler la catégorie Restreinte pour lui appliquer des règles de manipulation strictes.",
      "Les menaces réalistes pour 90% des PME sont opportunistes et financières (ransomware, phishing, vol d'identifiants, compromission de messagerie), pas des attaques étatiques sophistiquées."
    ],
    keyQuotes: [
      "Tout programme de sécurité commence exactement au même endroit — et ce n'est pas par un référentiel normatif. C'est par un inventaire.",
      "On ne peut pas protéger ce dont on ignore l'existence.",
      "Partez toujours des données, puis remontez vers les systèmes informatiques qui les manipulent.",
      "La 'Date de dernière vérification' est la colonne que les gens omettent systématiquement dans leur inventaire — et pourtant c'est celle qui compte le plus dans la durée.",
      "L'ingénieur a le pouvoir technique d'octroyer un accès. Savoir s'il doit le faire n'est pas de son ressort : cette décision appartient exclusivement au propriétaire métier de la donnée.",
      "Une étiquette apposée seule ne protège rien. Ce qui rend la classification des données réelle, ce sont les exigences concrètes de manipulation associées."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Every security program starts in the same place — and it is not a framework. It is an inventory.",
        quoteFr: "Tout programme de sécurité commence exactement au même endroit — et ce n'est pas par un référentiel normatif. C'est par un inventaire.",
        contextFr: "Priorité d'action : l'inventaire prime sur la lecture passive de référentiels."
      },
      {
        quoteEn: "You cannot protect what you do not know you have.",
        quoteFr: "On ne peut pas protéger ce dont on ignore l'existence.",
        contextFr: "Axiome fondateur de la sécurité des systèmes d'information."
      },
      {
        quoteEn: "Start with the data, then find the systems that touch it.",
        quoteFr: "Partez toujours des données, puis remontez vers les systèmes informatiques qui les manipulent.",
        contextFr: "L'approche 'Data-first' évitant l'inventaire machine interminable."
      },
      {
        quoteEn: "Last verified is the column people leave out — and the one that matters most over time.",
        quoteFr: "La 'Date de dernière vérification' est la colonne que les gens omettent systématiquement dans leur inventaire — et pourtant c'est celle qui compte le plus dans la durée.",
        contextFr: "Le mécanisme qui empêche l'inventaire de devenir obsolète dès le lendemain."
      },
      {
        quoteEn: "The engineer can grant access. Whether they should is not their call. That decision belongs to the data owner.",
        quoteFr: "L'ingénieur a le pouvoir technique d'octroyer un accès. Savoir s'il doit le faire n'est pas de son ressort : cette décision appartient exclusivement au propriétaire métier de la donnée.",
        contextFr: "Séparation vitale entre l'exécutant technique et le décideur d'accès."
      },
      {
        quoteEn: "A label on its own does nothing. What makes classification real: handling requirements.",
        quoteFr: "Une étiquette apposée seule ne protège rien. Ce qui rend la classification des données réelle, ce sont les exigences concrètes de manipulation associées.",
        contextFr: "L'opérationnalisation de la classification par des mesures de protection tangibles."
      }
    ],
    visualHighlights: [
      {
        timestamp: "27:45 - 28:15",
        slideTitle: "Which end do you start from?",
        slideTitleFr: "Par Quel Bout Commencer l'Inventaire ?",
        description: "Contraste visuel rouge contre vert : « L'Instinct : Commencer par lister les serveurs (des centaines de lignes, zéro priorité) » vs « La Bonne Méthode : Partir de la donnée (une liste courte qui compte réellement) ».",
        visualComposition: "Boîtes comparatives illustrant le piège de l'inventaire matériel.",
        synergyWithVoiceover: "Établit le principe fondamental d'efficience en GRC."
      },
      {
        timestamp: "29:08 - 29:32",
        slideTitle: "One row per system, nine columns",
        slideTitleFr: "Une Ligne par Système, Neuf Colonnes Indispensables",
        description: "Présentation interactive des 9 colonnes d'un inventaire d'actifs GRC professionnel (Identifiant, Système, Emplacement d'exécution, Données hébergées, Classe de sensibilité, Propriétaire du système, Propriétaire des données, Dans le périmètre audit, Date de dernière vérification).",
        visualComposition: "Animation de construction progressive colonne par colonne avec mise en valeur dorée de 'Dernière vérification'.",
        synergyWithVoiceover: "Fournit le gabarit exact directement réutilisable en situation professionnelle."
      },
      {
        timestamp: "31:54 - 32:26",
        slideTitle: "The Four Classification Levels",
        slideTitleFr: "Les Quatre Niveaux de Sensibilité des Données",
        description: "4 cartes d'escalade de sensibilité : Public (vert clair), Interne (bleu), Confidentiel (jaune), Restreint (rouge).",
        visualComposition: "Échelle de criticité progressive menant vers l'explication des règles de manipulation.",
        synergyWithVoiceover: "Illustre que la majorité des données vivent au milieu, mais que les règles de l'audit s'appliquent sur le rouge."
      }
    ],
    harborContext: "Chez Harbor, les données de santé des 2 clients représentent la catégorie 'Restreinte'. Elles ne sont stockées que dans une base AWS isolée : c'est uniquement cette base et ses accès qui sont dans le périmètre prioritaire du SOC 2.",
    takeaways: [
      "Un inventaire d'actifs doit être relié aux flux comptables et aux processus de déploiement pour rester à jour.",
      "Séparer systématiquement le gestionnaire technique (System Owner) du décideur métier (Data Owner)."
    ]
  },
  {
    id: 5,
    timecode: "37:05 - 49:06",
    titleFr: "Module 5 : La Gestion des Risques & Le Registre en 4 Composantes",
    titleEn: "Risk Management",
    block: "Le Travail Pratique",
    pitchSummary: "Le cœur du métier GRC : définir ce qu'est un risque (un scénario complet formulé en 4 slots grammaticaux, pas un simple mot), conduire des entretiens avec les équipes techniques, coter sans fausse précision mathématique et formaliser les 4 décisions d'arbitrage de traitement.",
    keyArguments: [
      "Un risque n'est PAS un objet isolé (dire 'le phishing' ou 'l'absence de MFA' n'est pas un risque valide).",
      "Structure grammaticale obligatoire d'un risque en 4 composantes : [Une menace] menace [un actif de valeur], en exploitant [une faiblesse/vulnérabilité], entraînant [une conséquence métier chiffrée].",
      "Les entretiens représentent 95% du travail de risque : s'asseoir avec les ingénieurs et leur demander « Qu'est-ce qui casse ? Qu'avez-vous dû réparer d'urgence à 2h du matin ? ». Le tableur n'est que les 5% finaux.",
      "La notation (Vraisemblance x Gravité sur matrice 5x5) n'est pas une mesure scientifique exacte mais un outil de hiérarchisation et d'arbitrage budgétaire.",
      "L'impact doit être ancré dans des critères réels : montant financier, durée d'interruption, nombre de clients impactés, obligation légale de notification de brèche.",
      "Risque Brut (inhérent, avant contrôles) vs Risque Net (résiduel, avec contrôles en place).",
      "Les 4 traitements du risque : Réduire (mettre un contrôle), Transférer (cyber-assurance ou contrat fournisseur - toujours partiel), Éviter (cesser l'activité), Accepter (assumer consciemment avec date d'expiration et signature du responsable).",
      "L'acceptation d'un risque indéfiniment est une défaillance grave : tout risque accepté doit avoir une échéance de réexamen (trimestrielle ou semestrielle)."
    ],
    keyQuotes: [
      "La gestion des risques constitue le cœur absolu de ce métier. Tout le reste découle des décisions prises sur les risques qui comptent réellement.",
      "Ce n'est pas une formule mathématique magique... C'est avant tout un moyen structuré d'engager un dialogue avec les équipes métier sur ce qui pourrait mal tourner.",
      "Un risque est un scénario articulé, pas un simple mot. L'hameçonnage est une menace. L'absence de MFA est une faille de contrôle. Des serveurs obsolètes sont une condition technique.",
      "Le tableau Excel ne représente que les cinq derniers pour cent du travail : les quatre-vingt-quinze pour cent préalables sont des entretiens humains.",
      "Le transfert de risque est toujours partiel : aucune police d'assurance cyber ne compensera la perte de confiance et les relations clients brisées.",
      "Tout risque accepté doit obligatoirement avoir une date d'expiration. Sans cela, l'acceptation n'est qu'une manière commode d'enterrer un problème pour ne plus le voir."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Risk management is the core of this job. Everything else is downstream of decisions about which risks matter.",
        quoteFr: "La gestion des risques constitue le cœur absolu de ce métier. Tout le reste découle des décisions prises sur les risques qui comptent réellement.",
        contextFr: "Le pivot stratégique : la gouvernance et les contrôles découlent des risques identifiés."
      },
      {
        quoteEn: "It is not a scoring formula... What it actually is: a structured way to have a conversation with the business about what could go wrong.",
        quoteFr: "Ce n'est pas une formule mathématique magique... C'est avant tout un moyen structuré d'engager un dialogue avec les équipes métier sur ce qui pourrait mal tourner.",
        contextFr: "L'essence humaine et relationnelle de l'analyse de risque."
      },
      {
        quoteEn: "A risk is a scenario, not a thing. 'Phishing' is a threat. 'No MFA' is a control gap. 'Old servers' is a condition.",
        quoteFr: "Un risque est un scénario articulé, pas un simple mot. L'hameçonnage est une menace. L'absence de MFA est une faille de contrôle. Des serveurs obsolètes sont une condition technique.",
        contextFr: "La compétence rédactionnelle la plus valorisée d'un analyste GRC."
      },
      {
        quoteEn: "The spreadsheet is the last five percent of the work.",
        quoteFr: "Le tableau Excel ne représente que les cinq derniers pour cent du travail : les quatre-vingt-quinze pour cent préalables sont des entretiens humains.",
        contextFr: "Démystifier le mythe de l'analyste enfermé derrière ses tableurs."
      },
      {
        quoteEn: "Transfer is always partial. You cannot insure against the customer relationships you lose.",
        quoteFr: "Le transfert de risque est toujours partiel : aucune police d'assurance cyber ne compensera la perte de confiance et les relations clients brisées.",
        contextFr: "La réalité des limites de la cyber-assurance."
      },
      {
        quoteEn: "An accepted risk needs an expiry. Otherwise acceptance is just a way of removing something from view.",
        quoteFr: "Tout risque accepté doit obligatoirement avoir une date d'expiration. Sans cela, l'acceptation n'est qu'une manière commode d'enterrer un problème pour ne plus le voir.",
        contextFr: "L'exigence de réexamen périodique des dérogations de sécurité."
      }
    ],
    visualHighlights: [
      {
        timestamp: "38:15 - 38:59",
        slideTitle: "Three things that are not risks",
        slideTitleFr: "Trois Choses qui ne Sont Pas des Risques",
        description: "Démonstration par l'absurde avec 3 panneaux d'erreur rouges : 'Hameçonnage (Phishing)' (menace), 'Absence de MFA sur la console admin' (manque de contrôle), 'Vieux serveurs' (condition inerte). Puis formulation complète en une phrase canonique en 4 composantes.",
        visualComposition: "Cartes d'erreurs barrées en rouge suivies de la syntaxe idéale en 4 blocs colorés.",
        synergyWithVoiceover: "Enseigne à l'analyste la compétence rédactionnelle la plus valorisée de toute sa carrière."
      },
      {
        timestamp: "41:10 - 41:29",
        slideTitle: "The 5x5 Risk Matrix & Scoring",
        slideTitleFr: "La Matrice de Risque 5x5 et la Cotation",
        description: "Matrice quadrillée colorée (vert, jaune, orange, rouge) avec axes Vraisemblance (Likelihood) et Gravité (Impact).",
        visualComposition: "Graphique interactif illustrant la répartition des seuils de risque (Faible, Moyen, Élevé, Critique).",
        synergyWithVoiceover: "Démontre que les chiffres servent uniquement à classer les priorités pour allouer le budget de remédiation."
      },
      {
        timestamp: "44:46 - 45:15",
        slideTitle: "You do not decide the treatment",
        slideTitleFr: "Vous ne Décidez Pas du Traitement du Risque",
        description: "Schéma séquentiel du rôle : 1) Analyse (par vous), 2) Options & coûts (par vous), 3) Recommandation (par vous), 4) DÉCISION FINALE (par le propriétaire métier / Risk Owner).",
        visualComposition: "Flèches d'acheminement avec changement de couleur et d'acteur sur la dernière étape décisive.",
        synergyWithVoiceover: "Protège l'analyste de l'erreur classique consistant à s'improviser décideur à la place des directeurs opérationnels."
      }
    ],
    harborContext: "Scénario concret chez Harbor : Un attaquant vole les identifiants d'un ingénieur par hameçonnage, accède à la console AWS car le MFA n'y est pas obligatoire, pénètre la base de données et expose les dossiers médicaux, déclenchant l'obligation légale de notification publique sous HIPAA.",
    takeaways: [
      "Le registre des risques est un outil de pilotage vivant, pas un rapport d'audit statique créé une fois par an.",
      "Ne jamais laisser un risque sans responsable nommément désigné (un individu précis, pas une équipe anonyme)."
    ]
  },
  {
    id: 6,
    timecode: "49:07 - 65:25",
    titleFr: "Module 6 : Contrôles, Politiques, Preuves et Sensibilisation",
    titleEn: "Controls, Policies, Evidence, Awareness",
    block: "Le Travail Pratique",
    pitchSummary: "Le module le plus dense du cours : comment une décision de traitement se transforme en mesure de contrôle, en politique écrite, en preuve auditable et en programme de sensibilisation humaine.",
    keyArguments: [
      "Une décision de traitement engendre 4 éléments interconnectés : 1) Un Contrôle, 2) Une Politique qui l'exige, 3) Une Preuve qui atteste de son fonctionnement, 4) Une Sensibilisation pour les humains.",
      "Typologie des contrôles : Préventifs (bloquent avant), Détectifs (alertent pendant/après), Correctifs (réparent). Techniques (automatisés, chers à concevoir mais fiables) vs Administratifs (processus humains, pas chers à rédiger mais coûteux et instables à maintenir dans la durée).",
      "Hiérarchie documentaire à 3 niveaux : Politique (haut niveau, approuvée par la direction, change rarement) -> Standard (règles et seuils techniques) -> Procédure (guide pas-à-pas écran par écran rédigé par les ingénieurs).",
      "Le test d'applicabilité : « Comment saurais-je si cette règle était violée ? » Si vous n'avez pas de mécanisme de détection, la règle ne doit pas être inscrite telle quelle dans la politique.",
      "La cartographie croisée des contrôles (Control Mapping) permet avec 1 seule action (ex: revue trimestrielle des accès) de satisfaire simultanément SOC 2 CC6.1, HIPAA 164.308 et NIST CSF PR.AC-01.",
      "Les preuves (Evidence) : Les meilleures sont générées automatiquement par le système (logs, exports de configuration). Les captures d'écran sont les preuves les plus faibles car faciles à falsifier.",
      "Sensibilisation au phishing : Ne jamais punir ni afficher publiquement les collaborateurs qui cliquent ! Mesurer le taux de signalement (report rate) plutôt que seulement le taux de clic."
    ],
    keyQuotes: [
      "Les contrôles administratifs ne coûtent rien à rédiger mais sont ruineux à maintenir dans le temps... Les contrôles techniques coûtent cher à concevoir au début, puis fonctionnent silencieusement.",
      "Une politique de sécurité dépourvue de processus formel de dérogation est une politique qui sera violée clandestinement.",
      "Comment saurais-je si cette règle était bafouée ? S'il n'y a pas de réponse immédiate, l'exigence n'a pas encore sa place dans le document.",
      "Une seule mesure de contrôle des accès satisfait simultanément les exigences de trois référentiels distincts — voilà pourquoi la cartographie croisée des contrôles est capitale.",
      "Les preuves collectées au fil de l'eau sont un sous-produit naturel du travail quotidien. Les preuves reconstituées à la hâte la veille de l'audit deviennent un chantier titanesque et anxiogène.",
      "Afficher publiquement le nom des salariés ayant cliqué sur un test d'hameçonnage engendre la peur, pas la vigilance. Le signalement d'un doute ne doit jamais être sanctionné."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Administrative controls are cheap to write and expensive to sustain... Technical controls are expensive once, then quiet.",
        quoteFr: "Les contrôles administratifs ne coûtent rien à rédiger mais sont ruineux à maintenir dans le temps... Les contrôles techniques coûtent cher à concevoir au début, puis fonctionnent silencieusement.",
        contextFr: "Arbitrage économique entre automatisation technique et charge administrative humaine."
      },
      {
        quoteEn: "A policy without an exception process is a policy that gets violated silently.",
        quoteFr: "Une politique de sécurité dépourvue de processus formel de dérogation est une politique qui sera violée clandestinement.",
        contextFr: "Nécessité de canaliser les exceptions pour éviter le contournement."
      },
      {
        quoteEn: "How would I know if this were being violated? If there is no answer, the requirement does not belong in the document yet.",
        quoteFr: "Comment saurais-je si cette règle était bafouée ? S'il n'y a pas de réponse immédiate, l'exigence n'a pas encore sa place dans le document.",
        contextFr: "Le test d'auditabilité préalable à l'écriture de toute politique."
      },
      {
        quoteEn: "One access control satisfies requirements in all three frameworks at once — which is why control mapping matters.",
        quoteFr: "Une seule mesure de contrôle des accès satisfait simultanément les exigences de trois référentiels distincts — voilà pourquoi la cartographie croisée des contrôles est capitale.",
        contextFr: "L'art du 'control mapping' pour économiser des centaines d'heures de travail."
      },
      {
        quoteEn: "Evidence collected as work happens is a byproduct. Evidence reconstructed before the audit is a project — and a stressful one.",
        quoteFr: "Les preuves collectées au fil de l'eau sont un sous-produit naturel du travail quotidien. Les preuves reconstituées à la hâte la veille de l'audit deviennent un chantier titanesque et anxiogène.",
        contextFr: "Intégration de la collecte de preuves dans les outils de ticketing (Jira/GitHub)."
      },
      {
        quoteEn: "Naming people who clicked produces fear, not vigilance. Reporting must never be punished.",
        quoteFr: "Afficher publiquement le nom des salariés ayant cliqué sur un test d'hameçonnage engendre la peur, pas la vigilance. Le signalement d'un doute ne doit jamais être sanctionné.",
        contextFr: "Psychologie et culture de sécurité positive en entreprise."
      }
    ],
    visualHighlights: [
      {
        timestamp: "51:14 - 51:36",
        slideTitle: "Cheap to write, expensive to sustain",
        slideTitleFr: "Peu Coûteux à Rédiger, Ruineux à Maintenir",
        description: "Comparatif financier et temporel entre une politique administrative humaine (rédaction en 1 après-midi mais coût récurrent de gestion pour toujours) et un contrôle technique automatisé (effort de configuration au début, puis autonomie totale).",
        visualComposition: "Graphique d'effort temporel inversé entre contrôle administratif et contrôle technique.",
        synergyWithVoiceover: "Incite à privilégier l'automatisation technique dès que possible."
      },
      {
        timestamp: "53:14 - 53:48",
        slideTitle: "One requirement, down the three layers",
        slideTitleFr: "Une Exigence à Travers les Trois Couches Documentaires",
        description: "Schéma d'entonnoir décomposant l'exigence du MFA : 1) Politique (« Tout accès requiert un MFA »), 2) Standard (méthodes acceptées, gestion des exceptions), 3) Procédure (guide pas-à-pas écran par écran pour configurer le MFA sur AWS).",
        visualComposition: "Piliers superposés avec étiquettes claires sur les responsabilités de rédaction.",
        synergyWithVoiceover: "Clarifie qui écrit quoi au sein de l'organisation."
      },
      {
        timestamp: "57:26 - 57:42",
        slideTitle: "Control Mapping Table",
        slideTitleFr: "Tableau de Cartographie Croisée des Contrôles",
        description: "Tableau matriciel montrant une ligne 'Revue trimestrielle des accès' et 3 colonnes correspondant à SOC 2, HIPAA et NIST CSF, prouvant qu'une seule collecte de preuve sert pour 3 audits.",
        visualComposition: "Tableau de mapping multicolore dynamique.",
        synergyWithVoiceover: "Démontre concrètement comment économiser des centaines d'heures aux ingénieurs."
      }
    ],
    harborContext: "Harbor n'a besoin que de 7 politiques fondamentales pour son premier audit (Sécurité de l'information, Contrôle d'accès, Classification des données, Réponse à incident, Utilisation acceptable, Gestion des fournisseurs, Gestion des changements).",
    takeaways: [
      "Une politique sans processus formel d'exception est une politique contournée en cachette.",
      "L'analyste GRC qui protège les équipes techniques contre les sollicitations redondantes grâce au mapping gagne immédiatement leur coopération."
    ]
  },
  {
    id: 7,
    timecode: "65:26 - 77:26",
    titleFr: "Module 7 : Le Cycle de Vie de l'Audit & Les Constats de Non-Conformité",
    titleEn: "The Audit Lifecycle",
    block: "Le Travail Pratique",
    pitchSummary: "Démystification complète du déroulement d'un audit de conformité : de l'évaluation des écarts (gap assessment) à la période d'observation, jusqu'au travail de terrain (fieldwork) avec les auditeurs et la gestion des constats d'exception (findings).",
    keyArguments: [
      "Définition légale de l'audit : un examen INDÉPENDANT vérifiant si les contrôles sont conçus de façon appropriée et opèrent tels que décrits.",
      "L'auditeur ne peut pas être la personne qui a construit ou opère le contrôle (d'où la séparation stricte de l'audit interne).",
      "L'auditeur ne juge pas si vos contrôles sont parfaits dans l'absolu, mais si ce qui est écrit correspond fidèlement à la réalité du terrain.",
      "Les 4 techniques de test de l'auditeur (du plus faible au plus fort) : 1) Enquête / Entretien oral (le plus faible), 2) Observation, 3) Inspection de documents/exports, 4) Ré-exécution indépendante (Re-performance).",
      "Une entreprise modeste avec peu de contrôles décrits exactement réussira son audit bien plus facilement qu'une entreprise aux politiques ambitieuses mais non appliquées.",
      "Une entreprise peut passer un audit avec succès tout en étant vulnérable (insecure) : à cause du périmètre restreint (scoping), de l'échantillonnage (sampling) et du respect formel des critères.",
      "Distinction entre écart de conception (Design gap = contrôle mal pensé à réécrire) et écart opérationnel (Operating gap = contrôle correct mais oublié en pratique)."
    ],
    keyQuotes: [
      "L'auditeur ne peut pas être la personne qui a conçu ou qui applique les contrôles. L'indépendance fait toute la valeur de la démarche.",
      "Les auditeurs ne jugent pas si vos contrôles sont idéaux dans l'absolu. Ils vérifient uniquement s'ils sont réels et conformes à ce que vous avez écrit.",
      "Une entreprise aux mesures modestes mais rigoureusement documentées réussira un audit bien plus serein qu'une entreprise aux politiques flamboyantes mais inappliquées.",
      "Une organisation peut-elle réussir un audit tout en restant vulnérable ? Absolument. Par le jeu du périmètre restreint, de l'échantillonnage et de la nature formelle des critères.",
      "Une non-conformité récurrente (repeat finding) constatée deux années de suite est traitée avec une sévérité infiniment plus grande qu'une première défaillance."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "The auditor cannot be the person who built the controls. Independence is the entire value of the exercise.",
        quoteFr: "L'auditeur ne peut pas être la personne qui a conçu ou qui applique les contrôles. L'indépendance fait toute la valeur de la démarche.",
        contextFr: "Le principe constitutionnel de l'indépendance de l'auditeur."
      },
      {
        quoteEn: "They are not judging whether your controls are good. Only whether they are real.",
        quoteFr: "Les auditeurs ne jugent pas si vos contrôles sont idéaux dans l'absolu. Ils vérifient uniquement s'ils sont réels et conformes à ce que vous avez écrit.",
        contextFr: "L'alignement scrupuleux entre la parole écrite et la pratique terrain."
      },
      {
        quoteEn: "A company with modest, accurately documented controls will have a cleaner audit than a company with ambitious policies it does not follow.",
        quoteFr: "Une entreprise aux mesures modestes mais rigoureusement documentées réussira un audit bien plus serein qu'une entreprise aux politiques flamboyantes mais inappliquées.",
        contextFr: "Privilégier l'humilité vérifiable à l'ambition fantaisiste."
      },
      {
        quoteEn: "Can an organization pass an audit and still be insecure? Yes. Through scope, sampling, and criteria.",
        quoteFr: "Une organisation peut-elle réussir un audit tout en restant vulnérable ? Absolument. Par le jeu du périmètre restreint, de l'échantillonnage et de la nature formelle des critères.",
        contextFr: "Comprendre pourquoi une entreprise certifiée peut se faire pirater le lendemain."
      },
      {
        quoteEn: "A repeat finding is taken considerably more seriously than a first one.",
        quoteFr: "Une non-conformité récurrente (repeat finding) constatée deux années de suite est traitée avec une sévérité infiniment plus grande qu'une première défaillance.",
        contextFr: "L'impact réputationnel dévastateur de la récidive d'une exception d'audit."
      }
    ],
    visualHighlights: [
      {
        timestamp: "67:02 - 67:14",
        slideTitle: "Which company has the cleaner audit?",
        slideTitleFr: "Quelle Entreprise Réussit le Meilleur Audit ?",
        description: "Comparatif en vert et rouge : à gauche, 'Modeste et fidèle : moins de contrôles, décrits avec exactitude' (vert). À droite, 'Ambitieuse et non appliquée : politiques impressionnantes, jamais pratiquées' (rouge).",
        visualComposition: "Dichotomie graphique percutante démontrant que l'excès de promesses est la cause numéro 1 d'échec.",
        synergyWithVoiceover: "Conseil capital pour les jeunes analystes qui rédigent des politiques irréalistes."
      },
      {
        timestamp: "70:58 - 71:34",
        slideTitle: "Two states: Implemented vs Evidenced",
        slideTitleFr: "Deux États : Implémenté vs Démontré par la Preuve",
        description: "Deux cartes séquentielles : État 1 (Implémenté - le contrôle fonctionne techniquement) -> État 2 (Démontré par la preuve - une trace horodatée a enregistré qu'il a fonctionné).",
        visualComposition: "Flèche de transition montrant que l'absence de l'état 2 détruit la validité de l'état 1 devant l'auditeur.",
        synergyWithVoiceover: "Met le doigt sur la plus grande source de frustration des ingénieurs lors d'un audit."
      },
      {
        timestamp: "74:29 - 74:55",
        slideTitle: "The three mechanisms: Scope, Sampling, Criteria",
        slideTitleFr: "Les Trois Mécanismes : Périmètre, Échantillonnage, Critères",
        description: "Démonstration des 3 leviers expliquant pourquoi une entreprise certifiée peut être piratée le lendemain : Périmètre (l'attaque a eu lieu hors périmètre audité), Échantillonnage (l'échantillon testé n'a pas vu la faille), Critères (le critère était formellement respecté mais insuffisant).",
        visualComposition: "Trois volets explicatifs découpant la réalité des garanties d'audit.",
        synergyWithVoiceover: "Répond définitivement à la grande énigme posée au module 2."
      }
    ],
    harborContext: "Pour Harbor, l'évaluation des écarts montre que le contrôle le plus urgent à implémenter est le MFA obligatoire sur AWS et la revue trimestrielle des accès avec tickets Jira, condition préalable pour lancer le compte à rebours des 3 mois d'observation.",
    takeaways: [
      "Ne jamais mentir ni sur-promettre dans les politiques : chaque écart non tenu devient un constat d'exception d'audit.",
      "Un constat répété d'une année sur l'autre détruit la crédibilité de l'organisation auprès des auditeurs."
    ]
  },
  {
    id: 8,
    timecode: "77:27 - 87:26",
    titleFr: "Module 8 : La Gestion des Risques Tiers & Fournisseurs (TPRM)",
    titleEn: "Third-Party Risk",
    block: "Le Travail Pratique",
    pitchSummary: "La gestion du risque de la chaîne logistique logicielle (TPRM) : on peut sous-traiter une activité technique mais jamais sa responsabilité légale. Couvre l'évaluation des fournisseurs entrants et la réponse aux questionnaires de sécurité des clients sortants.",
    keyArguments: [
      "On peut externaliser un service (hébergement AWS, paiement Stripe, outil RH), mais on n'externalise jamais sa responsabilité légale envers ses clients finaux.",
      "L'effet de concentration du cloud : un incident chez un seul sous-traitant majeur propage le risque instantanément à des milliers d'entreprises.",
      "Le cycle TPRM en 6 étapes : Entrée (Intake), Échelonnement (Tiering), Évaluation (Assessment), Contractualisation (Contracting), Surveillance continue, Fin de contrat (Offboarding).",
      "Le Tiering (Hiérarchisation en 3 niveaux) est capital : évaluer tous les fournisseurs avec la même intensité est impossible et paralyse l'entreprise.",
      "Le moment clé : la sécurité DOIT intervenir AVANT la signature du contrat. Une fois le contrat signé, votre levier de négociation pour imposer des clauses de sécurité est nul.",
      "Côté vendeur : quand les clients vous envoient des questionnaires de sécurité de 100 questions, la solution consiste à maintenir une bibliothèque de réponses approuvées (Answer Library) et à leur fournir un rapport SOC 2 qui remplace 90% des questions."
    ],
    keyQuotes: [
      "On peut sous-traiter une activité technique. On ne peut jamais sous-traiter l'obligation légale de rendre compte (la responsabilité finale).",
      "C'est lors de la contractualisation que les constats d'évaluation se transforment en obligations juridiques contraignantes.",
      "Tout commence avant la signature du contrat : votre pouvoir de négociation s'arrête net dès que l'accord est paraphé.",
      "Un fournisseur évalué une seule fois lors de son référencement décrit une entreprise qui, deux ans plus tard, n'existe déjà plus sous cette forme.",
      "Une grande partie des clients d'entreprise accepteront directement votre rapport d'audit SOC 2 Type II à la place d'un questionnaire fastidieux de cent questions."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "You can outsource an activity. You cannot outsource the accountability.",
        quoteFr: "On peut sous-traiter une activité technique. On ne peut jamais sous-traiter l'obligation légale de rendre compte (la responsabilité finale).",
        contextFr: "L'invariance de la responsabilité juridique du responsable de traitement."
      },
      {
        quoteEn: "Contracting is where findings become obligations.",
        quoteFr: "C'est lors de la contractualisation que les constats d'évaluation se transforment en obligations juridiques contraignantes.",
        contextFr: "La force exécutoire du contrat d'achat."
      },
      {
        quoteEn: "It starts before the contract is signed. Your leverage ends here.",
        quoteFr: "Tout commence avant la signature du contrat : votre pouvoir de négociation s'arrête net dès que l'accord est paraphé.",
        contextFr: "Le timing critique d'intervention du GRC dans le processus d'achat (procurement)."
      },
      {
        quoteEn: "A vendor assessed once at onboarding describes a company that no longer exists.",
        quoteFr: "Un fournisseur évalué une seule fois lors de son référencement décrit une entreprise qui, deux ans plus tard, n'existe déjà plus sous cette forme.",
        contextFr: "L'exigence de surveillance continue des tiers."
      },
      {
        quoteEn: "Many customers accept the report instead of the questionnaire.",
        quoteFr: "Une grande partie des clients d'entreprise accepteront directement votre rapport d'audit SOC 2 Type II à la place d'un questionnaire fastidieux de cent questions.",
        contextFr: "Le retour sur investissement commercial d'un rapport SOC 2 propre."
      }
    ],
    visualHighlights: [
      {
        timestamp: "80:15 - 80:35",
        slideTitle: "The Timing of Leverage",
        slideTitleFr: "Le Moment Stratégique du Pouvoir de Négociation",
        description: "Ligne temporelle mettant en évidence le point de rupture : avant la signature (zone verte de levier où les exigences sont des conditions du contrat), après la signature (point rouge où les demandes ne sont plus que des souhaits que le fournisseur peut refuser).",
        visualComposition: "Frise linéaire contrastée avec mise en garde sur le processus d'achat.",
        synergyWithVoiceover: "Guide concret pour intégrer le GRC dans le cycle d'achat de l'entreprise."
      },
      {
        timestamp: "83:30 - 84:00",
        slideTitle: "Reading an audit report: Four checks",
        slideTitleFr: "Lire un Rapport d'Audit : Les Quatre Réflexes",
        description: "Les 4 réflexes pour auditer le rapport SOC 2 d'un fournisseur : 1) Vérifier le Périmètre (couvre-t-il bien le service acheté ?), 2) Vérifier la Période (le rapport est-il récent ou obsolète ?), 3) Lire les Exceptions (les failles trouvées par l'auditeur), 4) Vérifier les Sous-traitants ultérieurs (ce qui a été exclu).",
        visualComposition: "Checklist en 4 étapes numérotées avec encadré jaune sur la section des exceptions.",
        synergyWithVoiceover: "Enseigne la compétence exacte recherchée par les recruteurs en TPRM."
      },
      {
        timestamp: "86:15 - 86:40",
        slideTitle: "Accuracy Discipline on Questionnaires",
        slideTitleFr: "Rigueur et Vérité sur les Questionnaires de Sécurité",
        description: "Chaîne causale d'avertissement : Répondre 'Oui' à un contrôle non implémenté pour signer un contrat -> Fausse déclaration documentée -> Intégration contractuelle opposable -> Poursuites pénales et civiles en cas de brèche.",
        visualComposition: "Schéma d'escalade du risque juridique lié au mensonge commercial.",
        synergyWithVoiceover: "Rappelle l'éthique professionnelle indispensable de l'analyste GRC."
      }
    ],
    harborContext: "Les fournisseurs critiques d'Harbor sont AWS et son sous-traitant d'analyse de données médicales. En revanche, les outils de design (Figma) ou de prise de rendez-vous sont en Tier 3 (vérification légère sans audit lourd).",
    takeaways: [
      "La résiliation d'un contrat ne garantit pas la suppression des données : la phase de clôture (offboarding) avec attestation de destruction est indispensable.",
      "Un rapport SOC 2 propre d'un sous-traitant fait économiser des semaines d'évaluation par questionnaire."
    ]
  },
  {
    id: 9,
    timecode: "87:27 - 91:34",
    titleFr: "Module 9 : Les Outils Logiciels du GRC & La Primauté du Jugement Humain",
    titleEn: "The Tools",
    block: "Le Travail Pratique",
    pitchSummary: "Clarification réaliste sur l'outillage : ce que font réellement les plateformes d'automatisation (Vanta, Drata) et les plateformes d'entreprise (ServiceNow), ce qu'elles ne feront jamais, et pourquoi le tableur reste le socle universel de discernement.",
    keyArguments: [
      "Deux grandes catégories d'outils : Plateformes d'automatisation de conformité (PME/startups : connecteurs API cloud pour collecter des preuves techniques en continu) vs GRC d'entreprise (grands groupes : workflows lourds de gouvernance et de reporting au conseil d'administration).",
      "Ce que les outils automatisent très bien : la vérification des réglages techniques (chiffrement activé, MFA forcé, comptes fermés à temps).",
      "Ce que les outils ne feront JAMAIS : conduire l'évaluation des risques métier, rédiger des politiques adaptées à votre culture, gérer les contrôles humains (exercices de crise, revues de prestataires).",
      "Attention au piège du 'tableau de bord tout vert' : une conformité technique à 100% sur un outil peut masquer une absence totale de sécurité humaine et organisationnelle.",
      "La boîte à outils réelle au quotidien : Tableurs (Excel/Google Sheets), Éditeur de texte (Word/Docs pour les politiques), Outil de ticketing (Jira pour tracer les actions), Consoles Cloud/IAM (AWS, Google Workspace, Okta pour extraire les listes d'utilisateurs)."
    ],
    keyQuotes: [
      "L'automatisation fonctionne à merveille pour une catégorie précise de contrôles : les réglages techniques vérifiables par interface de programmation (API)... Mais elle ne couvre pas le reste du métier.",
      "Un tableau de bord entièrement vert peut très bien mesurer des indicateurs qui ne sont pas les bons.",
      "L'outillage prend en charge les tâches répétitives. Le jugement et le discernement, eux, restent entièrement humains.",
      "Être véritablement à l'aise avec un tableur est bien plus utile dans ce métier que la maîtrise superficielle de n'importe quel logiciel propriétaire.",
      "La clarté d'expression écrite est la compétence la plus sous-estimée de toute la cybersécurité."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Automation works well for one class of control: technical settings that can be read through an interface... And it does not cover the rest of the job.",
        quoteFr: "L'automatisation fonctionne à merveille pour une catégorie précise de contrôles : les réglages techniques vérifiables par interface de programmation (API)... Mais elle ne couvre pas le reste du métier.",
        contextFr: "Distinguer la collecte d'éléments de configuration et l'intelligence de gouvernance."
      },
      {
        quoteEn: "A green dashboard can be measuring the wrong things.",
        quoteFr: "Un tableau de bord entièrement vert peut très bien mesurer des indicateurs qui ne sont pas les bons.",
        contextFr: "L'illusion de sécurité causée par les dashboards préfabriqués."
      },
      {
        quoteEn: "Tooling handles the repetitive part. The judgment stays where it was.",
        quoteFr: "L'outillage prend en charge les tâches répétitives. Le jugement et le discernement, eux, restent entièrement humains.",
        contextFr: "Pérennité de la valeur humaine de l'analyste face aux outils."
      },
      {
        quoteEn: "Being genuinely good with a spreadsheet is more useful here than familiarity with any specific platform.",
        quoteFr: "Être véritablement à l'aise avec un tableur est bien plus utile dans ce métier que la maîtrise superficielle de n'importe quel logiciel propriétaire.",
        contextFr: "La compétence universelle recherchée en entretien d'embauche."
      },
      {
        quoteEn: "Writing clearly is the underrated skill in this field.",
        quoteFr: "La clarté d'expression écrite est la compétence la plus sous-estimée de toute la cybersécurité.",
        contextFr: "L'importance décisive de la rigueur stylistique et synthétique."
      }
    ],
    visualHighlights: [
      {
        timestamp: "88:30 - 89:00",
        slideTitle: "Automation vs What no platform does for you",
        slideTitleFr: "L'Automatisation vs Ce Qu'Aucun Logiciel ne Fera pour Vous",
        description: "Mise en miroir : à gauche, les contrôles automatiques vérifiables par API. À droite, 3 piliers qui restent 100% manuels : Jugement (l'analyse de risque), Rédaction (les politiques sur mesure), Humain (les comportements et arbitrages).",
        visualComposition: "Tableau comparatif avec icônes d'alerte rouge sur le facteur humain.",
        synergyWithVoiceover: "Rassure sur la pérennité du travail de l'analyste face au battage publicitaire des éditeurs de logiciels."
      },
      {
        timestamp: "90:25 - 90:55",
        slideTitle: "The Actual Toolkit",
        slideTitleFr: "La Boîte à Outils Réelle du Quotidien",
        description: "Présentation visuelle des 4 outils du quotidien : Tableurs (registre, mapping), Traitement de texte (politiques), Système de tickets (remédiation Jira où vivent les développeurs), Consoles Cloud et Gestion des Identités.",
        visualComposition: "Quatre quadrants illustrant l'environnement de travail réel.",
        synergyWithVoiceover: "Démystifie les exigences logicielles excessives des fiches de poste."
      }
    ],
    harborContext: "Pour 80 personnes chez Harbor, un tableur bien structuré suffit amplement pour le premier cycle SOC 2. L'argent est plus utilement investi dans l'implémentation de contrôles techniques que dans une licence logicielle coûteuse.",
    takeaways: [
      "La maîtrise avancée d'Excel/Sheets et la clarté rédactionnelle sont infiniment plus valorisantes en entretien que la connaissance d'un outil GRC propriétaire.",
      "Les actions de remédiation doivent être intégrées dans le système de tickets déjà utilisé par l'ingénierie (Jira)."
    ]
  },
  {
    id: 10,
    timecode: "91:35 - 99:38",
    titleFr: "Module 10 : Les Certifications Professionnelles & L'Ordre Logique",
    titleEn: "Certifications",
    block: "La Profession",
    pitchSummary: "Positionnement lucide sur les certifications : leur véritable rôle (passer le filtre initial des recruteurs et des robots ATS), leur ordre logique d'obtention, et les pièges coûteux à éviter.",
    keyArguments: [
      "Les certifications ouvrent la porte au stade du tri de CV ; elles ne vous font PAS embaucher à elles seules et ne remplacent jamais le jugement en situation réelle.",
      "Les deux certifications idéales pour débuter : ISC2 Certified in Cybersecurity (CC - économique, bases solides) et CompTIA Security+ (la plus demandée pour passer les filtres RH sur le marché).",
      "Une fois en poste : ISC2 CGRC (anciennement CAP, le meilleur alignement thématique direct avec le GRC), ISACA CISA (la référence absolue pour l'audit IT), ISACA CRISC (axée sur la gestion des risques), ISO 27001 Lead Auditor.",
      "L'erreur classique à éviter absolument : tenter le CISSP dès le départ. Il exige 5 ans d'expérience validée et des mois d'étude pour un retour sur investissement nul à l'entrée.",
      "Alternative puissante et gratuite : lire les sources primaires officielles (le document NIST CSF 2.0, le guide NIST SP 800-30, les TSC de l'AICPA) pour acquérir le vocabulaire exact qui impressionne les recruteurs en entretien."
    ],
    keyQuotes: [
      "Les certifications ouvrent les portes lors du tri initial des CV. Ce ne sont pas elles qui vous font embaucher, ni elles qui vous rendent compétent sur le terrain.",
      "Si vous ne devez en passer qu'une seule au départ : Security+ est celle qui possède la valeur de reconnaissance la plus élevée sur le marché.",
      "Ce ne sont pas des titres d'entrée de carrière : les viser trop tôt coûte un temps précieux pour un retour sur investissement décevant.",
      "L'erreur n'est pas de choisir la mauvaise certification, mais d'en collectionner une troisième et une quatrième au lieu de réaliser des projets concrets démontrant votre jugement.",
      "Lire les textes originaux des normes plutôt que des résumés est ce qui vous permet de parler avec précision — et c'est cette précision chirurgicale que remarquent les recruteurs en entretien."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Certifications open doors at the screening stage. They are not what gets you hired and not what makes you good at the job.",
        quoteFr: "Les certifications ouvrent les portes lors du tri initial des CV. Ce ne sont pas elles qui vous font embaucher, ni elles qui vous rendent compétent sur le terrain.",
        contextFr: "Remettre les diplômes à leur juste place de signal de tri."
      },
      {
        quoteEn: "If you can only do one: Security+ is the one with market value.",
        quoteFr: "Si vous ne devez en passer qu'une seule au départ : Security+ est celle qui possède la valeur de reconnaissance la plus élevée sur le marché.",
        contextFr: "Le standard de reconnaissance le plus universel pour un premier emploi."
      },
      {
        quoteEn: "These are not entry-level credentials. Pursuing them out of sequence is expensive in time and produces less than the effort deserves.",
        quoteFr: "Ce ne sont pas des titres d'entrée de carrière : les viser trop tôt coûte un temps précieux pour un retour sur investissement décevant.",
        contextFr: "Éviter l'impasse du CISSP ou CISA sans l'expérience requise."
      },
      {
        quoteEn: "The mistake is not picking the wrong one. It is collecting a third and fourth instead of doing something that demonstrates judgment.",
        quoteFr: "L'erreur n'est pas de choisir la mauvaise certification, mais d'en collectionner une troisième et une quatrième au lieu de réaliser des projets concrets démontrant votre jugement.",
        contextFr: "Contre la collectionnite stérile de badges."
      },
      {
        quoteEn: "Reading the actual documents rather than summaries is what lets you speak with specificity — and specificity is what interviewers notice.",
        quoteFr: "Lire les textes originaux des normes plutôt que des résumés est ce qui vous permet de parler avec précision — et c'est cette précision chirurgicale que remarquent les recruteurs en entretien.",
        contextFr: "La force du vocabulaire exact tiré des sources primaires."
      }
    ],
    visualHighlights: [
      {
        timestamp: "92:45 - 93:15",
        slideTitle: "Three separate mechanisms",
        slideTitleFr: "Trois Mécanismes Distincts d'une Certification",
        description: "Décomposition des 3 rôles d'une certification : Filtre par mots-clés (filtre logiciel ATS des RH), Signal de motivation (prouve l'engagement d'une reconversion), Apprentissage réel (connaissances acquises).",
        visualComposition: "Trois volets explicatifs hiérarchisant l'utilité réelle des diplômes.",
        synergyWithVoiceover: "Évite aux candidats de tomber dans la collectionnite stérile de badges."
      },
      {
        timestamp: "96:25 - 97:00",
        slideTitle: "And then the CISSP",
        slideTitleFr: "Et Qu'en Est-il du CISSP ?",
        description: "Graphique explicatif montrant l'obligation des 5 ans d'expérience pour valider le CISSP et l'impasse stratégique que cela représente pour un débutant.",
        visualComposition: "Badge CISSP barré temporairement avec mention « Objectif de milieu de carrière, pas point de départ ».",
        synergyWithVoiceover: "Prévient une perte de temps et d'argent très courante chez les candidats."
      },
      {
        timestamp: "98:58 - 99:35",
        slideTitle: "A Realistic Sequence",
        slideTitleFr: "La Trajectoire Chronologique Réaliste",
        description: "Feuille de route chronologique en 5 paliers : 1) Security+ d'abord, 2) Lire les textes sources des normes, 3) Postuler avant de se sentir prêt, 4) Certifications spécialisées une fois en poste (CISA/CRISC), 5) CISSP plus tard.",
        visualComposition: "Escalier séquentiel élégant balisant le plan de carrière.",
        synergyWithVoiceover: "Offre un plan d'action immédiat et pragmatique."
      }
    ],
    harborContext: "Pour postuler sur le poste de premier analyste GRC chez Harbor, avoir Security+ et être capable de décortiquer le NIST CSF et SOC 2 en entretien est largement suffisant.",
    takeaways: [
      "Priorité absolue : passer Security+ pour franchir les filtres de tri RH, puis lire les textes sources des normes.",
      "Ne pas attendre d'être 'prêt à 100%' pour postuler : les entretiens apprennent ce qui est réellement demandé."
    ]
  },
  {
    id: 11,
    timecode: "99:39 - 110:20",
    titleFr: "Module 11 : La Recherche d'Emploi, Entretiens & Résolution Harbor Analytics",
    titleEn: "The Job Search & Resolution",
    block: "La Profession",
    pitchSummary: "Comment décrocher un poste en GRC malgré la cacophonie des intitulés, valoriser une expérience professionnelle transférable sur son CV, réussir les questions de mise en situation en entretien et le plan d'action des 90 premiers jours résolvant le cas Harbor Analytics.",
    keyArguments: [
      "Le problème des intitulés : le métier porte plus de 10 noms différents (Analyste GRC, Conformité IT, Spécialiste Sécurité de l'Information, Auditeur SI). Règle : chercher les mots de fond (SOC 2, NIST CSF, Évaluation des risques, Risque tiers) plutôt que le titre exact.",
      "Les 5 viviers qui recrutent : Éditeurs SaaS B2B, Secteurs régulés (Santé, Finance), Cabinets de conseil (le moyen le plus rapide d'accumuler de l'expérience), Cabinets d'audit, Prestataires de conformité managée.",
      "Traduire son expérience passée : gestion de la documentation qualité -> élaboration de procédures ; réponse à un contrôle qualité -> support d'audit ; sélection de fournisseurs -> risque tiers ; gestion des droits -> gestion des accès.",
      "Ce que testent les entretiens : 1) Concepts de base (différence entre risque et problème, pourquoi conformité != sécurité), 2) Jugement face à des situations sans réponse parfaite, 3) Clarté de communication face à des métiers récalcitrants, 4) Motivation réelle.",
      "Question d'entretien classique : « Que feriez-vous lors de vos 90 premiers jours ? » -> Réponse : Commencer par comprendre et écouter plutôt que de vouloir tout changer d'un coup.",
      "Résolution finale Harbor Analytics : En 90 jours, l'analyste cartographie les données clients, réduit le périmètre SOC 2 à la base AWS de production, impose le MFA, rédige 7 politiques réalistes, active les revues trimestrielles et démarre la période d'observation de 3 mois pour débloquer le contrat."
    ],
    keyQuotes: [
      "Recherchez le contenu concret du poste, pas son intitulé formel.",
      "Une part immense du travail connexe au GRC s'exerce dans des métiers qui ne portent pas le mot sécurité — et les candidats échouent souvent à le valoriser car ils ignorent sa pertinence.",
      "Décrivez-moi comment vous mèneriez une analyse de risque : formulez votre réponse sous forme d'un processus chronologique étape par étape, jamais comme une simple définition théorique.",
      "Commencez par comprendre avant de vouloir transformer. La pire erreur serait d'annoncer une refonte complète du programme dès votre deuxième semaine en poste.",
      "Voilà ce que produit réellement ce métier : non pas une sécurité absolue, mais la capacité de savoir ce que l'on possède, de décider lucidement de ce que l'on accepte, et de le démontrer avec intégrité."
    ],
    keyQuotesBilingual: [
      {
        quoteEn: "Search the substance, not the title.",
        quoteFr: "Recherchez le contenu concret du poste, pas son intitulé formel.",
        contextFr: "Conseil pour contourner la variété des intitulés de postes RH."
      },
      {
        quoteEn: "A great deal of GRC-adjacent work happens in roles that are not called security — and people routinely fail to present it because they do not recognize it as relevant.",
        quoteFr: "Une part immense du travail connexe au GRC s'exerce dans des métiers qui ne portent pas le mot sécurité — et les candidats échouent souvent à le valoriser car ils ignorent sa pertinence.",
        contextFr: "La valorisation des compétences transférables (qualité, audit, juridique, gestion de projet)."
      },
      {
        quoteEn: "Walk me through how you'd run a risk assessment: structure the answer as a process, not a definition.",
        quoteFr: "Décrivez-moi comment vous mèneriez une analyse de risque : formulez votre réponse sous forme d'un processus chronologique étape par étape, jamais comme une simple définition théorique.",
        contextFr: "L'art de répondre aux mises en situation en entretien d'embauche."
      },
      {
        quoteEn: "Start by understanding, not changing. What you do not do is announce a program overhaul in week two.",
        quoteFr: "Commencez par comprendre avant de vouloir transformer. La pire erreur serait d'annoncer une refonte complète du programme dès votre deuxième semaine en poste.",
        contextFr: "Posture d'humilité et d'écoute lors de la prise de poste."
      },
      {
        quoteEn: "That is what this job produces: not security, but the ability to know, decide, and demonstrate.",
        quoteFr: "Voilà ce que produit réellement ce métier : non pas une sécurité absolue, mais la capacité de savoir ce que l'on possède, de décider lucidement de ce que l'on accepte, et de le démontrer avec intégrité.",
        contextFr: "La définition philosophique et professionnelle ultime du rôle d'analyste GRC."
      }
    ],
    visualHighlights: [
      {
        timestamp: "100:15 - 100:45",
        slideTitle: "The same job, advertised under ten different names",
        slideTitleFr: "Le Même Métier, Publié sous Dix Intitulés Différents",
        description: "Nuage d'étiquettes flottantes montrant la multiplicité des titres de postes pour le même travail quotidien (Analyste GRC, Conformité IT, Spécialiste Sécurité, Auditeur SI...).",
        visualComposition: "Disposition en mosaïque montrant la dispersion des termes sur les job boards.",
        synergyWithVoiceover: "Donne la clé pour démultiplier ses résultats de recherche d'emploi."
      },
      {
        timestamp: "102:30 - 103:00",
        slideTitle: "Six translations from adjacent experience",
        slideTitleFr: "Six Traductions d'Expériences Professionnelles Connexes",
        description: "Tableau de conversion en 6 lignes : ce que vous faisiez auparavant (à gauche) vs le nom que ce métier lui donne (à droite) : ex. 'Documenter un processus métier' -> 'Élaboration de procédures de sécurité'.",
        visualComposition: "Tableau de traduction bicolore très valorisant pour les candidats en reconversion.",
        synergyWithVoiceover: "Offre les formulations exactes à insérer sur son profil LinkedIn et son CV."
      },
      {
        timestamp: "108:40 - 109:45",
        slideTitle: "How that sequence actually runs (Harbor Resolution)",
        slideTitleFr: "L'Enchaînement Opérationnel Réel (Résolution Harbor)",
        description: "Frise finale en 6 étapes chronologiques résolvant le cas Harbor Analytics : 1) Inventaire d'abord, 2) Périmètre restreint, 3) Évaluation des risques, 4) Dérogations documentées, 5) 7 Politiques rédigées, 6) Début de l'horloge d'observation SOC 2.",
        visualComposition: "Schéma d'aboutissement complet bouclant avec la situation de blocage initiale de la minute 00:15.",
        synergyWithVoiceover: "Démontre comment la maîtrise de la méthode résout les blocages business et transforme l'analyste GRC en partenaire de croissance."
      }
    ],
    harborContext: "L'analyste GRC sauve le deal d'Harbor Analytics en apportant aux commerciaux un calendrier honnête et défendable pour le prospect, tout en mettant l'entreprise en conformité HIPAA.",
    takeaways: [
      "Le GRC ne produit pas la sécurité absolue : il produit la capacité de savoir ce qu'on a, de décider de ce qu'on accepte, et de le démontrer avec intégrité.",
      "Les compétences clés d'un analyste sont l'écoute, la traduction rigoureuse et la médiation entre les impératifs commerciaux et techniques."
    ]
  }
];

export const CORE_QUOTES = [
  {
    quote: "Il n'y a pas de programmation en GRC. C'est le pan de la cybersécurité où la clarté rédactionnelle et la rigueur d'exécution comptent bien plus qu'un bagage technique préalable.",
    quoteFr: "Il n'y a pas de programmation en GRC. C'est le pan de la cybersécurité où la clarté rédactionnelle et la rigueur d'exécution comptent bien plus qu'un bagage technique préalable.",
    quoteEn: "There is no coding in GRC. This is the part of security where clear writing and reliable follow-through matter more than a technical background.",
    author: "Formateur de la Masterclass",
    context: "Orientation initiale et élimination de la barrière technique",
    module: 1
  },
  {
    quote: "Vous ne décidez PAS des risques. L'analyste en risques produit l'évaluation objective et présente les options ; la personne qui dirige la fonction métier décide d'accepter le risque ou d'investir des fonds.",
    quoteFr: "Vous ne décidez PAS des risques. L'analyste en risques produit l'évaluation objective et présente les options ; la personne qui dirige la fonction métier décide d'accepter le risque ou d'investir des fonds.",
    quoteEn: "You do NOT decide the risks. A risk analyst produces the assessment and presents the options. The person who owns the business function decides whether to accept or spend money to reduce it.",
    author: "Formateur de la Masterclass",
    context: "Postulat fondamental sur l'autorité et le rôle du GRC",
    module: 2
  },
  {
    quote: "Une mesure de sécurité qui fonctionne mais ne produit aucune trace horodatée de son fonctionnement est, du point de vue d'un auditeur de conformité, une mesure qui n'existe tout simplement pas.",
    quoteFr: "Une mesure de sécurité qui fonctionne mais ne produit aucune trace horodatée de son fonctionnement est, du point de vue d'un auditeur de conformité, une mesure qui n'existe tout simplement pas.",
    quoteEn: "A control that works but produces no record of working is, from a compliance standpoint, a control that does not exist.",
    author: "Formateur de la Masterclass",
    context: "La primauté absolue de la preuve auditable (Evidence)",
    module: 2
  },
  {
    quote: "Presque tous les référentiels de sécurité exigent les mêmes fondations. Se conformer à un second référentiel relève essentiellement d'un exercice de traduction et de mise en correspondance des contrôles.",
    quoteFr: "Presque tous les référentiels de sécurité exigent les mêmes fondations. Se conformer à un second référentiel relève essentiellement d'un exercice de traduction et de mise en correspondance des contrôles.",
    quoteEn: "Nearly every framework requires the same things. Adding a second framework is mostly a translation exercise.",
    author: "Formateur de la Masterclass",
    context: "La cartographie unifiée des normes (SOC 2, ISO, HIPAA)",
    module: 3
  },
  {
    quote: "Tout programme de sécurité commence exactement au même endroit — et ce n'est pas par un référentiel normatif. C'est par un inventaire.",
    quoteFr: "Tout programme de sécurité commence exactement au même endroit — et ce n'est pas par un référentiel normatif. C'est par un inventaire.",
    quoteEn: "Every security program starts in the same place — and it is not a framework. It is an inventory.",
    author: "Formateur de la Masterclass",
    context: "La hiérarchie des priorités d'action",
    module: 4
  },
  {
    quote: "Un risque est un scénario articulé, pas un simple mot. La syntaxe canonique en 4 composantes : Une menace menace un actif de valeur, en exploitant une vulnérabilité, provoquant une conséquence chiffrée.",
    quoteFr: "Un risque est un scénario articulé, pas un simple mot. La syntaxe canonique en 4 composantes : Une menace menace un actif de valeur, en exploitant une vulnérabilité, provoquant une conséquence chiffrée.",
    quoteEn: "A risk is a scenario, not a thing. Four slots, one sentence: Something threatens something valuable, by exploiting a weakness, resulting in a consequence.",
    author: "Formateur de la Masterclass",
    context: "La rigueur grammaticale et logique du registre des risques",
    module: 5
  },
  {
    quote: "Une politique de sécurité dépourvue de processus formel de dérogation est une politique qui sera violée clandestinement.",
    quoteFr: "Une politique de sécurité dépourvue de processus formel de dérogation est une politique qui sera violée clandestinement.",
    quoteEn: "A policy without an exception process is a policy that gets violated silently.",
    author: "Formateur de la Masterclass",
    context: "La réalité opérationnelle des politiques d'entreprise",
    module: 6
  },
  {
    quote: "Une organisation peut-elle réussir un audit tout en restant vulnérable ? Absolument. Par le jeu du périmètre restreint, de l'échantillonnage et de la nature formelle des critères.",
    quoteFr: "Une organisation peut-elle réussir un audit tout en restant vulnérable ? Absolument. Par le jeu du périmètre restreint, de l'échantillonnage et de la nature formelle des critères.",
    quoteEn: "Can an organization pass an audit and still be insecure? Yes. Through scope, sampling, and criteria.",
    author: "Formateur de la Masterclass",
    context: "Démystification de la conformité vs la sécurité absolue",
    module: 7
  },
  {
    quote: "On peut sous-traiter une activité technique. On ne peut jamais sous-traiter l'obligation légale de rendre compte (la responsabilité finale).",
    quoteFr: "On peut sous-traiter une activité technique. On ne peut jamais sous-traiter l'obligation légale de rendre compte (la responsabilité finale).",
    quoteEn: "You can outsource an activity. You cannot outsource the accountability.",
    author: "Formateur de la Masterclass",
    context: "Le principe directeur du risque tiers (TPRM)",
    module: 8
  },
  {
    quote: "L'outillage prend en charge les tâches répétitives. Le jugement et le discernement, eux, restent entièrement humains.",
    quoteFr: "L'outillage prend en charge les tâches répétitives. Le jugement et le discernement, eux, restent entièrement humains.",
    quoteEn: "Tooling handles the repetitive part. The judgment stays where it was.",
    author: "Formateur de la Masterclass",
    context: "Ce que les outils d'automatisation (Vanta/Drata) ne feront jamais",
    module: 9
  },
  {
    quote: "Voilà ce que produit réellement ce métier : non pas une sécurité absolue, mais la capacité de savoir ce que l'on possède, de décider lucidement de ce que l'on accepte, et de le démontrer avec intégrité.",
    quoteFr: "Voilà ce que produit réellement ce métier : non pas une sécurité absolue, mais la capacité de savoir ce que l'on possède, de décider lucidement de ce que l'on accepte, et de le démontrer avec intégrité.",
    quoteEn: "That is what this job produces: not security, but the ability to know, decide, and demonstrate.",
    author: "Formateur de la Masterclass",
    context: "Conclusion générale sur la mission ultime de l'analyste GRC",
    module: 11
  }
];

export const FRAMEWORKS_LIST = [
  {
    id: "soc2",
    name: "SOC 2 (AICPA)",
    region: "US / International",
    type: "Marché / Contractuel (Volontaire)",
    enforcement: "Auditeurs experts-comptables certifiés (CPA)",
    focus: "Prestataires de services technologiques et SaaS hébergeant des données clients",
    prescriptiveness: "Non prescriptif (définit le résultat attendu, pas la méthode)",
    keyNuance: "Type I (date fixe, conception) vs Type II (période de 3 à 12 mois, efficacité opérationnelle). 5 critères TSC (Sécurité obligatoire, Disponibilité, Intégrité, Confidentialité, Vie privée optionnels)."
  },
  {
    id: "gdpr",
    name: "RGPD / GDPR (Règlement UE 2016/679)",
    region: "Union Européenne",
    type: "Règlementation légale obligatoire",
    enforcement: "Autorités de protection des données (CNIL, DPC, BfDI...)",
    focus: "Toute organisation traitant des données de résidents européens",
    prescriptiveness: "Principes stricts (Minimisation, Finalité, Droit à l'oubli, Sécurité) et Responsabilité (Accountability)",
    keyNuance: "Sanctions jusqu'à 20M€ ou 4% du CA mondial. DPA obligatoire (Art. 28) avec tous les sous-traitants et notification des failles en 72h."
  },
  {
    id: "nis2",
    name: "Directive NIS 2 (UE 2022/2555)",
    region: "Union Européenne",
    type: "Directive européenne contraignante",
    enforcement: "Autorités nationales de cybersécurité (ANSSI en France)",
    focus: "18 secteurs critiques (Entités Essentielles & Importantes) et leur chaîne d'approvisionnement",
    prescriptiveness: "Mesures de gestion des risques cyber, sécurité de la chaîne logicielle et déclarations rapides",
    keyNuance: "Responsabilité personnelle des directeurs généraux et calendrier d'alerte en 24h (alerte précoce) puis 72h."
  },
  {
    id: "dora",
    name: "DORA (Règlement UE 2022/2554)",
    region: "Union Européenne",
    type: "Règlement financier obligatoire",
    enforcement: "Régulateurs financiers (ACPR, AMF, BCE, ABE, AEAPP, AEMF)",
    focus: "Institutions financières et prestataires tiers critiques de services TIC (Cloud/SaaS)",
    prescriptiveness: "Exigences très précises sur les tests de résilience (TLPT/TIBER-EU), le registre des tiers et les métriques RTO/RPO",
    keyNuance: "Pouvoir de surveillance directe des régulateurs sur les hyperscalers et éditeurs SaaS critiques."
  },
  {
    id: "ai-act",
    name: "EU AI Act (Règlement UE 2024/1689)",
    region: "Union Européenne",
    type: "Législation européenne sur l'IA",
    enforcement: "Bureau européen de l'IA (AI Office) et autorités nationales",
    focus: "Fournisseurs et déployeurs de systèmes d'intelligence artificielle",
    prescriptiveness: "Approche par les risques : interdiction des pratiques inacceptables, obligations strictes pour le Haut Risque",
    keyNuance: "Sanctions jusqu'à 35M€ ou 7% du CA mondial. Traçabilité des jeux de données, supervision humaine et robustesse cyber."
  },
  {
    id: "eu-mdr",
    name: "EU MDR (Règlement Dispositifs Médicaux 2017/745)",
    region: "Union Européenne",
    type: "Règlementation médicale obligatoire",
    enforcement: "Organismes notifiés accrédités et agences du médicament (ANSM)",
    focus: "Dispositifs médicaux incluant les logiciels de santé autonomes (SaMD)",
    prescriptiveness: "Exigences cliniques et cybersécurité tout au long du cycle de vie (Security by Design, CEI 62304)",
    keyNuance: "Un logiciel SaMD d'analytique médicale peut requérir un marquage CE médical de classe IIa/IIb sous peine d'interdiction de vente."
  },
  {
    id: "nist-csf",
    name: "NIST CSF 2.0 (2024)",
    region: "US / International",
    type: "Cadre structurel volontaire",
    enforcement: "Non audité, aucune certification officielle",
    focus: "Tout type d'organisation voulant structurer son programme de cybersécurité",
    prescriptiveness: "Structure d'évaluation et de feuille de route (Gap assessment)",
    keyNuance: "6 fonctions fondamentales : Govern (Gouverner, ajouté en 2.0), Identify, Protect, Detect, Respond, Recover."
  },
  {
    id: "baa",
    name: "HIPAA & BAA (Business Associate Agreement)",
    region: "États-Unis",
    type: "Légal / Réglementaire (Obligation de loi US)",
    enforcement: "Département américain HHS (Office for Civil Rights - OCR)",
    focus: "Organismes de santé (Covered entities) et leurs sous-traitants SaaS (Business Associates)",
    prescriptiveness: "Règles administratives, physiques et techniques. 'Addressable' = obligatoire ou alternative justifiée.",
    keyNuance: "Le BAA est le contrat fédéral impératif liant le client santé au SaaS et le SaaS à AWS sous peine de sanctions pénales."
  },
  {
    id: "pci-dss",
    name: "PCI DSS v4.0",
    region: "International",
    type: "Contractuel / Industriel",
    enforcement: "Consortium des cartes bancaires (Visa, Mastercard...) via les banques acquéreuses",
    focus: "Toute entité stockant, traitant ou transmettant des données de cartes bancaires",
    prescriptiveness: "Hyper-prescriptif avec exigences précises de configuration",
    keyNuance: "La meilleure stratégie est l'évitement et la réduction de périmètre en déléguant l'encaissement à Stripe."
  },
  {
    id: "iso27001",
    name: "ISO/IEC 27001:2022",
    region: "International",
    type: "Norme internationale certifiable",
    enforcement: "Organismes de certification accrédités (AFNOR, BSI, Bureau Veritas...)",
    focus: "Entreprises opérant à l'international hors USA",
    prescriptiveness: "Système de management de la sécurité (SMSI) avec annexe de contrôles (93 mesures)",
    keyNuance: "Délivre un certificat officiel opposable mondialement (contrairement au rapport d'attestation SOC 2)."
  }
];

export interface HarborScenario {
  id: string;
  threat: string;
  asset: string;
  vulnerability: string;
  consequence: string;
  likelihood: number;
  impact: number;
  owner: string;
  treatment: 'Réduire' | 'Transférer' | 'Éviter' | 'Accepter';
  rationale: string;
}

export const HARBOR_SCENARIOS: HarborScenario[] = [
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
    rationale: "Implémentation immédiate du MFA obligatoire sur Okta/AWS IAM et déploiement de clés matérielles FIDO2."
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
    rationale: "Mise en place de tests de restauration automatisés trimestriels avec RTO (durée de reprise) < 4h et RPO (perte de données) < 1h."
  },
  {
    id: "R-03",
    threat: "Collaborateur démissionnaire malveillant",
    asset: "Code source propriétaire et clés secrètes d'API",
    vulnerability: "Procédure manuelle de départ (offboarding) avec délai de révocation des comptes excédant 48 heures",
    consequence: "Exfiltration du code source et publication accidentelle de clés d'accès AWS vers des dépôts publics GitHub",
    likelihood: 3,
    impact: 4,
    owner: "Directrice des Ressources Humaines (Head of People)",
    treatment: "Réduire",
    rationale: "Automatisation de la révocation des habilitations via connecteur SCIM entre le SIRH et l'annuaire d'entreprise dès l'heure du départ."
  },
  {
    id: "R-04",
    threat: "Sous-traitant SaaS de support client compromis",
    asset: "Coordonnées de contact et tickets d'assistance des clients",
    vulnerability: "Fournisseur tiers sans rapport d'audit SOC 2 ni évaluation de sécurité annuelle (lacune de TPRM)",
    consequence: "Attaque par rebond de la chaîne logicielle (Supply Chain) exposant les communications confidentielles",
    likelihood: 3,
    impact: 3,
    owner: "Responsable Relation Client (Customer Success Lead)",
    treatment: "Réduire",
    rationale: "Déploiement d'un programme de gestion des risques liés aux tiers (TPRM) : questionnaire de sécurité annuel et exigence contractuelle d'attestation SOC 2."
  },
  {
    id: "R-05",
    threat: "Dépassement de capacité sur la base de données historique",
    asset: "Module de reporting analytique ancien",
    vulnerability: "Architecture non élastique hébergée sur une instance EC2 ancienne",
    consequence: "Ralentissement des requêtes analytiques portant sur les données archivées de plus de deux ans",
    likelihood: 4,
    impact: 2,
    owner: "Directeur Général (CEO) & Directeur Ingénierie",
    treatment: "Accepter",
    rationale: "Acceptation formelle du risque signée pour une durée de 6 mois, la migration vers AWS RDS étant planifiée pour le trimestre prochain."
  }
];

export const HARBOR_STEPS = [
  {
    dayRange: "Jours 1 à 15",
    title: "Étape 1 : Cartographie des Données (Data-First Inventory)",
    objective: "Découvrir où résident réellement les données sans se perdre dans la liste exhaustive des serveurs.",
    action: "Entretiens avec le Lead Dev, l'administrateur SaaS et la direction financière (analyse des notes de frais pour détecter l'informatique fantôme / Shadow IT).",
    finding: "Découverte que les données de santé des 2 clients médicaux sont cantonnées à un cluster PostgreSQL AWS isolé.",
    deliverable: "Inventaire en 9 colonnes avec statut 'Restreint' attribué à la base PostgreSQL de production."
  },
  {
    dayRange: "Jours 16 à 30",
    title: "Étape 2 : Cadrage Étroit du Périmètre (Narrow Scoping)",
    objective: "Réduire le périmètre d'audit SOC 2 pour limiter le coût, la durée et la complexité des contrôles.",
    action: "Négociation avec l'auditeur CPA et les commerciaux : exclure le site vitrine marketing et les outils internes sans données clients.",
    finding: "Seule la plateforme SaaS de production et les systèmes qui s'y connectent sont inscrits au périmètre officiel du SOC 2.",
    deliverable: "Note de cadrage du périmètre d'audit (Scoping Memo) validée et signée par la direction générale."
  },
  {
    dayRange: "Jours 31 à 45",
    title: "Étape 3 : Évaluation des Risques & Registre Initial",
    objective: "Formuler les scénarios de risque selon la règle des 4 composantes [Menace + Actif + Faille + Conséquence].",
    action: "Identification de la faille majeure : console cloud AWS sans authentification multifacteur (MFA) pour 12 ingénieurs.",
    finding: "Scénario coté Risque Élevé : Hameçonnage d'un compte ingénieur -> accès direct aux données de santé -> violation HIPAA avec publication de brèche.",
    deliverable: "Registre des risques comportant 18 scénarios réalistes, validé par le VP Engineering."
  },
  {
    dayRange: "Jours 46 à 60",
    title: "Étape 4 : Rédaction des 7 Politiques & Implémentation des Contrôles",
    objective: "Établir des politiques courtes et respectées, assorties d'un processus formel de dérogation.",
    action: "Activation du MFA obligatoire sur AWS IAM/Okta et rédaction des 7 politiques essentielles (Accès, Chiffrement, Incident...).",
    finding: "Mise en place de la revue trimestrielle des accès avec génération automatique de tickets Jira pour preuve d'audit.",
    deliverable: "Pack des 7 politiques approuvées par le CEO + premier export de configuration technique AWS prouvant le chiffrement au repos."
  },
  {
    dayRange: "Jours 61 à 90+",
    title: "Étape 5 : Lancement de l'Horloge d'Observation & Clôture du Deal",
    objective: "Démarrer la période d'observation SOC 2 Type II (minimum 3 mois) et rassurer le prospect Enterprise.",
    action: "Fourniture au prospect d'une lettre d'engagement officielle de l'auditeur CPA attestant du début de la période d'observation continue.",
    finding: "Le client accepte l'avancée documentée et signe le contrat avec une clause de remise du rapport final à date convenue.",
    deliverable: "Contrat commercial débloqué + programme de conformité stabilisé en vitesse de croisière."
  }
];
