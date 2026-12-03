import { jsPDF } from 'jspdf';
import { COURSE_METADATA, MODULES_DATA, HARBOR_SCENARIOS, HARBOR_STEPS } from '../data/videoCourseData';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { BILINGUAL_TERMS } from '../data/bilingualTerminologyData';
import { LEGAL_FRAMEWORKS } from '../data/legalTextsData';

export interface PdfExportOptions {
  includeSummary: boolean;
  includeSlides: boolean;
  includeHarbor: boolean;
  includeLegalTexts: boolean;
  includeGlossary: boolean;
  onProgress?: (percent: number, message: string) => void;
}

export async function generateGrcMasterclassPdf(options: PdfExportOptions): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let currentY = margin;

  options.onProgress?.(10, 'Initialisation du document PDF...');

  // Helper: check page break
  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > pageHeight - 20) {
      doc.addPage();
      currentY = margin;
      drawPageDecorations();
    }
  };

  const drawPageDecorations = () => {
    // Header line
    doc.setDrawColor(220, 225, 235);
    doc.setLineWidth(0.3);
    doc.line(margin, 12, pageWidth - margin, 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(130, 140, 160);
    doc.text('PARCOURS GRC HARBOR ANALYTICS : DE ZÉRO À ANALYSTE GRC', margin, 9);
    doc.text('USAGE : ÉTUDE & RÉFÉRENCE HORS-LIGNE', pageWidth - margin, 9, { align: 'right' });

    // Footer line
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.text('Document de synthèse certifié pour consultation et révision hors-ligne', margin, pageHeight - 8);
  };

  // --- COVER PAGE ---
  // Dark header block
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 85, 'F');

  // Accent bar
  doc.setFillColor(79, 70, 229); // indigo-600
  doc.rect(0, 85, pageWidth, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('DE ZÉRO À ANALYSTE GRC', margin, 32);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(199, 210, 254);
  doc.text("Compte-Rendu Intégral, Lexique Bilingue & Guide Méthodologique", margin, 42);

  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text("11 Modules progressifs · 4 Phases opérationnelles · Cas fil rouge Harbor Analytics", margin, 52);
  doc.text("Conformité UE (RGPD, NIS 2, DORA, AI ACT, EU MDR, CRA) & Standards US (SOC 2, NIST CSF, HIPAA BAA)", margin, 58);

  // Badge
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(margin, 65, 95, 8, 2, 2, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(52, 211, 153);
  doc.text("✓ 100% SANS CODE · VERSION FRANÇAISE INTÉGRALE & VO", margin + 4, 70.5);

  currentY = 102;

  // Metadata summary card on cover
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, currentY, contentWidth, 54, 3, 3, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, contentWidth, 54, 3, 3, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);
  doc.text("Fiche d'Identité du Dossier d'Étude", margin + 6, currentY + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`• Titre : ${COURSE_METADATA.title}`, margin + 6, currentY + 16);
  doc.text(`• Structure : ${COURSE_METADATA.duration}`, margin + 6, currentY + 22);
  doc.text(`• Démarche : ${COURSE_METADATA.instructorStyle}`, margin + 6, currentY + 28);
  doc.text(`• Cas fil rouge : ${COURSE_METADATA.caseStudy.name} (${COURSE_METADATA.caseStudy.type})`, margin + 6, currentY + 34);
  doc.text(`• Infrastructure & Taille : ${COURSE_METADATA.caseStudy.size}, ${COURSE_METADATA.caseStudy.infrastructure}`, margin + 6, currentY + 40);
  doc.text(`• Enjeu commercial majeur : Rapport SOC 2 Type II indispensable pour signer le contrat stratégique`, margin + 6, currentY + 46);

  currentY += 66;

  // Table of contents on cover
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text("Sommaire Exécutif du Dossier", margin, currentY);
  currentY += 8;

  const tocItems = [
    { num: "1", title: "Programme Guidé : Les 11 Modules & Principes GRC (Citations bilingues)" },
    { num: "2", title: "Modèles, Grilles & Schémas Opérationnels GRC (VF & VO)" },
    { num: "3", title: "Cas Pratique Harbor Analytics & Matrice 5x5 des Risques" },
    { num: "4", title: "Textes Juridiques Européens (RGPD, NIS 2, DORA, AI ACT, EU MDR, CRA)" },
    { num: "5", title: "Lexique Bilingue GRC (Anglais ⇄ Français) & Référentiel des Normes" }
  ];

  tocItems.forEach((item) => {
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(margin, currentY, contentWidth, 7.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(79, 70, 229);
    doc.text(item.num, margin + 4, currentY + 5.2);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(item.title, margin + 11, currentY + 5.2);
    currentY += 10;
  });

  // End of cover page
  doc.addPage();
  drawPageDecorations();
  currentY = margin + 5;

  // --- SECTION 1: PROGRAMME GUIDÉ (11 MODULES) ---
  if (options.includeSummary) {
    options.onProgress?.(25, 'Génération du programme guidé et des 11 modules...');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 70, 229);
    doc.text("1. Programme Guidé : Les 11 Modules & Principes GRC", margin, currentY);
    currentY += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Exposé structuré des mécanismes d'audit, arguments clés et application au cas fil rouge Harbor Analytics.", margin, currentY);
    currentY += 8;

    MODULES_DATA.forEach((mod) => {
      checkPageBreak(35);

      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, currentY, contentWidth, 7, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`${mod.titleFr} (${mod.stepCode} · ${mod.harborMissionPhase})`, margin + 3, currentY + 5);
      currentY += 10;

      // Synthèse du module
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(79, 70, 229);
      doc.text("Synthèse & Fil Rouge :", margin, currentY);
      currentY += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const splitPitch = doc.splitTextToSize(mod.pitchSummary, contentWidth);
      doc.text(splitPitch, margin, currentY);
      currentY += splitPitch.length * 3.8 + 4;

      // Arguments clés
      checkPageBreak(25);
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(margin, currentY, contentWidth, 5.5, 1, 1, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      doc.text("Arguments clés développés :", margin + 2.5, currentY + 4);
      currentY += 8;

      mod.keyArguments.forEach((point) => {
        checkPageBreak(10);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(71, 85, 105);
        const splitPoint = doc.splitTextToSize(`• ${point}`, contentWidth - 4);
        doc.text(splitPoint, margin + 3, currentY);
        currentY += splitPoint.length * 3.6 + 1.5;
      });

      // Citations bilingues
      if (mod.keyQuotesBilingual && mod.keyQuotesBilingual.length > 0) {
        checkPageBreak(20);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(180, 83, 9);
        doc.text("Principes & Citations clés (Traduction française & VO) :", margin + 3, currentY + 2);
        currentY += 5;

        mod.keyQuotesBilingual.forEach((bq) => {
          checkPageBreak(12);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.5);
          doc.setTextColor(30, 41, 59);
          const splitFr = doc.splitTextToSize(`« ${bq.quoteFr} »`, contentWidth - 6);
          doc.text(splitFr, margin + 3, currentY);
          currentY += splitFr.length * 3.5 + 1;

          doc.setFont('helvetica', 'italic');
          doc.setFontSize(7);
          doc.setTextColor(100, 116, 139);
          const splitEn = doc.splitTextToSize(`VO : "${bq.quoteEn}"`, contentWidth - 6);
          doc.text(splitEn, margin + 6, currentY);
          currentY += splitEn.length * 3.2 + 2.5;
        });
      }

      currentY += 4;
    });

    doc.addPage();
    drawPageDecorations();
    currentY = margin + 5;
  }

  // --- SECTION 2: MODÈLES & SCHÉMAS OPÉRATIONNELS ---
  if (options.includeSlides) {
    options.onProgress?.(50, 'Mise en page des modèles et schémas GRC...');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 70, 229);
    doc.text("2. Modèles, Grilles & Schémas Opérationnels GRC", margin, currentY);
    currentY += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Grilles de gouvernance, schémas de contrôle et application directe aux défis d'Harbor Analytics.", margin, currentY);
    currentY += 8;

    MODULES_DATA.forEach((mod) => {
      mod.visualHighlights.forEach((hl) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        const splitDesc = doc.splitTextToSize(hl.description, contentWidth - 8);
        const splitPractical = doc.splitTextToSize(hl.practicalTakeaway, contentWidth - 8);
        const cardHeight = 26 + splitDesc.length * 3.3 + splitPractical.length * 3.3;

        checkPageBreak(cardHeight + 6);

        // Schema representation box
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.4);
        doc.roundedRect(margin, currentY, contentWidth, cardHeight, 2, 2, 'D');

        // Header bar
        doc.setFillColor(30, 41, 59);
        doc.rect(margin + 0.2, currentY + 0.2, contentWidth - 0.4, 7, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);
        doc.text(`[Module ${mod.id} · ${hl.categoryLabel}] ${hl.slideTitleFr || hl.slideTitle}`, margin + 3, currentY + 5);

        let elemY = currentY + 11;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(148, 163, 184);
        doc.text(`Référence EN : "${hl.slideTitle}"`, margin + 4, elemY);
        elemY += 4.5;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(79, 70, 229);
        doc.text("Structure du schéma :", margin + 4, elemY);
        elemY += 4;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(51, 65, 85);
        doc.text(splitDesc, margin + 4, elemY);
        elemY += splitDesc.length * 3.3 + 2.5;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(16, 185, 129);
        doc.text("Application chez Harbor :", margin + 4, elemY);
        elemY += 3.8;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(71, 85, 105);
        doc.text(splitPractical, margin + 4, elemY);

        currentY += cardHeight + 4;
      });
    });

    doc.addPage();
    drawPageDecorations();
    currentY = margin + 5;
  }

  // --- SECTION 3: HARBOR ANALYTICS CASE & RISK MATRIX ---
  if (options.includeHarbor) {
    options.onProgress?.(65, 'Compilation du cas pratique Harbor Analytics...');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 70, 229);
    doc.text("3. Cas Pratique d'Application : Harbor Analytics", margin, currentY);
    currentY += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const harborIntro = "Harbor Analytics est un éditeur SaaS d'analytique de données (80 salariés, 12 ingénieurs) hébergé à 100% sur AWS avec 2 clients dans la santé. Bloquée par le gel de son plus gros contrat réclamant un rapport SOC 2 Type II et un BAA HIPAA, l'analyste GRC intervient en 5 étapes pour débloquer le contrat en 90 jours.";
    const splitHarbor = doc.splitTextToSize(harborIntro, contentWidth);
    doc.text(splitHarbor, margin, currentY);
    currentY += splitHarbor.length * 4.2 + 6;

    // The 5 Steps
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("La Résolution en 5 Étapes (Chronologie des 90 Jours)", margin, currentY);
    currentY += 6;

    HARBOR_STEPS.forEach((st) => {
      checkPageBreak(30);

      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, currentY, contentWidth, 23, 2, 2, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, currentY, contentWidth, 23, 2, 2, 'D');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(79, 70, 229);
      doc.text(`[${st.dayRange}] ${st.title}`, margin + 3.5, currentY + 5.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      doc.text("Objectif :", margin + 3.5, currentY + 10.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(st.objective, margin + 20, currentY + 10.5);

      doc.setFont('helvetica', 'bold');
      doc.text("Livrable :", margin + 3.5, currentY + 15.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(16, 185, 129);
      doc.text(st.deliverable, margin + 20, currentY + 15.5);

      currentY += 27;
    });

    // Scenarios de risques Harbor
    checkPageBreak(35);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("Extrait du Registre des Risques Réel d'Harbor Analytics", margin, currentY);
    currentY += 6;

    HARBOR_SCENARIOS.forEach((sc) => {
      checkPageBreak(25);
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, currentY, contentWidth, 20, 1.5, 1.5, 'D');

      doc.setFillColor(30, 41, 59);
      doc.rect(margin + 0.2, currentY + 0.2, 14, 19.6, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(sc.id, margin + 3, currentY + 11);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      doc.text(`Scénario : ${sc.threat} ciblant ${sc.asset}`, margin + 17, currentY + 5.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(71, 85, 105);
      doc.text(`Vulnérabilité : ${sc.vulnerability}`, margin + 17, currentY + 9.5);
      doc.text(`Traitement : ${sc.treatment} (Responsable : ${sc.owner})`, margin + 17, currentY + 13.5);
      doc.text(`Justification : ${sc.rationale}`, margin + 17, currentY + 17.5);

      currentY += 23;
    });

    doc.addPage();
    drawPageDecorations();
    currentY = margin + 5;
  }

  // --- SECTION 4: LEGAL TEXTS ---
  if (options.includeLegalTexts) {
    options.onProgress?.(78, 'Intégration des textes juridiques européens...');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 70, 229);
    doc.text("4. Cadre Juridique Européen & Textes Officiels", margin, currentY);
    currentY += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Extraits officiels et interprétation opérationnelle pour l'analyste GRC.", margin, currentY);
    currentY += 8;

    LEGAL_FRAMEWORKS.forEach((fw) => {
      checkPageBreak(35);
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(margin, currentY, contentWidth, 7, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`${fw.shortName} — ${fw.fullName}`, margin + 3, currentY + 5);
      currentY += 10;

      fw.articles.forEach((art) => {
        checkPageBreak(25);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(79, 70, 229);
        doc.text(`${art.articleNumber} : ${art.articleTitle}`, margin + 3, currentY);
        currentY += 4.5;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(51, 65, 85);
        const splitRole = doc.splitTextToSize(art.grcInterpretation, contentWidth - 6);
        doc.text(splitRole, margin + 3, currentY);
        currentY += splitRole.length * 3.3 + 3.5;
      });

      currentY += 3;
    });

    doc.addPage();
    drawPageDecorations();
    currentY = margin + 5;
  }

  // --- SECTION 5: BILINGUAL LEXICON & GLOSSARY ---
  if (options.includeGlossary) {
    options.onProgress?.(88, 'Compilation du lexique bilingue et glossaire...');

    // SUB-SECTION: BILINGUAL TERMINOLOGY GUIDE
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 70, 229);
    doc.text("5. Lexique Bilingue GRC & Référentiel des Normes", margin, currentY);
    currentY += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("A. Lexique Terminologique Bilingue (Anglais ⇄ Français GRC)", margin, currentY);
    currentY += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text("Dictionnaire de traduction officielle, pièges de traduction (faux-amis) et usage pratique en audit.", margin, currentY);
    currentY += 7;

    BILINGUAL_TERMS.forEach((bt) => {
      checkPageBreak(28);

      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, currentY, contentWidth, 6, 1, 1, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`${bt.termFr} ⇄ ${bt.termEn}`, margin + 3, currentY + 4.2);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`${bt.categoryLabel} · Source : ${bt.officialSource || 'Standard'}`, pageWidth - margin - 3, currentY + 4.2, { align: 'right' });
      currentY += 8;

      // Definition
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(51, 65, 85);
      const splitDef = doc.splitTextToSize(bt.definitionFr, contentWidth - 4);
      doc.text(splitDef, margin + 2, currentY);
      currentY += splitDef.length * 3.2 + 2;

      // Trap
      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(180, 83, 9);
      doc.text("Piège de traduction :", margin + 2, currentY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(146, 64, 14);
      const splitTrap = doc.splitTextToSize(bt.translationTrapFr, contentWidth - 32);
      doc.text(splitTrap, margin + 30, currentY);
      currentY += splitTrap.length * 3.1 + 3.5;
    });

    // SUB-SECTION: MAJOR FRAMEWORKS
    checkPageBreak(35);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("B. Référentiel des 20 Normes et Réglementations Majeures", margin, currentY);
    currentY += 6;

    GLOSSARY_TERMS.forEach((item) => {
      checkPageBreak(30);

      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, currentY, contentWidth, 6, 1, 1, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(`${item.acronym} — ${item.term}`, margin + 3, currentY + 4.2);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`${item.jurisdiction} · ${item.categoryLabel}`, pageWidth - margin - 3, currentY + 4.2, { align: 'right' });
      currentY += 8;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(51, 65, 85);
      const splitDef = doc.splitTextToSize(item.fullDefinition, contentWidth - 4);
      doc.text(splitDef, margin + 2, currentY);
      currentY += splitDef.length * 3.2 + 2;

      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(16, 185, 129);
      doc.text("Rôle GRC :", margin + 2, currentY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const splitRole = doc.splitTextToSize(item.grcAnalystRole, contentWidth - 20);
      doc.text(splitRole, margin + 18, currentY);
      currentY += splitRole.length * 3.1 + 4;
    });
  }

  // --- NUMBER ALL PAGES IN FOOTER ---
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`Page ${i} sur ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  options.onProgress?.(100, 'Téléchargement du fichier PDF...');

  // Save PDF file to client
  doc.save('Parcours-GRC-Harbor-Analytics-Dossier-Complet.pdf');
}
