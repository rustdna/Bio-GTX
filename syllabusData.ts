import { ResourceType, SemesterGroup, SyllabusResource, TopicTodo } from '../types/syllabus';
import {
  buildStudyLinksForText,
  buildSubtopicsForTopic,
  getCourseProfile,
} from '../utils/topicResources';

export const OFFICIAL_SYLLABUS_LINKS: SyllabusResource[] = [
  {
    id: 'official_snu_portal',
    label: 'Sister Nivedita University — Official Biotechnology Portal',
    type: 'Official',
    url: 'https://www.snuniv.ac.in/',
  },
  {
    id: 'official_snu_syllabus_pdf',
    label: 'Official Syllabus PDF: SNU B.Sc. Biotechnology Curriculum Search',
    type: 'PDF',
    url: 'https://www.google.com/search?q=Sister+Nivedita+University+B.Sc.+Biotechnology+Syllabus+filetype%3Apdf',
  },
];

function res(id: string, type: ResourceType, label: string, url: string): SyllabusResource {
  return { id, type, label, url };
}

function topics(unitId: string, items: string[]): TopicTodo[] {
  const profile = getCourseProfile(unitId);
  return items.map((text, index) => {
    const topicId = `${unitId}_t${index + 1}`;
    return {
      id: topicId,
      label: `${index + 1}. ${text}`,
      resources: buildStudyLinksForText(topicId, text, profile, false),
      subtopics: buildSubtopicsForTopic(topicId, text, profile),
    };
  });
}

function yt(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function ignou(query: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(`IGNOU ${query} filetype:pdf`)}`;
}

function libreBio(query: string): string {
  return `https://bio.libretexts.org/Special:Search?query=${encodeURIComponent(query)}`;
}

function libreChem(query: string): string {
  return `https://chem.libretexts.org/Special:Search?query=${encodeURIComponent(query)}`;
}

function libreMed(query: string): string {
  return `https://med.libretexts.org/Special:Search?query=${encodeURIComponent(query)}`;
}

function microbe(query: string): string {
  return `https://microbenotes.com/?s=${encodeURIComponent(query)}`;
}

function nptel(query: string): string {
  return `https://nptel.ac.in/courses?search=${encodeURIComponent(query)}`;
}

export const SYLLABUS_SEMESTERS: SemesterGroup[] = [
  {
    semester: 1,
    label: 'Semester 1',
    focusSummary: 'Biochemistry, Microbiology Foundations & Introductory Virology',
    courses: [
      {
        id: 'mc1',
        code: 'MC-1',
        title: 'Biochemistry',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Nelson & Cox, Lehninger Principles of Biochemistry (7th ed.)',
          'M.D. Rafi, Textbook of Biochemistry',
          'Stryer et al., Biochemistry (9th ed.)',
          "Murray et al., Harper's Illustrated Biochemistry (31st ed.)",
          'Voet & Voet, Biochemistry (4th ed.)',
        ],
        units: [
          {
            id: 'mc1_u1_2',
            title: 'Unit 1 & 2: Organization in Nature & Forces in Biomolecules',
            deepStudyFocus:
              'Origin of life (chemical evolution, RNA world). Water polarity (104.5° bond angle), dielectric constant, and hydrogen bonding network. Acid-base equilibria: Henderson-Hasselbalch equation (pH = pK_a + log([A^−]/[HA])), buffer capacity (±1 pH unit around pK_a), physiological buffers (bicarbonate, phosphate). Non-covalent forces: electrostatic/Coulombic (F ∝ q_1q_2/εr^2), dipole-dipole, London dispersion/van der Waals (0.4–4 kJ/mol), hydrogen bonds (12–30 kJ/mol), and hydrophobic effect (entropy-driven clustering of nonpolar groups).',
            topics: topics('mc1_u1_2', [
              'Origin of life: chemical evolution & Miller-Urey prebiotic synthesis',
              'RNA world hypothesis & catalytic RNA origins',
              'Water structure, dipole polarity (104.5° bond angle) & dielectric constant',
              'Water hydrogen bonding network & solvent properties',
              'Acid-base equilibria & Henderson-Hasselbalch equation (pH = pK_a + log([A^−]/[HA]))',
              'Buffer capacity (±1 pH unit around pK_a) & titration curves',
              'Physiological buffers: bicarbonate & phosphate buffer systems',
              'Electrostatic / Coulombic interactions (F ∝ q_1q_2/εr^2)',
              'Dipole-dipole & London dispersion / van der Waals forces (0.4–4 kJ/mol)',
              'Biomolecular hydrogen bonds (12–30 kJ/mol)',
              'Hydrophobic effect & entropy-driven clustering of nonpolar groups',
            ]),
            resources: [
              res('mc1_r1', 'Lecture', 'IFAS Biochemistry 1', yt('IFAS Biochemistry 1')),
              res('mc1_r2', 'PDF', 'IGNOU Biochemistry Block-1', ignou('Biochemistry Block-1')),
              res('mc1_r3', 'Article', 'Biological Molecules (LibreTexts)', libreBio('Biological Molecules')),
            ],
          },
          {
            id: 'mc1_u3',
            title: 'Unit 3: Carbohydrates',
            deepStudyFocus:
              "Aldoses vs. ketoses, D/L stereochemistry (glyceraldehyde reference), epimers (glucose/galactose at C4; glucose/mannose at C2), anomers (α/β at C1 hemiacetal/hemiketal), mutarotation, and the anomeric effect. Amino sugars (D-glucosamine, N-acetylmuramic acid in peptidoglycan). Reducing vs. non-reducing sugars (Benedict's/Fehling's, Molisch test). Polysaccharides: starch (α-1,4 amylose + α-1,6 branched amylopectin), glycogen (highly branched every 8–12 residues), cellulose (β-1,4 linear microfibrils).",
            topics: topics('mc1_u3', [
              'Monosaccharide classification: aldoses vs. ketoses',
              'D/L stereochemistry using glyceraldehyde reference',
              'Epimers: glucose/galactose (C4) & glucose/mannose (C2)',
              'Anomers (α/β at C1 hemiacetal/hemiketal), mutarotation & the anomeric effect',
              'Amino sugars: D-glucosamine & N-acetylmuramic acid (NAM) in peptidoglycan',
              "Reducing vs. non-reducing sugars (Benedict's, Fehling's & Molisch tests)",
              'Starch structure: α-1,4 amylose & α-1,6 branched amylopectin',
              'Glycogen structure: high branching every 8–12 residues',
              'Cellulose structure: β-1,4 linear chains & microfibril H-bonding',
            ]),
            resources: [
              res('mc1_r4', 'Lecture', 'NPTEL Carbohydrates I', yt('NPTEL Carbohydrates I biochemistry')),
              res('mc1_r5', 'Course', 'NPTEL Biochemistry', nptel('Biochemistry')),
              res('mc1_r6', 'Article', 'Macromolecules (LibreTexts)', libreBio('Macromolecules Carbohydrates')),
            ],
          },
          {
            id: 'mc1_u4_5',
            title: 'Unit 4 & 5: Amino Acids & Proteins',
            deepStudyFocus:
              "20 standard L-α-amino acids classified by R-group (nonpolar, polar uncharged, acidic, basic, aromatic). Zwitterionic form, titration curves, pK_1/pK_2/pK_R, and isoelectric point calculation: pI = (pK_1 + pK_2)/2 for neutral amino acids. Biuret reaction, peptide bond (partial double-bond character, trans-planar). Biologically active peptides: glutathione (γ-Glu-Cys-Gly, redox buffer) and oxytocin (9-aa cyclic peptide). Protein hierarchy: primary sequence, secondary (α-helix: 3.6 residues/turn, i to i+4 H-bonds; β-sheets: parallel/antiparallel), Ramachandran plot (φ/ψ dihedral angles), tertiary (hydrophobic core, disulfide bonds), quaternary, Anfinsen's denaturation/renaturation experiment.",
            topics: topics('mc1_u4_5', [
              '20 standard L-α-amino acids classified by R-group (nonpolar, polar, acidic, basic, aromatic)',
              'Zwitterionic form, amino acid titration curves & pK_1/pK_2/pK_R',
              'Isoelectric point (pI) calculation: pI = (pK_1 + pK_2)/2 & charged side chains',
              'Biuret reaction & peptide bond properties (partial double-bond, trans-planar)',
              'Biologically active peptides: glutathione (γ-Glu-Cys-Gly) & oxytocin (9-aa cyclic)',
              'Protein primary structure & Sanger/Edman sequencing concepts',
              'Secondary structure: α-helix (3.6 residues/turn, i to i+4 H-bonds)',
              'Secondary structure: parallel vs. antiparallel β-pleated sheets & β-turns',
              'Ramachandran plot & allowed φ/ψ dihedral angles',
              'Tertiary & quaternary structures (hydrophobic core, disulfide bridges, subunits)',
              "Anfinsen's RNase A denaturation & renaturation experiment",
            ]),
            resources: [
              res('mc1_r7', 'Lecture', 'Pathfinder Amino Acids & pI', yt('Pathfinder Amino Acids and pI')),
              res('mc1_r8', 'Lecture', "N'JOY Amino Acids", yt("N'JOY Biochemistry Amino Acids")),
              res('mc1_r9', 'Article', 'Proteins & Biomolecules (LibreTexts)', libreBio('Proteins Biomolecules')),
            ],
          },
          {
            id: 'mc1_u6_7',
            title: 'Unit 6 & 7: Lipids & Nucleic Acids',
            deepStudyFocus:
              "Simple, complex (phospholipids, glycolipids), and derived lipids. Saturated vs. unsaturated fatty acids, cis-trans isomerism, soaps/micelles. Lipid characterization indices: Saponification number (mg KOH to saponify 1 g fat; inversely proportional to MW), Iodine number (g I_2 absorbed per 100 g fat; measures unsaturation), Acetyl number, Reichert-Meissl (volatile fatty acid) number. Nucleic acids: purines (A, G) vs. pyrimidines (C, T, U), nucleosides vs. nucleotides, Watson-Crick B-DNA (10.5 bp/turn, 3.4 nm pitch, antiparallel 3'–5' phosphodiester bonds), A/B/Z-DNA, hyperchromic shift on thermal denaturation (T_m), and mRNA, tRNA (cloverleaf), rRNA structures.",
            topics: topics('mc1_u6_7', [
              'Lipid classification: simple, complex (phospholipids, glycolipids) & derived lipids',
              'Saturated vs. unsaturated fatty acids, cis-trans isomerism, soaps & micelles',
              'Saponification number (mg KOH/g fat; inversely proportional to MW)',
              'Iodine number (g I_2/100 g fat), Acetyl number & Reichert-Meissl number',
              'Nitrogenous bases: purines (A, G) vs. pyrimidines (C, T, U)',
              'Nucleosides vs. nucleotides & 3′–5′ phosphodiester bonds',
              'Watson-Crick B-DNA double helix (10.5 bp/turn, 3.4 nm pitch, antiparallel strands)',
              'DNA structural polymorphs: A-DNA, B-DNA & Z-DNA comparison',
              'Thermal denaturation (T_m) & hyperchromic shift at 260 nm',
              'RNA classes: mRNA, tRNA (cloverleaf secondary structure) & rRNA',
            ]),
            resources: [
              res('mc1_r10', 'Lecture', "N'JOY Lipids", yt("N'JOY Biochemistry Lipids")),
              res('mc1_r11', 'Lecture', '4 Biomolecules Summary', yt('4 Biomolecules Summary biochemistry')),
              res('mc1_r12', 'Article', 'Nucleic Acids (Microbe Notes)', microbe('Nucleic Acids')),
            ],
          },
        ],
        practicalsTitle: 'MC-1 Practicals Checklist',
        practicals: [
          { id: 'mc1_p1', label: '1. Maintenance and calibration/use of micropipette and analytical balance' },
          { id: 'mc1_p2', label: '2. Preparation of phosphate/acetate buffers' },
          { id: 'mc1_p3', label: '3. pH meter measurements' },
          { id: 'mc1_p4', label: '4. Qualitative identification of amino acids (Ninhydrin, Xanthoproteic, Biuret)' },
          { id: 'mc1_p5', label: "5. Reducing vs. non-reducing sugar tests (Benedict's/Fehling's)" },
          { id: 'mc1_p6', label: '6. Molisch test' },
          { id: 'mc1_p7', label: '7. Lipid solubility test' },
        ],
      },
      {
        id: 'mc2',
        code: 'MC-2',
        title: 'Basics of Microbiology',
        credits: 5,
        category: 'Core',
        textbooks: [
          "Willey et al., Prescott's Microbiology (11th ed.)",
          'Pelczar et al., Microbiology (5th ed.)',
          'Tortora et al., Microbiology: An Introduction (12th ed.)',
          'Madigan et al., Brock Biology of Microorganisms (15th ed.)',
        ],
        units: [
          {
            id: 'mc2_u1_2',
            title: 'Unit 1 & 2: History & Microbial Cell Structure',
            deepStudyFocus:
              "Spontaneous generation debate (Redi, Spallanzani, Pasteur's swan-neck flask), Koch's postulates and exceptions. Prokaryotic ultrastructure: peptidoglycan (NAG-NAM β-1,4 backbone cross-linked by tetrapeptide/pentaglycine bridges), Gram-positive (thick peptidoglycan + teichoic acids) vs. Gram-negative (thin peptidoglycan + outer membrane LPS/porins). Cytoplasmic inclusions (PHB, volutin, magnetosomes). Bacterial reproduction: binary fission, conjugation (F^+/F^−), endospore formation (dipicolinic acid + Ca^2+ heat resistance). Eukaryotic microbes: algae, fungi (chitin wall), and protozoa.",
            topics: topics('mc2_u1_2', [
              "Spontaneous generation debate: Redi, Spallanzani & Pasteur's swan-neck flask",
              "Koch's postulates & clinical/microbiological exceptions",
              'Peptidoglycan architecture (NAG-NAM β-1,4 backbone & tetrapeptide/pentaglycine bridges)',
              'Gram-positive cell wall (thick peptidoglycan & teichoic/lipoteichoic acids)',
              'Gram-negative cell wall (thin peptidoglycan, periplasm, outer membrane LPS & porins)',
              'Cytoplasmic inclusions: PHB granules, volutin (metachromatic) & magnetosomes',
              'Bacterial reproduction: binary fission & F^+/F^− plasmid conjugation',
              'Endospore sporulation & heat resistance (Ca^2+-dipicolinate complex)',
              'Eukaryotic microbes: algae, fungi (chitin cell wall) & protozoa',
            ]),
            resources: [
              res('mc2_r1', 'Lecture', 'Ninja Nerd Bacteria Structure', yt('Ninja Nerd Bacteria Structure')),
              res('mc2_r2', 'Lecture', 'PW IIT JAM Microbiology One Shot', yt('PW IIT JAM Microbiology One Shot')),
              res('mc2_r3', 'Book', 'OpenStax Microbiology', 'https://openstax.org/books/microbiology/pages/1-introduction'),
            ],
          },
          {
            id: 'mc2_u3',
            title: 'Unit 3: Microscopy and Staining',
            deepStudyFocus:
              "Numerical aperture (NA = n sinθ), resolving power (d = 0.61λ/NA). Bright-field, dark-field, phase-contrast, fluorescence, TEM, and SEM. Dye chemistry: chromophore + auxochrome, basic (cationic) vs. acidic (anionic) dyes, mordants (Gram's iodine), fixatives. Gram stain mechanism (CV-I complex trapped by alcohol-dehydrated thick peptidoglycan in Gram+; acetone/alcohol dissolves outer lipid membrane in Gram−, counterstained pink by safranin). Acid-fast (Ziehl-Neelsen) staining for mycolic acid in Mycobacterium.",
            topics: topics('mc2_u3', [
              'Optical principles: numerical aperture (NA = n sinθ) & resolving power (d = 0.61λ/NA)',
              'Light microscopy modes: bright-field, dark-field, phase-contrast & fluorescence',
              'Electron microscopy: TEM (internal ultrastructure) vs. SEM (3D surface)',
              'Dye chemistry: chromophore, auxochrome, basic vs. acidic dyes, mordants & fixatives',
              'Gram staining mechanism (CV-I complex, alcohol decolorization, safranin counterstain)',
              'Acid-fast (Ziehl-Neelsen) staining for mycolic acid in Mycobacterium',
            ]),
            resources: [
              res('mc2_r4', 'Lecture', 'Staining Simplified', yt('Staining Simplified microbiology')),
              res('mc2_r5', 'Lecture', "Shomu's Gram Staining", yt("Shomu's Biology Gram Staining")),
              res('mc2_r6', 'Article', 'Gram Staining (Microbe Notes)', microbe('Gram Staining')),
              res('mc2_r7', 'Book', 'OpenStax Staining', 'https://openstax.org/books/microbiology/pages/2-4-staining-microscopic-specimens'),
            ],
          },
          {
            id: 'mc2_u4_5',
            title: 'Unit 4 & 5: Cultivation, Enumeration & Sterilization',
            deepStudyFocus:
              'Nutritional types (photolithoautotroph, chemoorganoheterotroph). Media types: simple, defined, complex, selective (MacConkey), differential (Blood agar), enriched. Pure culture (streak, pour, spread plate). Batch growth curve (lag, log/exponential, stationary, death), generation time g = t/n, specific growth rate μ = ln(2)/g. Continuous culture (chemostat & turbidostat). Direct (Petroffs-Hausser, Coulter counter) vs. indirect (CFU plate count, turbidity OD_600) enumeration. Sterilization: dry heat (hot air oven 160°C/2h), moist heat (autoclave 121°C, 15 psi, 15 min), filtration (0.22 μm HEPA/membrane), UV/gamma radiation, chemical disinfectants (phenol coefficient, aldehydes, halogens, QACs).',
            topics: topics('mc2_u4_5', [
              'Microbial nutritional types (photolithoautotroph, chemoorganoheterotroph, etc.)',
              'Culture media: simple, defined, complex, selective (MacConkey), differential (Blood agar) & enriched',
              'Pure culture isolation: streak plate, pour plate & spread plate methods',
              'Batch growth curve phases: lag, log/exponential, stationary & death',
              'Growth math: generation time (g = t/n) & specific growth rate (μ = ln(2)/g)',
              'Continuous culture systems: chemostat vs. turbidostat',
              'Direct enumeration (Petroffs-Hausser counting chamber, Coulter counter)',
              'Indirect enumeration (viable CFU plate count & OD_600 turbidometry)',
              'Physical sterilization: dry heat (160°C/2h), moist heat (autoclave 121°C/15 psi/15 min), 0.22 μm filtration & UV/gamma',
              'Chemical disinfectants: phenol coefficient, aldehydes, halogens & quaternary ammonium compounds (QACs)',
            ]),
            resources: [
              res('mc2_r8', 'Lecture', "Shomu's Bacterial ID", yt("Shomu's Biology Bacterial Identification")),
              res('mc2_r9', 'Lecture', 'Sterilization & Disinfection', yt('Sterilization and Disinfection microbiology')),
              res('mc2_r10', 'Article', 'Fields of Microbiology', microbe('Fields of Microbiology')),
            ],
          },
        ],
        practicalsTitle: 'MC-2 Practicals Checklist',
        practicals: [
          { id: 'mc2_p1', label: '1. Autoclave, hot air oven & laminar flow sterilization' },
          { id: 'mc2_p2', label: '2. Streak, pour, stab & slant cultures' },
          { id: 'mc2_p3', label: '3. Isolation of bacteria from soil/water' },
          { id: 'mc2_p4', label: '4. Gram, endospore, simple & negative staining' },
          { id: 'mc2_p5', label: '5. IMViC/biochemical tests' },
        ],
      },
      {
        id: 'nm1',
        code: 'NM-1',
        title: 'Introductory Virology and Biotechnology',
        credits: 2,
        category: 'Non-Major',
        textbooks: [
          'Flint et al., Principles of Virology (5th ed.)',
          'Dimmock et al., Introduction to Modern Virology (8th ed.)',
          'T.A. Brown, Gene Cloning and DNA Analysis (8th ed.)',
          'R.C. Dubey, A Textbook of Biotechnology',
        ],
        units: [
          {
            id: 'nm1_u1_2',
            title: 'Unit 1 & 2: Nature, Properties & Transmission of Viruses',
            deepStudyFocus:
              'Discovery (Ivanovsky, Beijerinck), acellular nature, viroids (naked circular ssRNA), prions (infectious misfolded PrP^Sc), satellite viruses. Capsid symmetry (helical, icosahedral, complex), enveloped vs. naked viruses, Baltimore classification (Classes I–VII). Bacteriophages: lytic (T4) vs. lysogenic (λ-phage cI/Cro genetic switch). Cultivation in embryonated eggs, animal inoculation, and cell culture (CPE, plaque assay PFU/mL, hemagglutination).',
            topics: topics('nm1_u1_2', [
              'History & discovery of viruses (Ivanovsky, Beijerinck) & acellular nature',
              'Subviral agents: viroids (naked circular ssRNA), prions (misfolded PrP^Sc) & satellite viruses',
              'Virion architecture: helical, icosahedral & complex capsid symmetry; enveloped vs. naked',
              'Baltimore viral classification system (Classes I–VII)',
              'Bacteriophage cycles: T4 lytic vs. λ-phage lysogenic (cI/Cro genetic switch)',
              'Virus cultivation: embryonated eggs, animal inoculation & tissue cell culture',
              'Viral assays: cytopathic effect (CPE), plaque assay (PFU/mL) & hemagglutination',
            ]),
            resources: [
              res('nm1_r1', 'Lecture', "Shomu's Virology 1", yt("Shomu's Biology Virology 1")),
              res('nm1_r2', 'Lecture', 'Khan Academy Lytic vs Lysogenic', yt('Khan Academy Lytic vs Lysogenic cycle')),
              res('nm1_r3', 'Lecture', 'Viral Replication Cycles', yt('Viral Replication Cycles Baltimore classification')),
              res('nm1_r4', 'Book', 'OpenStax Biology 2e (Ch. 21 Viruses)', 'https://openstax.org/books/biology-2e/pages/21-1-viral-evolution-morphology-and-classification'),
            ],
          },
          {
            id: 'nm1_u3_4_5',
            title: 'Unit 3, 4 & 5: Biotechnology Fundamentals, Tools & Bioethics',
            deepStudyFocus:
              'Vaccine types (live-attenuated, inactivated, subunit, mRNA), chimeric monoclonal antibodies, recombinant insulin/therapeutic proteins. rDNA basics: restriction endonucleases, plasmids/phage vectors, host systems (E. coli, yeast). Transgenic plants (Bt, Golden Rice) and animals. Bioethics, IPR (patents, TRIPS), biosafety levels (BSL-1 to BSL-4), and GMO risk assessment.',
            topics: topics('nm1_u3_4_5', [
              'Vaccine platforms: live-attenuated, inactivated, subunit & mRNA vaccines',
              'Therapeutics: chimeric monoclonal antibodies & recombinant insulin',
              'rDNA fundamentals: restriction endonucleases, plasmid/phage vectors & E. coli/yeast hosts',
              'Transgenic crops (Bt cotton, Golden Rice) & transgenic animals',
              'Bioethics, Intellectual Property Rights (patents, TRIPS agreement)',
              'Biosafety containment levels (BSL-1 to BSL-4) & GMO risk assessment',
            ]),
            resources: [
              res('nm1_r5', 'Lecture', 'Intro to Biotechnology', yt('Introduction to Biotechnology recombinant DNA')),
              res('nm1_r6', 'PDF', 'IGNOU Unit-15 Biotechnology', ignou('Unit-15 Biotechnology')),
            ],
          },
        ],
        practicals: [],
      },
    ],
  },
  {
    semester: 2,
    label: 'Semester 2',
    focusSummary: 'Bioenergetics, Metabolic Pathways & Cell Signalling',
    courses: [
      {
        id: 'mc3',
        code: 'MC-3',
        title: 'Bioenergetics and Metabolism',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Lehninger, Principles of Biochemistry',
          'Stryer, Biochemistry',
          'Voet & Voet, Biochemistry',
          'M.D. Rafi, Textbook of Biochemistry',
        ],
        units: [
          {
            id: 'mc3_m1',
            title: 'Module 1 (Unit 1 & 2): Thermodynamics & Enzymes',
            deepStudyFocus:
              "Zeroth, 1st, and 2nd laws of thermodynamics in open living systems. Gibbs free energy (ΔG = ΔH − TΔS; ΔG°' = −RT ln K_eq'), coupled exergonic/endergonic reactions, ATP hydrolysis (ΔG°' = −30.5 kJ/mol). Enzyme cofactors: NAD^+/NADP^+, FAD, CoA, TPP, PLP, and metal ions (Zn^2+, Mg^2+, Fe^2+/3+). Michaelis-Menten kinetics: v_0 = (V_max[S])/(K_m + [S]) and Lineweaver-Burk double-reciprocal plot. Inhibition: competitive (K_m increases, V_max unchanged), noncompetitive (V_max decreases), suicide inactivation (penicillin on transpeptidase), allosteric regulation (ATCase), feedback inhibition, ribozymes, and abzymes.",
            topics: topics('mc3_m1', [
              'Thermodynamic laws (Zeroth, 1st, 2nd) in open living systems',
              "Gibbs free energy (ΔG = ΔH − TΔS; ΔG°' = −RT ln K_eq') & reaction coupling",
              "High-energy phosphates & ATP hydrolysis energetics (ΔG°' = −30.5 kJ/mol)",
              'Coenzymes & cofactors: NAD^+/NADP^+, FAD, CoA, TPP, PLP & metal ions (Zn^2+, Mg^2+, Fe)',
              'Michaelis-Menten kinetics (v_0 = V_max[S]/(K_m + [S])) & Lineweaver-Burk plot',
              'Reversible enzyme inhibition: competitive vs. noncompetitive vs. uncompetitive',
              'Irreversible suicide inactivation (penicillin on bacterial transpeptidase)',
              'Allosteric enzymes (ATCase), feedback inhibition, ribozymes & abzymes',
            ]),
            resources: [
              res('mc3_r1', 'Course', 'NPTEL Biochemistry (Bioenergetics)', nptel('Biochemistry Bioenergetics')),
              res('mc3_r2', 'Article', 'Enzyme Kinetics & TCA (LibreTexts)', libreBio('Enzyme Kinetics TCA')),
            ],
          },
          {
            id: 'mc3_m2_u1',
            title: 'Module 2 (Unit 1): Carbohydrate Metabolism & Bioenergetics',
            deepStudyFocus:
              "Glycolysis (EMP pathway: 10 steps, net 2 ATP + 2 NADH; committed step PFK-1), entry of galactose/fructose. Pyruvate dehydrogenase complex & TCA cycle (8 steps, 3 NADH + 1 FADH_2 + 1 GTP per acetyl-CoA). Pentose phosphate pathway (NADPH + ribose-5-P). Electron transport chain (Complexes I–IV) & Mitchell's chemiosmotic hypothesis (proton-motive force driving F_0F_1-ATP synthase). Anaerobic respiration (nitrate, sulfate, CO_2 acceptors), Stickland reaction, Entner-Doudoroff pathway (1 ATP, 1 NADH, 1 NADPH), fermentation, and bacterial anoxygenic vs. oxygenic photosynthesis.",
            topics: topics('mc3_m2_u1', [
              'Glycolysis (EMP pathway: 10 steps, net 2 ATP + 2 NADH, PFK-1 regulation)',
              'Feeder pathways: entry of galactose & fructose into glycolysis',
              'Pyruvate dehydrogenase (PDH) complex & cofactor requirements',
              'TCA / Krebs cycle (8 steps: 3 NADH + 1 FADH_2 + 1 GTP per acetyl-CoA)',
              'Pentose phosphate pathway (oxidative NADPH & non-oxidative ribose-5-P)',
              'Mitochondrial Electron Transport Chain (Complexes I–IV & Q/Cyt c shuttles)',
              "Mitchell's chemiosmotic hypothesis & F_0F_1-ATP synthase rotational catalysis",
              'Anaerobic respiration (nitrate, sulfate, CO_2 terminal acceptors) & Stickland reaction',
              'Entner-Doudoroff pathway (1 ATP, 1 NADH, 1 NADPH) & fermentation pathways',
              'Bacterial anoxygenic vs. oxygenic photosynthesis',
            ]),
            resources: [
              res('mc3_r3', 'Lecture', 'HHMI ATP Synthesis & ETC', yt('HHMI BioInteractive ATP Synthase ETC')),
              res('mc3_r4', 'Article', 'Glycolysis Regulation (LibreTexts)', libreBio('Glycolysis Regulation')),
              res('mc3_r5', 'Article', 'Fermentation (OpenStax)', 'https://openstax.org/books/microbiology/pages/8-4-fermentation'),
            ],
          },
          {
            id: 'mc3_m2_u2_3_4',
            title: 'Module 2 (Unit 2, 3 & 4): Amino Acid, Nucleotide & Lipid Metabolism',
            deepStudyFocus:
              'Transamination (PLP-dependent aminotransferases), oxidative deamination (glutamate dehydrogenase), decarboxylation, glucogenic vs. ketogenic amino acids. Urea cycle (mitochondria + cytosol: carbamoyl phosphate synthetase I to arginase). Purine de novo synthesis (IMP on PRPP scaffold, AMP/GMP branching, folate/sulfonamide inhibition, thioredoxin ribonucleotide reductase) and pyrimidine synthesis (ATCase, thymidylate synthase), uric acid degradation. Lipid metabolism: fatty acid activation (acyl-CoA), carnitine shuttle, β-oxidation of even/odd/unsaturated chains (propionyl-CoA pathway), fatty acid synthase complex, triglyceride and phospholipid metabolism.',
            topics: topics('mc3_m2_u2_3_4', [
              'Amino acid catabolism: PLP-dependent transamination & oxidative deamination (GDH)',
              'Decarboxylation & glucogenic vs. ketogenic amino acid classification',
              'Urea cycle (mitochondria + cytosol: CPS-I through arginase)',
              'Purine de novo synthesis (IMP on PRPP scaffold, AMP/GMP branching, folate antagonists)',
              'Ribonucleotide reductase (thioredoxin) & pyrimidine de novo synthesis (ATCase, thymidylate synthase)',
              'Purine degradation to uric acid & salvage pathways',
              'Fatty acid activation (acyl-CoA synthetase) & mitochondrial carnitine shuttle',
              'β-Oxidation of even, odd (propionyl-CoA) & unsaturated fatty acids',
              'Fatty acid synthase (FAS) multi-enzyme complex & malonyl-CoA elongation',
              'Triglyceride & phospholipid biosynthesis/turnover',
            ]),
            resources: [
              res(
                'mc3_r6',
                'Book',
                'Fundamentals of Biochemistry Unit II (LibreTexts)',
                libreBio('Fundamentals of Biochemistry Vol II Bioenergetics and Metabolism')
              ),
            ],
          },
        ],
        practicalsTitle: 'MC-3 Practicals Checklist',
        practicals: [
          { id: 'mc3_p1', label: '1. Plot growth curve of E. coli (turbidometry OD_600)' },
          { id: 'mc3_p2', label: '2. Calculate generation time & specific growth rate' },
          { id: 'mc3_p3_6', label: '3–6. Effect of temperature, pH, salt concentration & aeration on E. coli growth' },
          { id: 'mc3_p7', label: '7. Saponification number of oil' },
        ],
      },
      {
        id: 'mc4',
        code: 'MC-4',
        title: 'Cell Biology and Cell Signalling',
        credits: 5,
        category: 'Core',
        textbooks: [
          'B. Alberts et al., Molecular Biology of the Cell',
          'G. Cooper, The Cell: A Molecular Approach',
          'Lewin, Cells',
        ],
        units: [
          {
            id: 'mc4_m1',
            title: 'Module 1 (Unit 1–6): Membranes, Organelles, Chromatin & Cell Cycle',
            deepStudyFocus:
              'Fluid mosaic model, lipid rafts, membrane asymmetry, simple/facilitated diffusion, Na^+/K^+-ATPase pump, membrane potential. Endomembrane system: ER (signal peptide, SRP), Golgi (cis/medial/trans, N-/O-glycosylation), COP-I/II & clathrin-coated vesicles, receptor-mediated endocytosis, lysosomes. Mitochondria/chloroplast endosymbiosis, cytoskeleton (actin, microtubules, intermediate filaments, motor proteins). Chromatin organization (147 bp around histone octamer, 30 nm fiber, euchromatin vs. heterochromatin, transposons). Cell cycle (G1, S, G2, M), Cyclin-CDK complexes, G1/S, G2/M & spindle checkpoints, Rb/p53, and apoptosis (intrinsic/extrinsic caspases).',
            topics: topics('mc4_m1', [
              'Plasma membrane: fluid mosaic model, lipid rafts & phospholipid asymmetry',
              'Membrane transport: simple/facilitated diffusion, Na^+/K^+-ATPase & membrane potential',
              'ER translocation (signal peptide, SRP) & protein folding',
              'Golgi apparatus (cis/medial/trans) & N-/O-linked glycosylation',
              'Vesicular trafficking: COP-I, COP-II, clathrin-coated vesicles & lysosomes',
              'Receptor-mediated endocytosis & sorting',
              'Endosymbiotic origin of mitochondria & chloroplasts',
              'Cytoskeleton: actin filaments, microtubules, intermediate filaments & motor proteins',
              'Chromatin organization: 147 bp nucleosome core, 30 nm fiber, euchromatin vs. heterochromatin & transposons',
              'Cell cycle (G1, S, G2, M) & Cyclin-CDK regulatory complexes',
              'Cell cycle checkpoints (G1/S, G2/M, spindle assembly) & Rb/p53 tumor suppressors',
              'Apoptosis: intrinsic mitochondrial vs. extrinsic death-receptor caspase cascades',
            ]),
            resources: [
              res('mc4_r1', 'Lecture', "Shomu's Plasma Membrane", yt("Shomu's Biology Plasma Membrane")),
              res('mc4_r2', 'Lecture', 'Bansal Histone Modification', yt('Bansal Biology Histone Modification')),
              res('mc4_r3', 'Article', 'Membrane Transport (LibreTexts)', libreBio('Membrane Transport')),
            ],
          },
          {
            id: 'mc4_m2',
            title: 'Module 2 (Unit 1–3): Host-Parasite Interaction, Signaling & Communication',
            deepStudyFocus:
              'Pathogen recognition/entry (PAMP/PRR, viral receptor binding, oncogenic transformation). Cell signaling: GPCRs (G_αs/cAMP/PKA and G_αq/PLC/IP_3-DAG/Ca^2+), Receptor Tyrosine Kinases (Ras-Raf-MEK-ERK MAPK cascade), PI3K-Akt-mTOR, and JAK-STAT cytokine signaling. Bacterial two-component systems (His-Asp phosphorelay), chemotaxis (CheA/CheY), quorum sensing (AHL/autoinducers), plant phytochrome light signaling. Cellular communication: hematopoiesis, cadherins, selectins, integrins, ECM, gap junctions (connexins), and synaptic neurotransmission.',
            topics: topics('mc4_m2', [
              'Host-parasite interaction: PAMP/PRR recognition, viral entry & oncogenic transformation',
              'GPCR signaling: G_αs / adenylyl cyclase / cAMP / PKA pathway',
              'GPCR signaling: G_αq / PLCβ / IP_3-DAG / Ca^2+ mobilization',
              'Receptor Tyrosine Kinases (RTKs) & Ras-Raf-MEK-ERK MAPK cascade',
              'PI3K-Akt-mTOR survival pathway & JAK-STAT cytokine signaling',
              'Bacterial two-component His-Asp phosphorelay & chemotaxis (CheA/CheY)',
              'Bacterial quorum sensing (AHL/autoinducers) & plant phytochrome signaling',
              'Hematopoiesis & cell adhesion molecules (cadherins, selectins, integrins, ECM)',
              'Gap junctions (connexins) & chemical synaptic neurotransmission',
            ]),
            resources: [
              res('mc4_r4', 'Lecture', 'Bansal GPCR & RTK Complete', yt('Bansal Biology GPCR RTK Cell Signaling')),
              res('mc4_r5', 'Lecture', "Shomu's MAPK Pathway", yt("Shomu's Biology MAPK Pathway")),
              res('mc4_r6', 'Lecture', 'Second Messengers', yt('Second Messengers cAMP IP3 DAG signaling')),
              res('mc4_r7', 'Lecture', 'Osmosis Cell Signaling', yt('Osmosis Cell Signaling')),
            ],
          },
        ],
        practicalsTitle: 'MC-4 Practicals Checklist',
        practicals: [
          { id: 'mc4_p1', label: '1. Epithelial cell staining & Barr body ID' },
          { id: 'mc4_p2_3', label: '2–3. Hypotonic & hypertonic effects on RBCs' },
          { id: 'mc4_p4', label: '4. Bacterial staining' },
          { id: 'mc4_p5', label: '5. Blood smear & WBC differential ID' },
          { id: 'mc4_p6', label: '6. Cell cycle stages' },
          { id: 'mc4_p7_8', label: '7–8. Mammalian & plant tissue slide ID' },
        ],
      },
    ],
  },
  {
    semester: 3,
    label: 'Semester 3',
    focusSummary: 'Molecular Biology, DNA/RNA Mechanics & Systems Physiology',
    courses: [
      {
        id: 'mc5',
        code: 'MC-5',
        title: 'Fundamentals of Molecular Biology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Watson et al., Molecular Biology of the Gene (7th ed.)',
          'Lodish et al., Molecular Cell Biology (9th ed.)',
          "Krebs et al., Lewin's Genes XII",
          'Weaver, Molecular Biology (5th ed.)',
        ],
        units: [
          {
            id: 'mc5_u1_2',
            title: 'Unit 1 & 2: DNA/RNA Topology & DNA Replication',
            deepStudyFocus:
              "Cot curves (C_0t_1/2 & genome complexity), DNA topology (Lk = Tw + Wr), Type I & II topoisomerases (DNA gyrase), prokaryotic nucleoid vs. eukaryotic chromatin, mtDNA, cpDNA, miRNA/siRNA. Meselson-Stahl semi-conservative replication, semi-discontinuous Okazaki fragments. Prokaryotic replication at oriC (DnaA, DnaB helicase, DnaC loader, SSB, DnaG primase, DNA Pol III holoenzyme, Pol I 5'→3' exonuclease, DNA ligase, Tus-Ter termination). Eukaryotic replication (ORC, MCM2-7, Pol α/δ/ε, PCNA clamp, telomerase ribonucleoprotein).",
            topics: topics('mc5_u1_2', [
              'Renaturation kinetics: Cot curves (C_0t_1/2) & genome complexity',
              'DNA supercoiling & topology (Lk = Tw + Wr); Type I & II topoisomerases / DNA gyrase',
              'Prokaryotic nucleoid vs. eukaryotic chromatin, mtDNA, cpDNA & regulatory miRNA/siRNA',
              'Meselson-Stahl semi-conservative experiment & semi-discontinuous Okazaki fragments',
              'Prokaryotic initiation at oriC (DnaA, DnaB helicase, DnaC loader, SSB, DnaG primase)',
              "Prokaryotic elongation & termination (Pol III holoenzyme, Pol I 5'→3' exonuclease, DNA ligase, Tus-Ter)",
              'Eukaryotic replication licensing (ORC, MCM2-7 helicase, Pol α/δ/ε, PCNA sliding clamp)',
              'End-replication problem & telomerase ribonucleoprotein mechanism',
            ]),
            resources: [
              res('mc5_r1', 'Lecture', 'PW Prokaryotic Replication', yt('PW Prokaryotic DNA Replication')),
              res('mc5_r2', 'Lecture', 'PW Eukaryotic Replication', yt('PW Eukaryotic DNA Replication')),
              res('mc5_r3', 'Lecture', 'PW Genome Organisation', yt('PW Genome Organisation')),
              res('mc5_r4', 'Article', 'DNA Replication (Microbe Notes)', microbe('DNA Replication')),
            ],
          },
          {
            id: 'mc5_u3_4_5',
            title: 'Unit 3, 4 & 5: DNA Repair, Transcription & RNA Processing',
            deepStudyFocus:
              "Spontaneous & induced mutations (deamination, depurination, thymine dimers, alkylation), Ames test (Salmonella His^− reversion). Base excision repair (DNA glycosylase, AP endonuclease) vs. nucleotide excision repair (UvrABC / XP proteins). Prokaryotic transcription: α_2ββ'ω core + σ-factor, −35/−10 Pribnow box, Rho-dependent vs. Rho-independent (hairpin + poly-U) termination. Eukaryotic RNA Pol I (rRNA), II (mRNA, TATA box + TFIID/TFIIH), III (tRNA/5S). Post-transcriptional: 5' 7-mG cap, 3' poly-A tail, spliceosome (U1/U2/U4/U5/U6 snRNPs, GU-AG rule, lariat), alternative splicing, siRNA/miRNA RISC silencing.",
            topics: topics('mc5_u3_4_5', [
              'DNA damage & mutations: deamination, depurination, thymine dimers & alkylation',
              'Ames mutagenicity test (Salmonella His^− reversion assay)',
              'Base Excision Repair (DNA glycosylase, AP endonuclease) vs. Nucleotide Excision Repair (UvrABC / XP)',
              "Prokaryotic transcription: α_2ββ'ω core + σ-factor & −35/−10 Pribnow box promoter",
              'Bacterial termination: Rho-dependent helicase vs. Rho-independent (GC hairpin + poly-U)',
              'Eukaryotic RNA Polymerases I (rRNA), II (mRNA, TATA box + TFIID/TFIIH) & III (tRNA/5S)',
              "mRNA processing: 5' 7-methylguanosine cap & 3' poly-A tail addition",
              'Pre-mRNA splicing: spliceosome (U1/U2/U4/U5/U6 snRNPs, GU-AG rule, lariat) & alternative splicing',
              'Post-transcriptional gene silencing via siRNA/miRNA & RISC complex',
            ]),
            resources: [
              res('mc5_r5', 'Lecture', 'PW Molecular Biology One Shot', yt('PW Molecular Biology One Shot')),
              res('mc5_r6', 'Lecture', 'Eukaryotic Transcription', yt('Eukaryotic Transcription RNA Pol II')),
              res('mc5_r7', 'Lecture', 'NPTEL Molecular Biology', nptel('Molecular Biology')),
              res('mc5_r8', 'Article', 'Transcription & RNA Processing (LibreTexts)', libreBio('Transcription RNA Processing')),
            ],
          },
          {
            id: 'mc5_u6_7',
            title: 'Unit 6 & 7: Genetic Code, Translation & Post-Translational Processing',
            deepStudyFocus:
              "Triplet, degenerate, non-overlapping, universal (exceptions in mitochondria) genetic code; Crick's wobble hypothesis (inosine at 5' anticodon). Aminoacyl-tRNA synthetases (Class I/II, proofreading). Prokaryotic (30S/50S, Shine-Dalgarno, IF1-3, fMet, EF-Tu/EF-G, RF1-3) vs. eukaryotic (40S/60S, Kozak, eIFs, eEF1/2) translation. Antibiotics (streptomycin, tetracycline, chloramphenicol, puromycin, diphtheria toxin). Protein folding (chaperones GroEL/GroES, Hsp70) and PTMs (phosphorylation, ubiquitination, glycosylation).",
            topics: topics('mc5_u6_7', [
              'Properties of the genetic code (triplet, degenerate, non-overlapping, mitochondrial exceptions)',
              "Crick's wobble hypothesis & inosine pairing at the 5' anticodon position",
              'Aminoacyl-tRNA synthetases (Class I vs. II & editing/proofreading)',
              'Prokaryotic translation: 30S/50S, Shine-Dalgarno, IF1-3, fMet, EF-Tu/EF-G & RF1-3',
              'Eukaryotic translation: 40S/60S, Kozak sequence, eIFs & eEF1/eEF2',
              'Translation inhibitors: streptomycin, tetracycline, chloramphenicol, puromycin & diphtheria toxin',
              'Chaperone-assisted protein folding (GroEL/GroES & Hsp70)',
              'Post-translational modifications (phosphorylation, ubiquitination, glycosylation)',
            ]),
            resources: [
              res('mc5_r9', 'Lecture', 'Transcription & Translation', yt('Transcription and Translation molecular biology')),
              res('mc5_r10', 'Lecture', 'VedPrep Molecular Biology One Shot', yt('VedPrep Molecular Biology One Shot')),
              res('mc5_r11', 'Article', 'Gene Expression (LibreTexts)', libreBio('Gene Expression')),
            ],
          },
        ],
        practicalsTitle: 'MC-5 Practicals Checklist',
        practicals: [
          { id: 'mc5_p1', label: '1. Isolation of genomic DNA from E. coli' },
          { id: 'mc5_p2_3', label: '2–3. UV spectrophotometer DNA & RNA estimation (A_260/A_280)' },
          { id: 'mc5_p4', label: '4. Agarose gel electrophoresis of DNA' },
          { id: 'mc5_p5', label: '5. Protein extraction & Bradford/Lowry estimation' },
        ],
      },
      {
        id: 'mc6',
        code: 'MC-6',
        title: 'Mammalian and Plant Physiology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Guyton & Hall, Textbook of Medical Physiology (13th ed.)',
          'C.C. Chatterjee, Human Physiology',
          'Taiz & Zeiger, Plant Physiology (5th ed.)',
          'Hopkins & Hüner, Introduction to Plant Physiology (4th ed.)',
        ],
        units: [
          {
            id: 'mc6_u1_2_3',
            title: 'Unit 1, 2 & 3: Mammalian Systems Physiology',
            deepStudyFocus:
              'Cardiovascular: cardiac cycle (systole/diastole), SA/AV node conduction, ECG (P, QRS, T waves), ABO/Rh blood groups, BP regulation (renin-angiotensin). Musculoskeletal: sarcomere sliding filament theory (actin, myosin, troponin, Ca^2+). Renal: nephron filtration, countercurrent multiplier (Loop of Henle), ADH/aldosterone, acid-base balance. Endocrine: hypothalamic-pituitary axis, thyroid, adrenal, pancreatic hormones. Reproductive: spermatogenesis, oogenesis, LH/FSH menstrual cycle, hCG/placenta, oxytocin/prolactin. Respiratory: spirometry lung volumes, O_2-hemoglobin dissociation curve (Bohr effect). Nervous & Digestive: action potential, sympathetic vs. parasympathetic, GI enzymes & bile.',
            topics: topics('mc6_u1_2_3', [
              'Cardiovascular: cardiac cycle (systole/diastole), SA/AV conduction & ECG (P, QRS, T waves)',
              'Blood physiology: ABO/Rh blood groups & renin-angiotensin BP regulation',
              'Musculoskeletal: sarcomere sliding filament theory (actin, myosin, troponin, Ca^2+)',
              'Renal physiology: glomerular filtration, Loop of Henle countercurrent multiplier, ADH & aldosterone',
              'Endocrine system: hypothalamic-pituitary axis, thyroid, adrenal & pancreatic hormones',
              'Reproductive physiology: spermatogenesis, oogenesis, LH/FSH menstrual cycle, hCG & oxytocin/prolactin',
              'Respiratory system: spirometry lung volumes & O_2-Hb dissociation curve (Bohr effect)',
              'Neurophysiology: neuronal action potential & sympathetic vs. parasympathetic ANS',
              'Digestive system: GI enzyme cascade, nutrient absorption & bile salts',
            ]),
            resources: [
              res('mc6_r1', 'Article', 'Human Organ Systems (Medicine LibreTexts)', libreMed('Human Organ Systems')),
              res('mc6_r2', 'Book', 'Human Physiology (Medicine LibreTexts)', libreMed('Human Physiology')),
            ],
          },
          {
            id: 'mc6_u4_5',
            title: 'Unit 4 & 5: Plant Transport, Photosynthesis & Growth Regulators',
            deepStudyFocus:
              'Water potential (Ψ = Ψ_s + Ψ_p), cohesion-tension xylem transport, Munch pressure-flow phloem translocation. Light reactions (PSII/PSI Z-scheme, non-cyclic/cyclic photophosphorylation), Calvin-Benson C3 cycle (RuBisCO), C4 (Hatch-Slack spatial separation), CAM (temporal separation), C2 photorespiration. Nitrate reductase & GS-GOGAT assimilation. Phytohormones: Auxin (IAA, polar transport, acid growth), Gibberellins (DELLA degradation, α-amylase in barley), Cytokinins (cell division, senescence delay), ABA (stomatal closure), Ethylene (triple response), Brassinosteroids, Jasmonic acid. Photoreceptors: Phytochrome (P_r/P_fr), Cryptochrome, Phototropin.',
            topics: topics('mc6_u4_5', [
              'Plant water potential (Ψ = Ψ_s + Ψ_p) & cohesion-tension xylem transport',
              'Münch pressure-flow hypothesis of phloem translocation',
              'Light reactions: PSII/PSI Z-scheme, non-cyclic & cyclic photophosphorylation',
              'Carbon fixation: Calvin-Benson C3 cycle (RuBisCO) & C2 photorespiration',
              'C4 (Hatch-Slack spatial separation) & CAM (temporal separation) pathways',
              'Nitrogen assimilation: nitrate reductase & GS-GOGAT pathway',
              'Auxin (IAA, polar transport, acid growth) & Gibberellins (DELLA degradation, barley α-amylase)',
              'Cytokinins, Abscisic acid (ABA stomatal closure) & Ethylene (triple response)',
              'Brassinosteroids, Jasmonic acid & photoreceptors (Phytochrome P_r/P_fr, Cryptochrome, Phototropin)',
            ]),
            resources: [
              res('mc6_r3', 'Book', 'Plant Physiology & Regulation (LibreTexts)', libreBio('Plant Physiology')),
              res('mc6_r4', 'Article', 'Photosynthesis & Respiration (LibreTexts)', libreBio('Photosynthesis and Respiration')),
              res('mc6_r5', 'Article', 'Plant Hormones & Sensory Systems (LibreTexts)', libreBio('Plant Hormones')),
            ],
          },
        ],
        practicalsTitle: 'MC-6 Practicals Checklist',
        practicals: [
          { id: 'mc6_p1_2', label: '1–2. Histology of mammalian organs & WBC smear' },
          { id: 'mc6_p3_4', label: '3–4. RBC/WBC count (hemocytometer) & coagulation time' },
          { id: 'mc6_p5', label: '5. BP & pulse rate before/after exercise' },
          { id: 'mc6_p6_8', label: '6–8. Chlorophyll a/b, carotenoids & pigment separation' },
          { id: 'mc6_p9', label: '9. GA-induced amylase in barley' },
        ],
      },
    ],
  },
  {
    semester: 4,
    label: 'Semester 4',
    focusSummary: 'Immunology, V(D)J Recombination & Inheritance Biology',
    courses: [
      {
        id: 'mc7',
        code: 'MC-7',
        title: 'Immunology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Kindt, Goldsby & Osborne, Kuby Immunology',
          'Abbas, Lichtman & Pillai, Cellular & Molecular Immunology',
          "Delves et al., Roitt's Essential Immunology",
          "Murphy et al., Janeway's Immunobiology",
        ],
        units: [
          {
            id: 'mc7_u1_4',
            title: 'Unit 1–4: Immunity, Cells/Organs, Antigens & Immunoglobulins',
            deepStudyFocus:
              "Innate (barriers, TLRs, NK cells, phagocytosis) vs. adaptive immunity (humoral B-cell vs. cell-mediated T-cell, clonal selection). Primary (bone marrow, thymus) vs. secondary (lymph nodes, spleen, MALT) lymphoid organs. Antigenicity vs. immunogenicity, B-cell vs. T-cell epitopes, haptens + carriers, mitogens (PHA, ConA, LPS). Antibody structure (2H + 2L chains, Fab/Fc via papain, F(ab')_2 via pepsin, CDRs), isotypes (IgG, IgM pentamer, IgA dimer, IgE, IgD), allotypes, idiotypes, and Kohler-Milstein hybridoma monoclonal antibodies (HAT selection).",
            topics: topics('mc7_u1_4', [
              'Innate immunity: anatomical/physiological barriers, TLRs, NK cells & phagocytosis',
              'Adaptive immunity: humoral B-cell vs. cell-mediated T-cell & clonal selection theory',
              'Primary lymphoid organs (bone marrow, thymus) vs. secondary (lymph nodes, spleen, MALT)',
              'Antigenicity vs. immunogenicity, B-cell vs. T-cell epitopes, haptens + carriers & mitogens (PHA, ConA, LPS)',
              "Immunoglobulin structure (2H + 2L chains, CDRs, papain Fab/Fc vs. pepsin F(ab')_2 fragments)",
              'Antibody classes/isotypes (IgG, IgM pentamer, IgA dimer, IgE, IgD), allotypes & idiotypes',
              'Köhler-Milstein hybridoma technology & HAT medium monoclonal antibody selection',
            ]),
            resources: [
              res('mc7_r1', 'Lecture', 'Osmosis Immune System', yt('Osmosis Immune System')),
              res('mc7_r2', 'Lecture', "Shomu's Cells of Immune System", yt("Shomu's Biology Cells of Immune System")),
              res('mc7_r3', 'PDF', 'IGNOU Immunology Vol 1', ignou('Immunology Vol 1')),
              res('mc7_r4', 'PDF', 'IGNOU Immunity', ignou('Immunity')),
            ],
          },
          {
            id: 'mc7_u5_6_7',
            title: 'Unit 5, 6 & 7: Immunotechniques, VDJ Recombination & MHC',
            deepStudyFocus:
              'Affinity vs. avidity, precipitation curves (zone of equivalence), agglutination, RIA, ELISA (direct, indirect, sandwich, competitive), immunofluorescence. Ig gene rearrangement: V(D)J recombination (12/23 rule, RAG1/RAG2, TdT junctional diversity), allelic exclusion, CSR class switching (AID). MHC Class I (endogenous pathway, proteasome, TAP1/2, CD8+ T cells) vs. MHC Class II (exogenous pathway, invariant chain, CLIP, CD4+ T cells), T-cell maturation (positive/negative thymic selection), and cytokines (IL-2, IFN-γ, TNF-α).',
            topics: topics('mc7_u5_6_7', [
              'Antigen-antibody kinetics: affinity vs. avidity, precipitation curve (zone of equivalence) & agglutination',
              'Immunodiagnostics: RIA, immunofluorescence & ELISA (direct, indirect, sandwich, competitive)',
              'V(D)J somatic recombination (12/23 rule, RAG1/RAG2 recombinase, TdT junctional diversity)',
              'Allelic exclusion & Class Switch Recombination (CSR via AID)',
              'MHC Class I endogenous pathway (proteasome, TAP1/2, CD8+ cytotoxic T cells)',
              'MHC Class II exogenous pathway (invariant chain, CLIP, CD4+ helper T cells)',
              'Thymic T-cell maturation (positive & negative selection) & key cytokines (IL-2, IFN-γ, TNF-α)',
            ]),
            resources: [
              res('mc7_r5', 'Lecture', "Shomu's MHC Class 1 & 2", yt("Shomu's Biology MHC Class 1 and 2")),
              res('mc7_r6', 'Lecture', "Shomu's Cytokines", yt("Shomu's Biology Cytokines")),
              res('mc7_r7', 'Article', 'Antibodies & TCRs (LibreTexts)', libreBio('Antibodies TCRs')),
              res('mc7_r8', 'Book', "Janeway's Immunobiology (NCBI)", 'https://www.ncbi.nlm.nih.gov/books/NBK27092/'),
            ],
          },
          {
            id: 'mc7_u8_9_10',
            title: 'Unit 8, 9 & 10: Complement, Disorders & Vaccines',
            deepStudyFocus:
              "Complement pathways: Classical (C1qrs-Ag-Ab), Lectin (MBL-mannose), Alternative (C3bBb) converging at C3 convertase → C5b-9 MAC lysis + C3a/C5a anaphylatoxins + C3b opsonization. Gell-Coombs hypersensitivity: Type I (IgE mast cells), Type II (IgG/IgM cytotoxic), Type III (immune complexes), Type IV (DTH Th1/macrophages). Autoimmunity (Hashimoto's, Goodpasture's, Type 1 Diabetes). Vaccines: active vs. passive, whole-organism, toxoids, recombinant vector, and DNA/mRNA vaccines.",
            topics: topics('mc7_u8_9_10', [
              'Complement activation pathways: Classical (C1qrs), Lectin (MBL) & Alternative (C3bBb)',
              'Complement effector functions: C5b-9 MAC lysis, C3a/C5a anaphylatoxins & C3b opsonization',
              'Gell-Coombs hypersensitivity: Type I (IgE/mast cells) & Type II (IgG/IgM cytotoxic)',
              'Gell-Coombs hypersensitivity: Type III (immune complex) & Type IV (DTH Th1/macrophages)',
              "Autoimmune disorders: Hashimoto's thyroiditis, Goodpasture's syndrome & Type 1 Diabetes",
              'Vaccines: active vs. passive immunization, toxoids, recombinant vector & DNA/mRNA platforms',
            ]),
            resources: [
              res('mc7_r9', 'Lecture', 'Complement System', yt('Complement System immunology')),
              res('mc7_r10', 'Lecture', 'MedLive Hypersensitivity & Autoimmunity', yt('MedLive Hypersensitivity Autoimmunity')),
              res('mc7_r11', 'PDF', 'IGNOU Immunological Techniques', ignou('Immunological Techniques')),
            ],
          },
        ],
        practicalsTitle: 'MC-7 Practicals Checklist',
        practicals: [
          { id: 'mc7_p1', label: '1. Blood group & Rh agglutination' },
          { id: 'mc7_p2', label: '2. TLC/DLC' },
          { id: 'mc7_p3', label: '3. Serum isolation' },
          { id: 'mc7_p4_5', label: '4–5. Radial & Ouchterlony double immunodiffusion' },
          { id: 'mc7_p6', label: '6. ELISA (Direct/Indirect/Sandwich)' },
          { id: 'mc7_p7', label: '7. Widal test' },
          { id: 'mc7_p8', label: '8. Rocket immunoelectrophoresis' },
          { id: 'mc7_p9', label: '9. IgG papain digestion' },
          { id: 'mc7_p10', label: '10. Ficoll-Hypaque PBMC isolation' },
        ],
      },
      {
        id: 'mc8',
        code: 'MC-8',
        title: 'Inheritance Biology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Gardner, Simmons & Snustad, Principles of Genetics (8th ed.)',
          'Klug et al., Concepts of Genetics (9th ed.)',
          'P.J. Russell, Genetics: A Molecular Approach',
          'Griffiths et al., Introduction to Genetic Analysis',
        ],
        units: [
          {
            id: 'mc8_u1_2',
            title: 'Unit 1 & 2: Mendelian, Non-Mendelian Inheritance & Linkage',
            deepStudyFocus:
              "Mendel's laws (segregation, independent assortment), chi-square goodness-of-fit (χ^2 = Σ(O−E)^2/E). Extensions: incomplete dominance (1:2:1), codominance (ABO), multiple alleles, epistasis (9:3:4 recessive, 12:3:1 dominant, 9:7 complementary), pleiotropy, penetrance vs. expressivity. Cytoplasmic/maternal inheritance (Mirabilis plastids, snail shell coiling, mtDNA disorders). X/Y-linked inheritance, dosage compensation (Barr body/XIST). Recombination: Holliday junction model, linkage, 2-point & 3-point test crosses, centimorgan (cM) mapping, interference & coincidence.",
            topics: topics('mc8_u1_2', [
              "Mendel's laws (segregation & independent assortment) & χ^2 goodness-of-fit test",
              'Incomplete dominance (1:2:1), codominance (ABO) & multiple alleles',
              'Epistasis ratios (9:3:4 recessive, 12:3:1 dominant, 9:7 complementary), pleiotropy, penetrance & expressivity',
              'Cytoplasmic & maternal inheritance (Mirabilis plastids, snail shell coiling, mtDNA)',
              'Sex-linked inheritance & dosage compensation (Barr body / XIST inactivation)',
              'Holliday junction homologous recombination model',
              'Linkage, 2-point & 3-point test crosses, centimorgan (cM) mapping, interference & coincidence',
            ]),
            resources: [
              res('mc8_r1', 'PDF', 'IGNOU Genetics Lab Manual', ignou('Genetics Lab Manual')),
              res('mc8_r2', 'Article', 'Genetic Linkage (LibreTexts)', libreBio('Genetic Linkage')),
            ],
          },
          {
            id: 'mc8_u3_4',
            title: 'Unit 3 & 4: Chromosomal Aberrations, Population & Microbial Genetics',
            deepStudyFocus:
              "G-banding, karyotyping, polytene & lampbrush chromosomes. Structural aberrations (deletion, duplication, paracentric/pericentric inversion, reciprocal & Robertsonian translocation) and numerical aberrations (aneuploidy: monosomy 2n−1, trisomy 2n+1; euploidy: autopolyploidy). Pedigree analysis, polygenic inheritance, Hardy-Weinberg equilibrium (p + q = 1; p^2 + 2pq + q^2 = 1). Bacterial gene transfer: transformation, conjugation (Hfr interrupted mating maps), generalized vs. specialized transduction, sex-duction (F'). Operons: Lac (negative inducible + CAP-cAMP positive), Trp (negative repressible + attenuation), Ara (AraC).",
            topics: topics('mc8_u3_4', [
              'G-banding, human karyotyping, polytene & lampbrush giant chromosomes',
              'Structural chromosomal aberrations (deletion, duplication, paracentric/pericentric inversion, Robertsonian translocation)',
              'Numerical aberrations: aneuploidy (2n−1 monosomy, 2n+1 trisomy) & euploidy/autopolyploidy',
              'Pedigree analysis & quantitative polygenic inheritance',
              'Population genetics: Hardy-Weinberg equilibrium (p + q = 1; p^2 + 2pq + q^2 = 1)',
              "Bacterial gene transfer: transformation, Hfr conjugation mapping, generalized/specialized transduction & F' sex-duction",
              'Prokaryotic operons: Lac (inducible + CAP-cAMP), Trp (repressible + attenuation) & Ara (AraC)',
            ]),
            resources: [
              res('mc8_r3', 'PDF', 'IGNOU Human Genetics', ignou('Human Genetics')),
              res('mc8_r4', 'Article', 'Hardy-Weinberg (LibreTexts)', libreBio('Hardy-Weinberg')),
            ],
          },
        ],
        practicalsTitle: 'MC-8 Practicals Checklist',
        practicals: [
          { id: 'mc8_p1', label: '1. Karyotyping' },
          { id: 'mc8_p2', label: '2. Pedigree charts (blood group, color blindness, PTC)' },
          { id: 'mc8_p3', label: '3. Chi-square analysis' },
          { id: 'mc8_p4', label: '4. Hardy-Weinberg problems' },
          { id: 'mc8_p5', label: '5. Model organisms (Arabidopsis, C. elegans)' },
        ],
      },
    ],
  },
  {
    semester: 5,
    label: 'Semester 5',
    focusSummary: 'Biophysical Instrumentation, Recombinant DNA & Animal/Plant Biotech',
    courses: [
      {
        id: 'mc9',
        code: 'MC-9',
        title: 'Biophysical Chemistry and Instrumentation',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Willard et al., Instrumental Methods of Analysis (7th ed.)',
          'D. Freifelder, Physical Biochemistry (2nd ed.)',
          'Upadhyay, Upadhyay & Nath, Biophysical Chemistry (3rd ed.)',
        ],
        units: [
          {
            id: 'mc9_u1_2_3',
            title: 'Unit 1, 2 & 3: Biophysical Methods, Chromatography & Centrifugation',
            deepStudyFocus:
              'Viscosity, surface tension, radioisotopes (^32P, ^35S, ^14C, GM/scintillation counter, autoradiography). Chromatography: partition coefficient, R_f value; Paper, TLC, Gel filtration (size exclusion), Ion-exchange (DEAE/CM resins), Affinity (Ni-NTA, GST), Gas-Liquid (GLC), and HPLC (normal vs. reverse-phase C18). Electrophoresis: agarose (DNA/RNA) vs. native/SDS-PAGE (Laemmli buffer, β-ME, MW estimation). Centrifugation: RCF = 1.118 × 10^−5 × r × (RPM)^2, Svedberg coefficient (s = v/ω^2r), differential vs. density-gradient (rate-zonal & isopycnic CsCl) ultracentrifugation.',
            topics: topics('mc9_u1_2_3', [
              'Biophysical fluid properties: viscosity & surface tension measurements',
              'Radioisotopes (^32P, ^35S, ^14C), GM counter, liquid scintillation & autoradiography',
              'Chromatography principles (partition coefficient K_d, R_f value), Paper & TLC',
              'Size-exclusion (gel filtration) & ion-exchange (DEAE/CM) chromatography',
              'Affinity chromatography (Ni-NTA, GST), Gas-Liquid (GLC) & HPLC (normal vs. reverse-phase C18)',
              'Agarose gel electrophoresis vs. native PAGE & reducing SDS-PAGE (Laemmli, β-ME, MW calibration)',
              'Centrifugation physics: RCF = 1.118 × 10^−5 × r × (RPM)^2 & Svedberg coefficient (s = v/ω^2r)',
              'Differential vs. density-gradient ultracentrifugation (rate-zonal vs. isopycnic CsCl)',
            ]),
            resources: [
              res('mc9_r1', 'Lecture', 'Vedemy Chromatography Complete', yt('Vedemy Chromatography Complete')),
              res('mc9_r2', 'Lecture', 'Bansal SDS-PAGE', yt('Bansal Biology SDS PAGE')),
              res('mc9_r3', 'Lecture', 'NPTEL Protein Purification', yt('NPTEL Protein Purification')),
              res('mc9_r4', 'Article', '14 Types of Chromatography (Microbe Notes)', microbe('14 Types of Chromatography')),
            ],
          },
          {
            id: 'mc9_u4_5',
            title: 'Unit 4 & 5: Microscopy & Spectroscopy',
            deepStudyFocus:
              'Bright-field, dark-field, phase-contrast (Zernike phase ring), fluorescence (Stokes shift, fluorophores), TEM (200 keV, ultrathin sections), SEM (surface topography), AFM (cantilever tip force). Spectroscopy: Beer-Lambert law (A = εcl), UV-Vis (aromatic amino acids at 280 nm, DNA at 260 nm), IR (vibrational stretching, amide I/II bands), Raman (inelastic scattering), ORD & Circular Dichroism (far-UV CD for α-helix 208/222 nm vs. β-sheet 218 nm), NMR (chemical shift δ, J-coupling, 2D NOESY), and Fluorescence spectroscopy (Jablonski diagram, quenching, FRET).',
            topics: topics('mc9_u4_5', [
              'Optical & phase-contrast (Zernike ring) vs. fluorescence microscopy (Stokes shift)',
              'Electron & scanning probe microscopy: TEM (200 keV), SEM & Atomic Force Microscopy (AFM)',
              'Beer-Lambert law (A = εcl) & UV-Vis absorbance (proteins at 280 nm, nucleic acids at 260 nm)',
              'Infrared (amide I/II bands) & Raman inelastic scattering spectroscopy',
              'ORD & Circular Dichroism (far-UV CD: α-helix 208/222 nm vs. β-sheet 218 nm)',
              'NMR spectroscopy: chemical shift δ, spin-spin J-coupling & 2D NOESY',
              'Fluorescence spectroscopy: Jablonski diagram, Stern-Volmer quenching & FRET',
            ]),
            resources: [
              res('mc9_r5', 'Lecture', 'PW IIT JAM Microscopy', yt('PW IIT JAM Microscopy')),
              res('mc9_r6', 'Lecture', 'Beer-Lambert Law & Colorimetry', yt('Beer Lambert Law Colorimetry spectroscopy')),
              res('mc9_r7', 'Article', 'UV-Vis Spectroscopy (Chem LibreTexts)', libreChem('UV-Vis Spectroscopy')),
              res('mc9_r8', 'Article', 'UV-Vis, IR, MS (Chem LibreTexts)', libreChem('UV-Vis IR Mass Spectrometry')),
            ],
          },
        ],
        practicalsTitle: 'MC-9 Practicals Checklist',
        practicals: [
          { id: 'mc9_p1', label: '1. Cell disruption & differential centrifugation protein assay' },
          { id: 'mc9_p2', label: '2. Paper chromatography of dyes (R_f)' },
          { id: 'mc9_p3', label: '3. Amino acid TLC (R_f)' },
          { id: 'mc9_p4', label: '4. Chlorophyll silica column chromatography' },
          { id: 'mc9_p5', label: '5. Ion-exchange chromatography' },
          { id: 'mc9_p6', label: '6. Reducing SDS-PAGE of proteins' },
        ],
      },
      {
        id: 'mc10',
        code: 'MC-10',
        title: 'Recombinant DNA Technology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Primrose & Twyman, Principles of Gene Manipulation and Genomics (7th ed.)',
          'Sambrook & Russell, Molecular Cloning (4th ed.)',
          'T.A. Brown, Genetics: A Molecular Approach',
        ],
        units: [
          {
            id: 'mc10_u1_2',
            title: 'Unit 1 & 2: Cloning Tools, Gene Delivery & Blotting',
            deepStudyFocus:
              "Restriction-modification systems (Type I, II, III; Type II palindromic sticky/blunt cuts like EcoRI, BamHI, SmaI), DNA modifying enzymes (Klenow, TdT, T4 PNK, alkaline phosphatase, T4 DNA ligase). Vectors: plasmids (pBR322, pUC19 MCS/lacZ'), phage λ, cosmids, BACs, YACs, expression vectors (T7/lac promoters, His-tag). Linkers & adaptors. Gene delivery: CaCl_2 heat-shock, electroporation, microinjection, gene gun, lipofection, Agrobacterium Ti-plasmid T-DNA. Blotting: Southern (DNA), Northern (RNA), Western (protein), dot blot, DNA microarrays.",
            topics: topics('mc10_u1_2', [
              'Restriction-modification systems (Type I, II, III; EcoRI/BamHI sticky vs. SmaI blunt ends)',
              'DNA modifying enzymes: Klenow fragment, TdT, T4 PNK, alkaline phosphatase & T4 DNA ligase',
              "Cloning vectors: plasmids (pBR322, pUC19 MCS/lacZ'), phage λ, cosmids, BACs & YACs",
              'Expression vectors (T7/lac promoters, His-tag) & synthetic linkers/adaptors',
              'Gene delivery methods: CaCl_2 heat-shock, electroporation, microinjection, gene gun & lipofection',
              'Agrobacterium Ti-plasmid T-DNA plant transformation',
              'Blotting & arrays: Southern (DNA), Northern (RNA), Western (protein), dot blot & DNA microarrays',
            ]),
            resources: [
              res('mc10_r1', 'Lecture', 'DNA Extraction Protocol', yt('DNA Extraction Protocol molecular biology')),
              res('mc10_r2', 'Lecture', 'IFAS DNA/RNA Isolation', yt('IFAS DNA RNA Isolation')),
              res('mc10_r3', 'Article', 'rDNA Technology (LibreTexts)', libreBio('Recombinant DNA Technology')),
              res('mc10_r4', 'Article', 'Gene Cloning (LibreTexts)', libreBio('Gene Cloning')),
            ],
          },
          {
            id: 'mc10_u3_4_5',
            title: 'Unit 3, 4 & 5: PCR, Sequencing, Libraries & CRISPR-Cas9',
            deepStudyFocus:
              "PCR (denaturation 94°C, annealing 50–65°C, extension 72°C with Taq), RT-PCR, Real-Time qPCR (SYBR Green, TaqMan, C_t value). Sequencing: Sanger dideoxy chain termination (ddNTPs) vs. Maxam-Gilbert chemical cleavage, primer walking, shotgun sequencing. Genomic vs. cDNA libraries (reverse transcriptase + oligo-dT), screening via colony hybridization/PCR, chromosome walking & jumping. Applications: recombinant human insulin (Humulin), hGH, Bt cotton (Cry1Ac), gene therapy (ADA-SCID, CAR-T), site-directed mutagenesis, and CRISPR-Cas9 (sgRNA, 5'-NGG-3' PAM, NHEJ vs. HDR).",
            topics: topics('mc10_u3_4_5', [
              'PCR thermal cycling (94°C / 50–65°C / 72°C Taq polymerase) & RT-PCR',
              'Real-Time qPCR: SYBR Green vs. TaqMan probe & C_t threshold quantification',
              'DNA sequencing: Sanger dideoxy chain termination (ddNTPs) vs. Maxam-Gilbert',
              'Primer walking, whole-genome shotgun sequencing & chromosome walking/jumping',
              'Genomic vs. cDNA library construction (reverse transcriptase + oligo-dT) & colony screening',
              'Therapeutic applications: recombinant insulin (Humulin), hGH, Bt cotton (Cry1Ac) & gene therapy (ADA-SCID, CAR-T)',
              "Site-directed mutagenesis & CRISPR-Cas9 (sgRNA, 5'-NGG-3' PAM, NHEJ vs. HDR)",
            ]),
            resources: [
              res('mc10_r5', 'Lecture', 'CRISPR-Cas9 (Prof. Dave)', yt('Professor Dave Explains CRISPR Cas9')),
              res('mc10_r6', 'Lecture', 'Genomic & cDNA Libraries', yt('Genomic and cDNA Libraries molecular biology')),
              res('mc10_r7', 'Article', 'Therapeutic Biotech & CRISPR (LibreTexts)', libreBio('CRISPR Therapeutic Biotechnology')),
            ],
          },
        ],
        practicalsTitle: 'MC-10 Practicals Checklist',
        practicals: [
          { id: 'mc10_p1', label: '1. Genomic DNA isolation' },
          { id: 'mc10_p2', label: '2. Alkaline lysis plasmid prep' },
          { id: 'mc10_p3', label: '3. NanoDrop DNA QC' },
          { id: 'mc10_p4', label: '4. Agarose gel electrophoresis' },
          { id: 'mc10_p5', label: '5. Restriction digestion' },
          { id: 'mc10_p6', label: '6. Primer design' },
          { id: 'mc10_p7', label: '7. PCR amplification' },
          { id: 'mc10_p8', label: '8. Blue-white screening' },
          { id: 'mc10_p9', label: '9. Sanger chromatogram reading' },
        ],
      },
      {
        id: 'mc11',
        code: 'MC-11',
        title: 'Animal and Plant Biotechnology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'H.S. Chawla, Introduction to Plant Biotechnology (2nd ed.)',
          'Ramawath, Plant Biotechnology',
          'M. Ranga, Animal Biotechnology',
          'R. Sasidhara, Animal Biotechnology',
        ],
        units: [
          {
            id: 'mc11_u1_2_3',
            title: 'Unit 1, 2 & 3: Plant Tissue Culture & Plant Genetic Engineering',
            deepStudyFocus:
              'Cellular totipotency (Haberlandt), dedifferentiation/redifferentiation, MS, Nitsch, and Gamborg B5 media, auxin-to-cytokinin ratio (high auxin = roots, high cytokinin = shoots). Callus, organogenesis, somatic embryogenesis, anther/haploid culture, protoplast fusion. Plant vectors: CaMV 35S promoter, selectable markers (nptII/kanamycin, hpt), reporter genes (GUS, GFP), marker-free strategies (Cre/lox). Crop engineering: Bt Cry toxins, RNAi virus resistance, glyphosate EPSPS herbicide tolerance, osmotic/salt tolerance, cytoplasmic male sterility (CMS), GMO ethics.',
            topics: topics('mc11_u1_2_3', [
              'Cellular totipotency (Haberlandt), dedifferentiation & redifferentiation',
              'Plant tissue culture media (MS, Nitsch, Gamborg B5) & auxin-to-cytokinin morphogenesis ratio',
              'Callus culture, organogenesis, somatic embryogenesis, anther/haploid culture & protoplast fusion',
              'Plant expression cassettes: CaMV 35S promoter, selectable markers (nptII, hpt), reporters (GUS, GFP) & Cre/lox',
              'Crop engineering: Bt Cry toxins, RNAi viral resistance & glyphosate EPSPS tolerance',
              'Abiotic osmotic/salt tolerance, cytoplasmic male sterility (CMS) & GMO ethics',
            ]),
            resources: [
              res('mc11_r1', 'Lecture', 'Cellular Totipotency (XploreBio)', yt('XploreBio Cellular Totipotency')),
              res('mc11_r2', 'Lecture', 'NPTEL Plant Cell Bioprocessing', yt('NPTEL Plant Cell Bioprocessing')),
            ],
          },
          {
            id: 'mc11_u4_5_6',
            title: 'Unit 4, 5 & 6: Animal Cell Culture & Animal Biotechnology',
            deepStudyFocus:
              'ATC lab biosafety/CO_2 incubators (5% CO_2, 37°C), balanced salt solutions, defined vs. serum-supplemented media (FBS growth factors), antibiotics/phenol red. Tissue disaggregation (trypsin/collagenase), primary vs. continuous/immortalized cell lines (HeLa, CHO, Vero), Hayflick limit, adherent vs. suspension culture, mycoplasma contamination testing. Reproductive & transgenic tech: IVF, ICSI, embryo splitting, somatic cell nuclear transfer (SCNT, Dolly), pronuclear microinjection, molecular pharming (antithrombin in goat milk), cell-culture vaccines, and animal ethics (CPCSEA/3Rs).',
            topics: topics('mc11_u4_5_6', [
              'Animal Tissue Culture (ATC) lab biosafety & CO_2 incubator parameters (5% CO_2, 37°C)',
              'Balanced salt solutions (BSS), serum-supplemented (FBS) vs. defined media & phenol red',
              'Tissue disaggregation (trypsin/collagenase), primary vs. continuous lines (HeLa, CHO, Vero) & Hayflick limit',
              'Adherent vs. suspension scaling & mycoplasma contamination screening',
              'Assisted reproductive biotech: IVF, ICSI, embryo splitting & SCNT cloning (Dolly)',
              'Pronuclear microinjection, molecular pharming (goat antithrombin), cell-culture vaccines & CPCSEA/3Rs ethics',
            ]),
            resources: [
              res('mc11_r3', 'Course', 'NPTEL Bioprocess & Cell Culture', nptel('Bioprocess Cell Culture')),
            ],
          },
        ],
        practicalsTitle: 'MC-11 Practicals Checklist',
        practicals: [
          { id: 'mc11_p1', label: '1. PTC & ATC lab layout' },
          { id: 'mc11_p2', label: '2. MS media prep & shoot tip culture' },
          { id: 'mc11_p3', label: '3. Agrobacterium co-cultivation' },
          { id: 'mc11_p4', label: '4. Callus culture' },
          { id: 'mc11_p5', label: '5. Complete ATC media prep' },
          { id: 'mc11_p6', label: '6. Chick embryo fibroblast monolayer' },
          { id: 'mc11_p7', label: '7. Adherent & suspension subculturing' },
        ],
      },
    ],
  },
  {
    semester: 6,
    label: 'Semester 6',
    focusSummary: 'Biostatistics, Bioinformatics, Disease Biology & Bioprocess Engineering',
    courses: [
      {
        id: 'mc12',
        code: 'MC-12',
        title: 'Biostatistics and Bioinformatics',
        credits: 5,
        category: 'Core',
        textbooks: [
          'B. Rosner, Fundamentals of Biostatistics',
          'N. Gurumani, An Introduction to Biostatistics',
          'Ghosh & Bibekanand, Bioinformatics',
          'J. Pevsner, Bioinformatics and Functional Genomics (2nd ed.)',
          'Compeau & Pevzner, Bioinformatics Algorithms',
        ],
        units: [
          {
            id: 'mc12_u1_2_3',
            title: 'Unit 1, 2 & 3: C Programming, Biological Databases & Alignment',
            deepStudyFocus:
              'C basics (data types, operators, if-else, while/for/do-while loops). Primary vs. secondary/structural databases: GenBank/EMBL/DDBJ (INSDC), UniProtKB (Swiss-Prot reviewed vs. TrEMBL), PDB (X-ray/NMR/Cryo-EM coordinates), PubChem, KEGG pathways. Substitution matrices: PAM (evolutionary distance, Dayhoff) vs. BLOSUM62 (conserved blocks, Henikoff). Sequence alignment: dot matrix, Needleman-Wunsch (global dynamic programming) vs. Smith-Waterman (local), BLAST heuristic (E-value, bit score), ClustalW/X progressive multiple sequence alignment & phylogenetic trees.',
            topics: topics('mc12_u1_2_3', [
              'C programming fundamentals: data types, operators, if-else & while/for/do-while loops',
              'Primary nucleotide databases: GenBank, EMBL & DDBJ (INSDC)',
              'Protein & structural databases: UniProtKB (Swiss-Prot vs. TrEMBL), PDB, PubChem & KEGG',
              'Scoring matrices: PAM (Dayhoff evolutionary distance) vs. BLOSUM62 (Henikoff blocks)',
              'Pairwise alignment: dot matrix, Needleman-Wunsch (global) vs. Smith-Waterman (local)',
              'BLAST heuristic search (E-value, bit score)',
              'Multiple sequence alignment (ClustalW/X) & phylogenetic tree reconstruction',
            ]),
            resources: [
              res('mc12_r1', 'Article', 'Intro to Bioinformatics (LibreTexts)', libreBio('Introduction to Bioinformatics')),
              res('mc12_r2', 'Article', 'BLAST & Sequence Alignment (LibreTexts)', libreBio('BLAST Sequence Alignment')),
            ],
          },
          {
            id: 'mc12_u4_5_6',
            title: 'Unit 4, 5 & 6: Biostatistics, Hypothesis Testing, Regression & ANOVA',
            deepStudyFocus:
              "Mean/median/mode, variance/SD/SEM. Distributions: Binomial, Poisson (rare events), Normal (z-score, 68-95-99.7% rule). Hypothesis testing: null vs. alternative, Type I (α) & Type II (β) errors, p-value, Student's t-test (one-sample, unpaired, paired), F-test, Chi-square (χ^2). Linear regression (least squares y = mx + c, R^2), Pearson's r vs. Spearman's ρ, multiple regression. One-way & two-way ANOVA (F = MS_between/MS_within), Tukey/Bonferroni post-hoc tests, non-parametric Kruskal-Wallis test, and Response Surface Methodology (RSM).",
            topics: topics('mc12_u4_5_6', [
              'Descriptive statistics: mean, median, mode, variance, SD & SEM',
              'Probability distributions: Binomial, Poisson (rare events) & Normal (z-score, 68-95-99.7% rule)',
              'Hypothesis testing: null vs. alternative, Type I (α) / Type II (β) errors & p-value',
              "Parametric tests: Student's t-test (one-sample, unpaired, paired), F-test & Chi-square (χ^2)",
              "Correlation & regression: least-squares linear (y = mx + c, R^2), Pearson's r vs. Spearman's ρ & multiple regression",
              'One-way & two-way ANOVA (F = MS_between/MS_within) & Tukey/Bonferroni post-hoc tests',
              'Non-parametric Kruskal-Wallis test & Response Surface Methodology (RSM)',
            ]),
            resources: [
              res('mc12_r3', 'Lecture', 'P-value & Hypothesis Testing', yt('P-value and Hypothesis Testing biostatistics')),
            ],
          },
        ],
        practicalsTitle: 'MC-12 Practicals Checklist',
        practicals: [
          { id: 'mc12_p1', label: '1. Perl/BioPerl basics' },
          { id: 'mc12_p2', label: '2. NCBI, UniProt & PDB retrieval' },
          { id: 'mc12_p3', label: '3. BLAST & ClustalW/PHYLIP' },
          { id: 'mc12_p4', label: '4. GENSCAN/Glimmer ORF prediction' },
          { id: 'mc12_p5', label: '5. PSI-PRED, SWISS-MODEL, Jmol, PROCHECK' },
          { id: 'mc12_p6_9', label: "6–9. Gene feature prediction, Chi-square, multivariate DOE & Student's t-test" },
        ],
      },
      {
        id: 'mc13',
        code: 'MC-13',
        title: 'Disease and Disorders',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Kayser et al., Medical Microbiology',
          'Ryan & Ray, Sherris Medical Microbiology',
          'Pelczar, Microbiology',
          'Prescott, Microbiology',
        ],
        units: [
          {
            id: 'mc13_u1_7',
            title: 'Unit 1–7: Medical Microbiology, Infectious Diseases, Epidemiology & Antimicrobials',
            deepStudyFocus:
              'Tyndallization vs. pasteurization, normal human microflora (skin, respiratory, GI, urogenital), probiotics/prebiotics/synbiotics, virulence factors, endotoxin (LPS lipid A) vs. exotoxins, nosocomial infections. Bacterial pathogens: M. tuberculosis, S. typhi, V. cholerae, H. pylori, S. aureus, C. tetani, C. diphtheriae. Viral: Polio, HBV/HCV, Rabies, Dengue, HIV/AIDS, Influenza (antigenic shift vs. drift). Protozoan/fungal: Plasmodium (malaria), Leishmania, Candida, Histoplasma. Epidemiology: incidence, prevalence, morbidity/mortality, endemic/epidemic/pandemic. Antimicrobial mechanisms: cell wall (β-lactams, vancomycin), 30S/50S ribosome, DNA gyrase (fluoroquinolones), folate (sulfa), Amphotericin B, Acyclovir, and AMR mechanisms.',
            topics: topics('mc13_u1_7', [
              'Tyndallization vs. pasteurization & normal human microflora (skin, respiratory, GI, urogenital)',
              'Probiotics, prebiotics, synbiotics & nosocomial infections',
              'Pathogenicity: virulence factors, endotoxin (LPS lipid A) vs. protein exotoxins',
              'Bacterial pathogens: M. tuberculosis, S. typhi, V. cholerae, H. pylori, S. aureus, C. tetani & C. diphtheriae',
              'Viral pathogens: Polio, HBV/HCV, Rabies, Dengue, HIV/AIDS & Influenza (antigenic shift vs. drift)',
              'Protozoan & fungal pathogens: Plasmodium, Leishmania, Candida & Histoplasma',
              'Epidemiology metrics: incidence, prevalence, morbidity/mortality & endemic/epidemic/pandemic',
              'Antibacterial mechanisms: β-lactams/vancomycin, 30S/50S ribosome, fluoroquinolones & sulfonamides',
              'Antifungals (Amphotericin B), antivirals (Acyclovir) & antimicrobial resistance (AMR) mechanisms',
            ]),
            resources: [
              res('mc13_r1', 'Article', 'Clinical Microbiology & Staining (Microbe Notes)', microbe('Clinical Microbiology Staining')),
            ],
          },
          {
            id: 'mc13_u8_9',
            title: 'Unit 8 & 9: Cancer Biology & Clinical Diagnostics',
            deepStudyFocus:
              'Hallmarks of cancer (sustained proliferation, Warburg aerobic glycolysis, evasion of apoptosis, angiogenesis, invasion/metastasis). Proto-oncogenes (Ras, Myc, HER2 gain-of-function) vs. tumor suppressors (p53, Rb Knudson two-hit hypothesis, APC in Fearon-Vogelstein colon cancer progression). Tumor microenvironment & cancer immunotherapy (checkpoint inhibitors anti-PD-1/CTLA-4). Clinical sample collection, transport media, and diagnostic culturing.',
            topics: topics('mc13_u8_9', [
              'Hallmarks of cancer: sustained proliferation, Warburg aerobic glycolysis, apoptosis evasion, angiogenesis & metastasis',
              'Proto-oncogenes (Ras, Myc, HER2 gain-of-function) vs. tumor suppressors (p53, Rb Knudson two-hit)',
              'Fearon-Vogelstein colorectal cancer progression model (APC, KRAS, TP53)',
              'Tumor microenvironment & checkpoint inhibitor immunotherapy (anti-PD-1 / CTLA-4)',
              'Clinical specimen collection, transport media & diagnostic microbiology culturing',
            ]),
            resources: [
              res('mc13_r2', 'Lecture', 'Bansal Retinoblastoma & Cancer Biology', yt('Bansal Biology Retinoblastoma Cancer Biology')),
              res('mc13_r3', 'Article', 'Cancer & Cell Cycle (LibreTexts)', libreBio('Cancer and Cell Cycle')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc14',
        code: 'MC-14',
        title: 'Bioprocess Technology and Applications',
        credits: 5,
        category: 'Core',
        textbooks: ["G. Reed, Prescott and Dunn's Industrial Microbiology"],
        units: [
          {
            id: 'mc14_u1_6',
            title: 'Unit 1–6: Industrial Microbes, Kinetics, Bioreactors & Downstream Processing',
            deepStudyFocus:
              "Industrial strains: lactic/acetic/glutamic acid, recombinant insulin, ethanol/baker's yeast, penicillin/citric acid (Aspergillus niger), bioleaching. Media formulation (C:N ratio, corn steep liquor) & sterilization kinetics: N = N_0 e^−kt, Del factor (∇ = ln(N_0/N)), decimal reduction time (D-value). Microbial kinetics: Monod equation μ = μ_max S / (K_s + S), yield coefficient Y_X/S, Luedeking-Piret product kinetics (dP/dt = α dX/dt + βX). Bioreactor design: CSTR, Rushton turbine impeller, baffles, sparger, k_La oxygen mass transfer, solid-state fermentation. Downstream processing: cell disruption, rotary vacuum filtration, centrifugation, SEC/IEX/HPLC purification.",
            topics: topics('mc14_u1_6', [
              "Industrial strains & products: lactic/acetic/glutamic acid, recombinant insulin, ethanol/yeast, penicillin, citric acid (A. niger) & bioleaching",
              'Industrial media formulation (C:N ratio, corn steep liquor)',
              'Thermal sterilization kinetics: N = N_0 e^−kt, Del factor (∇ = ln(N_0/N)) & D-value',
              'Microbial growth kinetics: Monod equation (μ = μ_max S / (K_s + S)) & yield coefficient Y_X/S',
              'Luedeking-Piret product formation kinetics (dP/dt = α dX/dt + βX)',
              'Bioreactor engineering: CSTR, Rushton turbine impeller, baffles, sparger, k_La mass transfer & SSF',
              'Downstream processing: cell disruption, rotary vacuum filtration, centrifugation & SEC/IEX/HPLC purification',
            ]),
            resources: [
              res('mc14_r1', 'Lecture', 'NPTEL Microbial Growth Kinetics', yt('NPTEL Microbial Growth Kinetics')),
              res('mc14_r2', 'Lecture', 'NPTEL Monod Equation', yt('NPTEL Monod Equation bioprocess')),
              res('mc14_r3', 'Lecture', "Shomu's Batch/Fed-Batch/Continuous", yt("Shomu's Biology Batch Fed-Batch Continuous fermentation")),
              res('mc14_r4', 'Lecture', 'NPTEL Bioreactor Stability', yt('NPTEL Bioreactor Stability')),
              res('mc14_r5', 'Course', 'NPTEL Industrial Biotech', nptel('Industrial Biotechnology')),
              res('mc14_r6', 'Article', 'Bioreactor Design (Microbe Notes)', microbe('Bioreactor Design')),
              res('mc14_r7', 'Article', 'Bioprocess Engineering (LibreTexts)', libreBio('Bioprocess Engineering')),
            ],
          },
        ],
        practicals: [],
      },
    ],
  },
  {
    semester: 7,
    label: 'Semester 7',
    focusSummary: 'Data Science, Structural Biology, Pharma, Omics & Molecular Nanomachines',
    courses: [
      {
        id: 'mc15',
        code: 'MC-15',
        title: 'Data Science and Structural Biology',
        credits: 5,
        category: 'Core',
        textbooks: [
          'Y. Hasija & R. Chakraborty, Hands on Data Science for Biologists Using Python',
          'G. Cerulli, Fundamentals of Supervised Machine Learning',
          'D. Webster, Protein Structure Prediction',
        ],
        units: [
          {
            id: 'mc15_u1_2',
            title: 'Unit 1 & 2: Biological Data Science & Machine Learning',
            deepStudyFocus:
              'Biological data cleaning, normalization (Z-score, min-max), Python (NumPy/Pandas), visualization (histograms, box plots, scatter plots, Plotly/Bokeh). Unsupervised ML: K-means clustering, PCA dimensionality reduction. Supervised ML: linear & logistic regression, decision trees, random forests, Support Vector Machines (SVM), k-fold cross-validation, ROC-AUC, and multilayer perceptron neural networks.',
            topics: topics('mc15_u1_2', [
              'Biological data wrangling, cleaning & normalization (Z-score, min-max scaling)',
              'Python data ecosystem (NumPy, Pandas) & visualization (box/scatter plots, Plotly/Bokeh)',
              'Unsupervised ML: K-means clustering & Principal Component Analysis (PCA)',
              'Supervised ML: linear & logistic regression, decision trees & random forests',
              'Support Vector Machines (SVM), k-fold cross-validation, ROC-AUC & MLP neural networks',
            ]),
            resources: [
              res('mc15_r0', 'Course', 'Python & ML for Biologists (NPTEL)', nptel('Machine Learning Bioinformatics')),
            ],
          },
          {
            id: 'mc15_u3_4',
            title: 'Unit 3 & 4: Structural Biology, Cryo-EM & Molecular Modeling',
            deepStudyFocus:
              "Protein/nucleic acid 3D architecture, membrane proteins. Structure determination: X-ray crystallography (Bragg's law, phase problem, electron density map), NMR (NOE distance restraints), TEM/SEM, Cryo-EM (vitrification, single-particle 3D reconstruction). Databases (PDB, NDB, UniProt), visualization (PyMOL, VMD), homology modeling (template selection, loop modeling, Ramachandran validation), protein-ligand docking, and MD simulations (force fields, energy minimization).",
            topics: topics('mc15_u3_4', [
              '3D architecture of soluble proteins, nucleic acids & membrane proteins',
              "X-ray crystallography: Bragg's law, phase problem & electron density maps",
              'Biomolecular NMR (NOE distance restraints) & TEM/SEM structural imaging',
              'Cryo-EM: sample vitrification & single-particle 3D reconstruction',
              'Structural repositories (PDB, NDB, UniProt) & PyMOL/VMD visualization',
              'Homology modeling (template selection, loop modeling, Ramachandran validation)',
              'Protein-ligand docking & Molecular Dynamics (MD) force fields / energy minimization',
            ]),
            resources: [
              res('mc15_r1', 'Lecture', 'X-Ray, NMR & Cryo-EM', yt('X-Ray Crystallography NMR Cryo-EM structural biology')),
              res('mc15_r2', 'Lecture', 'X-Ray vs Cryo-EM', yt('X-Ray Crystallography vs Cryo-EM')),
              res('mc15_r3', 'Article', 'Structural Proteomics (LibreTexts)', libreBio('Structural Proteomics')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc16',
        code: 'MC-16',
        title: 'Ecology and Evolution',
        credits: 5,
        category: 'Core',
        textbooks: [
          'M. Ridley, Evolution',
          'Futuyma & Kirkpatrick, Evolution',
          'C.J. Krebs, Ecology',
          'Begon, Howarth & Townsend, Essentials of Ecology',
          'Davies, Krebs & West, Behavioural Ecology',
        ],
        units: [
          {
            id: 'mc16_u1_4',
            title: 'Unit 1–4: Evolutionary Mechanisms, Adaptation & Speciation',
            deepStudyFocus:
              "Lamarckism, Darwin's natural selection, Neo-Darwinian modern synthesis. Fossilization, adaptive radiation, artificial selection. Population genetics: Hardy-Weinberg equilibrium, directional/stabilizing/disruptive selection, genetic drift (founder & bottleneck effects), sexual selection (handicap principle), coevolution. Species concepts (biological, phylogenetic), allopatric/sympatric/parapatric speciation, pre-/post-zygotic isolation, neutral theory (Kimura), molecular clocks, and mass extinctions.",
            topics: topics('mc16_u1_4', [
              "Evolutionary thought: Lamarckism, Darwin's natural selection & Neo-Darwinian modern synthesis",
              'Fossilization, adaptive radiation & artificial selection',
              'Selection modes (directional, stabilizing, disruptive) & Hardy-Weinberg drift (founder & bottleneck effects)',
              'Sexual selection (Zahavi handicap principle) & coevolution',
              'Species concepts (biological vs. phylogenetic) & allopatric/sympatric/parapatric speciation',
              'Pre-zygotic vs. post-zygotic reproductive isolation',
              "Kimura's neutral theory of molecular evolution, molecular clocks & mass extinctions",
            ]),
            resources: [
              res('mc16_r1', 'Article', 'Evolution of Populations (LibreTexts)', libreBio('Evolution of Populations')),
              res('mc16_r2', 'Article', 'Hardy-Weinberg (LibreTexts)', libreBio('Hardy-Weinberg')),
            ],
          },
          {
            id: 'mc16_u5_9',
            title: 'Unit 5–9: Population, Behavioural, Community & Applied Ecology',
            deepStudyFocus:
              "Survivorship curves (Type I, II, III), exponential (dN/dt = rN) vs. logistic growth (dN/dt = rN(1 − N/K)), r/K selection, Gause's competitive exclusion, Lotka-Volterra equations. Behavioral ecology: Hamilton's inclusive fitness (rB > C), foraging, mating systems, sampling methods. Community ecology: Shannon/Simpson diversity, ecotone/edge effect, primary/secondary succession, fundamental vs. realized niche, resource partitioning, Lindeman's 10% energy rule, biogeochemical cycles, Wildlife Protection Act (1972).",
            topics: topics('mc16_u5_9', [
              'Population ecology: Type I/II/III survivorship curves & exponential (dN/dt = rN) vs. logistic (dN/dt = rN(1 − N/K)) growth',
              "r/K life-history strategies, Gause's competitive exclusion & Lotka-Volterra predator-prey models",
              "Behavioral ecology: Hamilton's inclusive fitness (rB > C), optimal foraging & mating systems",
              'Ecological sampling methods & Shannon/Simpson biodiversity indices',
              'Community dynamics: ecotone/edge effect, primary/secondary succession & fundamental vs. realized niche',
              "Resource partitioning, Lindeman's 10% energy transfer law & biogeochemical cycles",
              'Applied conservation & Wildlife Protection Act (1972)',
            ]),
            resources: [
              res('mc16_r3', 'Lecture', "Shomu's Ecology CSIR NET", yt("Shomu's Biology Ecology CSIR NET")),
              res('mc16_r4', 'Article', 'Speciation & Ecology (LibreTexts)', libreBio('Speciation and Ecology')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc17',
        code: 'MC-17',
        title: 'Pharmaceutical Science and Drug Delivery',
        credits: 5,
        category: 'Core',
        textbooks: [
          'K.D. Tripathi, Essentials of Medical Pharmacology',
          'K.A. Connors, Pharmaceutical Analysis',
          'B. Razdan, Drug Design',
        ],
        units: [
          {
            id: 'mc17_u1_8',
            title: 'Unit 1–4 & 6–8: Drug Discovery, PK/PD & Targeted Drug Delivery',
            deepStudyFocus:
              "Lead discovery, Lipinski's Rule of 5, rational drug design (QSAR, structure-based enzyme/receptor targeting, allosteric modulators). Pharmacokinetics (ADME): 1- & 2-compartment open models, first-order elimination (t_1/2 = 0.693/k_e), AUC, bioavailability, Wagner-Nelson & Loo-Riegelman methods, Mean Residence Time. Pharmacodynamics: agonist/partial agonist/inverse agonist/competitive & noncompetitive antagonist, therapeutic index (LD_50/ED_50). Controlled & targeted delivery: diffusion/dissolution polymers, liposomes, niosomes, polymeric nanoparticles, and antibody-drug conjugates.",
            topics: topics('mc17_u1_8', [
              "Drug discovery pipeline & Lipinski's Rule of 5 drug-likeness",
              'Rational drug design: QSAR, structure-based enzyme/receptor targeting & allosteric modulators',
              'Pharmacokinetics (ADME): 1- & 2-compartment open models & first-order half-life (t_1/2 = 0.693/k_e)',
              'Bioavailability (AUC), Wagner-Nelson / Loo-Riegelman absorption & Mean Residence Time (MRT)',
              'Pharmacodynamics: full/partial/inverse agonists, competitive vs. noncompetitive antagonists & therapeutic index (LD_50/ED_50)',
              'Controlled release systems: diffusion & dissolution-controlled polymer matrices',
              'Targeted nanocarriers: liposomes, niosomes, polymeric nanoparticles & Antibody-Drug Conjugates (ADCs)',
            ]),
            resources: [
              res('mc17_r1', 'Lecture', 'Pharmacokinetics', yt('Pharmacokinetics ADME compartment model')),
              res('mc17_r2', 'Lecture', 'Targeted Drug Delivery', yt('Targeted Drug Delivery nanoparticles')),
              res('mc17_r3', 'Lecture', 'Liposome Drug Carriers', yt('Liposome Drug Carriers')),
              res('mc17_r4', 'Article', 'Pharmacogenomics (Medicine LibreTexts)', libreMed('Pharmacogenomics')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc18',
        code: 'MC-18',
        title: 'Genomics, Proteomics and Metabolomics',
        credits: 2,
        category: 'Core',
        textbooks: [
          'R. Twyman, Principles of Proteomics',
          'Pennington & Dunn, Proteomics from Protein Sequence to Function',
          'Barh et al., Omics',
          'Konopka & Crabbe, Compact Handbook - Computational Biology',
        ],
        units: [
          {
            id: 'mc18_u1_4',
            title: 'Unit 1–4: Genomics, Genome Evolution, Proteomics & Metabolomics',
            deepStudyFocus:
              'Prokaryotic vs. eukaryotic genome architecture, ARS/centromeres/telomeres, LINEs/SINEs, pseudogenes, organelle genomes, Human Genome Project, genome assembly/annotation. Proteomics: 2D-GE (IEF + SDS-PAGE), MALDI-TOF & ESI-MS/MS, peptide mass fingerprinting, shotgun proteomics, ICAT/iTRAQ quantification, yeast two-hybrid & TAP-tag interactomics, protein microarrays. Metabolomics: targeted vs. untargeted NMR/LC-MS profiling, metabolic flux analysis (MFA), and metabolic engineering.',
            topics: topics('mc18_u1_4', [
              'Prokaryotic vs. eukaryotic genome architecture (ARS, centromeres, telomeres, LINEs/SINEs, pseudogenes)',
              'Organelle genomes, Human Genome Project, de novo genome assembly & functional annotation',
              'Gel-based proteomics: 2D-GE (isoelectric focusing + SDS-PAGE)',
              'Mass spectrometry proteomics: MALDI-TOF, ESI-MS/MS, peptide mass fingerprinting & shotgun proteomics',
              'Quantitative proteomics (ICAT/iTRAQ), yeast two-hybrid, TAP-tag interactomics & protein microarrays',
              'Metabolomics: targeted vs. untargeted NMR/LC-MS profiling, Metabolic Flux Analysis (MFA) & metabolic engineering',
            ]),
            resources: [
              res('mc18_r1', 'Lecture', "Shomu's Proteomics", yt("Shomu's Biology Proteomics")),
              res('mc18_r2', 'Lecture', 'Mass Spectrometry', yt('MALDI TOF ESI Mass Spectrometry proteomics')),
              res('mc18_r3', 'Lecture', 'IIT Bombay Proteomics', yt('IIT Bombay Proteomics')),
              res('mc18_r4', 'Course', 'NPTEL Gel Proteomics', nptel('Gel Proteomics')),
              res('mc18_r5', 'Course', 'NPTEL Intro to Proteomics', nptel('Introduction to Proteomics')),
              res('mc18_r6', 'Article', 'Genomics & Proteomics (LibreTexts)', libreBio('Genomics and Proteomics')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc19',
        code: 'MC-19',
        title: 'Molecular Nanomachines',
        credits: 2,
        category: 'Core',
        textbooks: [
          'B. Alberts et al., Molecular Biology of the Cell (Motor Proteins)',
          'R. Phillips et al., Physical Biology of the Cell',
        ],
        units: [
          {
            id: 'mc19_m1_2',
            title: 'Module 1 & 2: Biological & Artificial Molecular Motors',
            deepStudyFocus:
              "Cytoskeletal motors: Myosin II/V (actin power stroke), Kinesin (plus-end hand-over-hand), Dynein (minus-end AAA+ ring). Nucleic acid motors: DNA/RNA polymerases, helicases, topoisomerases, ribosome translocation. Rotary motors: bacterial flagellar motor (H^+-driven stator/rotor) and F_0F_1-ATP synthase (Boyer's rotational catalysis α_3β_3γ). Artificial nanomachines: DNA origami tweezers, bipedal DNA walkers, DNA rotors, and synthetic rotaxane/catenane molecular switches.",
            topics: topics('mc19_m1_2', [
              'Actin-based myosin II & myosin V power-stroke mechanics',
              'Microtubule motors: Kinesin (plus-end hand-over-hand) & Dynein (minus-end AAA+ ring)',
              'Nucleic acid motors: DNA/RNA polymerases, helicases, topoisomerases & ribosome translocation',
              "Rotary nanomotors: bacterial H^+-driven flagellar motor & F_0F_1-ATP synthase (Boyer's α_3β_3γ catalysis)",
              'DNA nanotechnology: DNA origami tweezers, bipedal DNA walkers & DNA rotors',
              'Synthetic organic molecular switches: rotaxanes & catenanes',
            ]),
            resources: [
              res('mc19_r1', 'Lecture', 'Ron Vale Molecular Motors 1', yt('Ron Vale Molecular Motors 1')),
              res('mc19_r2', 'Lecture', 'Ron Vale Dynein Motility 2', yt('Ron Vale Dynein Motility 2')),
              res('mc19_r3', 'Animation', 'Kinesin, Dynein & Myosin', yt('Kinesin Dynein Myosin animation')),
              res('mc19_r4', 'Video', 'Nanoscale Engines', yt('Nanoscale Engines biological molecular motors')),
            ],
          },
        ],
        practicals: [],
      },
    ],
  },
  {
    semester: 8,
    label: 'Semester 8',
    focusSummary: 'Developmental Biology, Emerging Trends, Grand Viva & Major Electives',
    courses: [
      {
        id: 'mc20',
        code: 'MC-20',
        title: 'Developmental Biology',
        credits: 4,
        category: 'Core',
        textbooks: [
          'S.F. Gilbert, Developmental Biology (10th ed.)',
          'L. Wolpert et al., Principles of Development (5th ed.)',
          'J.M.W. Slack, Essential Developmental Biology (3rd ed.)',
        ],
        units: [
          {
            id: 'mc20_m1',
            title: 'Module 1 (Unit 1–3): Potency, Gametogenesis, Fertilization & Early Cleavage',
            deepStudyFocus:
              'Totipotency/pluripotency/multipotency, autonomous vs. conditional specification, morphogen gradients (French flag model), embryonic induction & competence. Spermatogenesis & oogenesis, sperm-egg recognition (bindin/resact in sea urchin; ZP3/Izumo-Juno in mammals), fast (depolarization) & slow (cortical granule) blocks to polyspermy. Holoblastic vs. meroblastic cleavage, blastulation, gastrulation movements (invagination, involution, ingression, epiboly), germ layer derivatives.',
            topics: topics('mc20_m1', [
              'Cellular potency (totipotent, pluripotent, multipotent) & autonomous vs. conditional specification',
              'Morphogen gradients (Wolpert French Flag model), embryonic induction & competence',
              'Gametogenesis: spermatogenesis & oogenesis',
              'Fertilization: sea urchin bindin/resact & mammalian ZP3/Izumo-Juno recognition',
              'Polyspermy prevention: fast electrical depolarization vs. slow cortical granule reaction',
              'Cleavage patterns (holoblastic vs. meroblastic) & blastulation',
              'Gastrulation movements (invagination, involution, ingression, epiboly) & germ layer derivatives',
            ]),
            resources: [
              res('mc20_r1', 'Lecture', 'Developmental Biology Concepts', yt('Developmental Biology Concepts Gilbert')),
              res('mc20_r2', 'Lecture', "Shomu's Gametogenesis", yt("Shomu's Biology Gametogenesis")),
              res('mc20_r3', 'Lecture', 'Bansal Fertilization', yt('Bansal Biology Fertilization developmental biology')),
              res('mc20_r4', 'Article', 'Gametes & Cleavage (LibreTexts)', libreBio('Gametes and Cleavage')),
            ],
          },
          {
            id: 'mc20_m2',
            title: 'Module 2 (Unit 1–3): Morphogenesis, Plant Development & Aging',
            deepStudyFocus:
              'Drosophila A-P (Bicoid/Nanos, gap, pair-rule, segment polarity, Hox homeotic genes) & D-V (Dorsal/Toll) axis patterning; amphibian Spemann-Mangold organizer; C. elegans vulva (lin-3/EGF & Notch lateral inhibition); vertebrate eye lens induction & tetrapod limb development (AER/FGF, ZPA/Shh). Plant ovule/embryo sac, double fertilization, ABC floral model, seed/fruit maturation. Programmed cell death & cellular senescence (telomere shortening, Hayflick limit).',
            topics: topics('mc20_m2', [
              'Drosophila A-P patterning (Bicoid/Nanos, gap, pair-rule, segment polarity & Hox homeotic genes)',
              'Drosophila D-V axis specification (Dorsal/Toll signaling) & amphibian Spemann-Mangold organizer',
              'C. elegans vulval induction (lin-3/EGF & Notch lateral inhibition)',
              'Vertebrate eye lens induction & tetrapod limb patterning (AER/FGF, ZPA/Shh)',
              'Plant reproduction: ovule/embryo sac, double fertilization & ABC model of floral organ identity',
              'Seed/fruit maturation, programmed cell death & cellular senescence (telomere shortening, Hayflick limit)',
            ]),
            resources: [
              res('mc20_r5', 'Lecture', "Shomu's Drosophila Development", yt("Shomu's Biology Drosophila Development")),
              res('mc20_r6', 'Lecture', 'Bansal Hox Genes', yt('Bansal Biology Hox Genes')),
              res('mc20_r7', 'Lecture', 'Bansal Limb Development', yt('Bansal Biology Limb Development')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc21',
        code: 'MC-21',
        title: 'Emerging Techniques and Trends in Biotechnology',
        credits: 2,
        category: 'Core',
        textbooks: [
          'I.D. Campbell, Biophysical Techniques',
          'Serdyuk, Zaccai & Zaccai, Methods in Molecular Biophysics',
          'Phillips, Kondev & Theriot, Physical Biology of the Cell',
        ],
        units: [
          {
            id: 'mc21_u1_8',
            title: 'Unit 1–8: Confocal/Multiphoton Microscopy, FT-ICR/Orbitrap MS, Systems Biology, CRISPR, Nanobodies & Tumor Immunology',
            deepStudyFocus:
              'Confocal pinhole optical sectioning, PSF, SNR, two-photon microscopy, FLIM/FRET/FCS. High-resolution MS (FT-ICR, Orbitrap, nano LC-MS/MS, phosphoproteomics, imaging MS). Systems biology network modeling & multi-omics integration. CRISPR-Cas9/Cas12/base editing therapeutics. Camelid VHH nanobodies & phage display. Enzyme biosensors & catalytic antibodies (abzymes/ribozymes). Tumor immune surveillance, T-reg suppression, biomarkers, and CAR-T/cancer vaccines.',
            topics: topics('mc21_u1_8', [
              'Confocal laser scanning microscopy (pinhole optical sectioning, PSF, SNR) & two-photon microscopy',
              'Advanced fluorescence imaging: FLIM, FRET & Fluorescence Correlation Spectroscopy (FCS)',
              'High-resolution mass spectrometry: FT-ICR, Orbitrap, nano LC-MS/MS, phosphoproteomics & imaging MS',
              'Systems biology network modeling & multi-omics data integration',
              'Next-gen genome engineering: CRISPR-Cas9, Cas12 & base editing therapeutics',
              'Camelid VHH nanobodies & phage display antibody libraries',
              'Enzyme biosensors & catalytic biopolymers (abzymes & ribozymes)',
              'Tumor immune surveillance, T-reg suppression, cancer biomarkers, CAR-T cells & cancer vaccines',
            ]),
            resources: [
              res('mc21_r1', 'Lecture', 'CRISPR-Cas9 Genome Editing', yt('CRISPR Cas9 Genome Editing base editing')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'mc22',
        code: 'MC-22',
        title: 'Biotechnology Epilogue — Grand Viva',
        credits: 2,
        category: 'Core',
        textbooks: ['Comprehensive Cross-Semester Reference Notes (Semesters 1–8)'],
        units: [
          {
            id: 'mc22_u1_10',
            title: 'Unit 1–10: Comprehensive Viva Synthesis',
            deepStudyFocus:
              'Rapid cross-semester review of Biomolecules & Metabolism, Cell Biology, Microbial Diversity, Central Dogma, Disease & Immunity, rDNA Technology, Biophysical Instrumentation, Biostatistics/Bioinformatics, Developmental Biology, and Applied Pharma/Agri-Biotech.',
            topics: topics('mc22_u1_10', [
              'Viva Unit 1: Biomolecules, Buffers & Metabolic Bioenergetics (MC-1, MC-3)',
              'Viva Unit 2: Cell Architecture, Organelles & Cell Signalling (MC-4)',
              'Viva Unit 3: Microbial Structure, Staining & Diversity (MC-2, NM-1, NM-6)',
              'Viva Unit 4: Central Dogma — Replication, Transcription & Translation (MC-5)',
              'Viva Unit 5: Mammalian/Plant Physiology & Developmental Biology (MC-6, MC-20)',
              'Viva Unit 6: Immunology, Vaccines & Infectious Diseases (MC-7, MC-13)',
              'Viva Unit 7: Classical & Molecular Genetics (MC-8)',
              'Viva Unit 8: Biophysical Instrumentation, Spectroscopy & Chromatography (MC-9)',
              'Viva Unit 9: Recombinant DNA, CRISPR & Bioprocess Engineering (MC-10, MC-11, MC-14)',
              'Viva Unit 10: Biostatistics, Bioinformatics, Data Science & Pharma/Omics (MC-12, MC-15, MC-17, MC-18)',
            ]),
            resources: [
              res('mc22_r1', 'Article', 'Biotechnology Synthesis Reference (LibreTexts)', libreBio('Biotechnology')),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'nm6',
        code: 'NM-6',
        title: 'Microbial Diversity and Metabolism',
        credits: 2,
        category: 'Non-Major',
        textbooks: [
          'R. Stanier, General Microbiology',
          'Brock Biology of Microorganisms',
          "Willey, Prescott's Microbiology",
          'Tortora, Microbiology',
        ],
        units: [
          {
            id: 'nm6_u1_8',
            title: 'Unit 1–8: Archaea, Extremophiles, Photosynthetic/Chemoautotrophic Bacteria, Actinomycetes & Eukaryotic Microbes',
            deepStudyFocus:
              'Archaea (ether-linked branched isoprenoids, pseudopeptidoglycan): methanogens, halophiles (bacteriorhodopsin), thermoacidophiles (Sulfolobus). Extremophiles (thermophilic, psychrophilic, barophilic, radiorasistant). Photosynthetic bacteria: cyanobacteria (oxygenic, heterocyst N_2 fixation), purple & green sulfur/non-sulfur bacteria (anoxygenic). Chemoautotrophs: nitrifiers (Nitrosomonas, Nitrobacter), sulfur/iron oxidizers, methanotrophs. Gram-negatives (Pseudomonas, Rhizobium, Azotobacter, Spirochetes, Chlamydias), Mollicutes (wall-less Mycoplasma), gliding myxobacteria, filamentous Streptomyces actinomycetes, and protozoa/algae/fungi.',
            topics: topics('nm6_u1_8', [
              'Archaeal cell biology: ether-linked branched isoprenoid lipids & pseudopeptidoglycan',
              'Archaeal groups: methanogens, halophiles (bacteriorhodopsin) & thermoacidophiles (Sulfolobus)',
              'Extremophiles: thermophilic, psychrophilic, barophilic & radiotolerant microbes',
              'Photosynthetic bacteria: oxygenic cyanobacteria (heterocyst N_2 fixation) vs. purple/green anoxygenic bacteria',
              'Chemoautotrophs: nitrifiers (Nitrosomonas, Nitrobacter), sulfur/iron oxidizers & methanotrophs',
              'Gram-negative diversity: Pseudomonas, Rhizobium, Azotobacter, Spirochetes & obligate intracellular Chlamydias',
              'Specialized bacteria: wall-less Mollicutes (Mycoplasma), gliding myxobacteria & Streptomyces actinomycetes',
              'Eukaryotic microbial diversity: protozoa, microalgae & fungi',
            ]),
            resources: [
              res('nm6_r1', 'Article', 'Archaea Diversity (LibreTexts)', libreBio('Archaea Diversity')),
              res('nm6_r2', 'Article', 'Archaea Structure & Metabolism (LibreTexts)', libreBio('Archaea Structure and Metabolism')),
              res('nm6_r3', 'Book', 'OpenStax Microbiology (Ch. 4 & 5)', 'https://openstax.org/books/microbiology/pages/4-introduction'),
            ],
          },
        ],
        practicals: [],
      },
      {
        id: 'me_courses',
        code: 'ME',
        title: 'Major Electives (12 Credits)',
        credits: 12,
        category: 'Major Elective',
        textbooks: [
          'C.R. Kothari, Research Methodology',
          'DBT/BIRAC & CDSCO Regulatory Guidelines',
        ],
        units: [
          {
            id: 'me_research',
            title: 'Research Design & Communication (Mandatory, 4 Cr) OR ME Project (12 Cr)',
            deepStudyFocus:
              'Deductive vs. inductive reasoning, hypothesis formulation, exploratory/descriptive/experimental design, validity & reliability, probability sampling (random, stratified), univariate/bivariate analysis, IMRaD paper writing, impact factors, Zotero/Mendeley, LaTeX, and plagiarism ethics.',
            topics: topics('me_research', [
              'Scientific reasoning: deductive vs. inductive logic & hypothesis formulation',
              'Study designs: exploratory, descriptive & experimental controls; validity & reliability',
              'Probability sampling methods (simple random, stratified) & univariate/bivariate analysis',
              'Scientific communication: IMRaD manuscript structure & journal impact factors',
              'Reference managers (Zotero/Mendeley), LaTeX typesetting & plagiarism/publication ethics',
            ]),
            resources: [
              res('me_r1', 'Lecture', 'PW Hypothesis Testing', yt('PW Hypothesis Testing research methodology')),
              res('me_r2', 'Lecture', 'Research Hypothesis', yt('Research Hypothesis formulation IMRaD')),
            ],
          },
          {
            id: 'me_electives',
            title: 'Optional Electives (Any 2, 4 Cr each): Bioentrepreneurship / Pharmacovigilance / Molecular Diagnostics / Biosafety & Public Health',
            deepStudyFocus:
              'Bioentrepreneurship: DBT/BIRAC/MSME/Startup India, CDSCO/GLP/GMP/NBA compliance, biopesticides & nutraceuticals. Pharmacovigilance: WHO/PvPI, ADRs, MedDRA coding, ICH-GCP, Schedule Y. Molecular Diagnostics: qPCR, NGS, ELISA/Luminex, infectious & oncology biomarkers, QC/QA. Biosafety & Public Health: BSL-1 to 4 containment, outbreak surveillance, AMR control, PPE & biohazard waste disposal.',
            topics: topics('me_electives', [
              'Bioentrepreneurship: DBT/BIRAC/MSME/Startup India funding & CDSCO/GLP/GMP/NBA compliance',
              'Bioentrepreneurship products: biopesticides, biofertilizers & nutraceutical commercialization',
              'Pharmacovigilance: WHO/PvPI reporting, Adverse Drug Reactions (ADRs), MedDRA coding, ICH-GCP & Schedule Y',
              'Molecular Diagnostics: qPCR, NGS, ELISA/Luminex, infectious & oncology biomarkers & lab QC/QA',
              'Biosafety & Public Health: BSL-1 to BSL-4 containment, outbreak surveillance, AMR control, PPE & biohazard disposal',
            ]),
            resources: [
              res('me_r3', 'Lecture', 'PCR & RT-qPCR', yt('PCR and RT-qPCR molecular diagnostics')),
              res('me_r4', 'Animation', 'ELISA', yt('ELISA animation mechanism')),
              res('me_r5', 'Article', 'Western Blot (Microbe Notes)', microbe('Western Blot')),
              res('me_r6', 'Article', 'RT-qPCR (LibreTexts)', libreBio('RT-qPCR')),
              res('me_r7', 'Article', 'Biosafety Levels BSL 1-4', microbe('Biosafety Levels BSL 1 4')),
              res('me_r8', 'Article', 'Lab Biosafety (LibreTexts)', libreBio('Lab Biosafety')),
            ],
          },
        ],
        practicals: [],
      },
    ],
  },
];
