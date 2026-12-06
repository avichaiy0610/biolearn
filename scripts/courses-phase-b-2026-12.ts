/**
 * Other universities, phase B (2026-12-06): elective courses (kind "elective"), starting with HUJI track 4010.
 * Plans live in content/course-plans (huji-electives.ts). Year 3 = "years 2–3" electives.
 *
 *   npx tsx scripts/courses-phase-b-2026-12.ts --dry-run
 *   npx tsx scripts/courses-phase-b-2026-12.ts
 *   npx tsx scripts/courses-phase-b-2026-12.ts --rollback .backups/courses-phase-b-<ts>.json
 */
import "dotenv/config";
import { createClient, type InStatement } from "@libsql/client";
import fs from "fs";
import path from "path";

const db = createClient({ url: process.env.DATABASE_URL ?? "", authToken: process.env.DATABASE_AUTH_TOKEN });
const NOW = new Date().toISOString();
type Sem = "A" | "B" | "Y";
type C = { slug: string; university: string; nameHe: string; nameEn: string; year: number; semester: Sem; descHe: string; descEn: string };

const huji = (slug: string, nameHe: string, nameEn: string, semester: Sem, descHe: string, descEn: string): C =>
  ({ slug, university: "huji", nameHe, nameEn, year: 3, semester, descHe, descEn });
const tau = (slug: string, nameHe: string, nameEn: string, semester: Sem, descHe: string, descEn: string): C =>
  ({ slug, university: "tau", nameHe, nameEn, year: 3, semester, descHe, descEn });
const biu = (slug: string, nameHe: string, nameEn: string, semester: Sem, descHe: string, descEn: string): C =>
  ({ slug, university: "biu", nameHe, nameEn, year: 3, semester, descHe, descEn });
const bgu = (slug: string, nameHe: string, nameEn: string, year: number, semester: Sem, descHe: string, descEn: string): C =>
  ({ slug, university: "bgu", nameHe, nameEn, year, semester, descHe, descEn });

export const NEW: C[] = [
  huji("huji-human-genetics", "תורשת האדם", "Human Heredity", "A", "גנום האדם, אברציות כרומוזומליות, מיפוי ואבחון של מחלות גנטיות, מוטציות דינמיות, החתמה, מחלות מיטוכונדריאליות וריפוי גנטי.", "The human genome, chromosomal aberrations, mapping and diagnosis of genetic disease, dynamic mutations, imprinting, mitochondrial disease and gene therapy."),
  huji("huji-microbial-ecology", "אקולוגיה מיקרוביאלית", "Microbial Ecology", "B", "איך חוקרים חברות חיידקים, תהליכים ומחזורי חומרים, סביבות מיקרוביאליות ואבולוציה מיקרוביאלית.", "Studying microbial communities, microbial processes and element cycles, microbial habitats and microbial evolution."),
  huji("huji-animal-behavior", "התנהגות בעלי-חיים", "Animal Behavior", "A", "גנים, עצבים והורמונים בהתנהגות, למידה, שעונים, ניווט, חיפוש מזון, רבייה, תקשורת והתנהגות חברתית.", "Genes, nerves and hormones in behavior; learning, clocks, navigation, foraging, reproduction, communication and social behavior."),
  huji("huji-neural-behavior", "מנגנונים עצביים בהתנהגות של בעלי חיים", "Neural Mechanisms of Animal Behavior", "A", "נוירואתולוגיה: רשתות מוטוריות, שמיעה, ריח, חוש חשמלי, ראייה, קידוד עצבי, התמצאות במרחב וחישוביות עצבית.", "Neuroethology: motor networks, hearing, olfaction, electroreception, vision, neural coding, spatial navigation and neural computation."),
  huji("huji-plant-development", "מבט חטוף לעולם מופלא: התפתחות צמחים", "Plant Development", "B", "התפתחות העלה, מריסטמות, השעון והמעבר לפריחה, ומוות תאי מכוון בצמחים.", "Leaf development, meristems, the clock and the transition to flowering, and programmed cell death in plants."),
  huji("huji-clocks", "שעונים ביולוגיים", "Biological Clocks", "B", "שעוני יממה ממולקולה ועד התנהגות — בחיידקים, בצמחים וביונקים — ומקצבים עונתיים.", "Circadian clocks from molecules to behavior — in bacteria, plants and mammals — and seasonal rhythms."),
  huji("huji-biostat-adv", "ביוסטטיסטיקה מתקדמת", "Advanced Biostatistics", "A", "אומדנים ו-bootstrap, ANOVA, מבחנים מדורגים, השוואות מרובות, פרמוטציות, PCA וסיווג.", "Estimators and bootstrap, ANOVA, rank tests, multiple comparisons, permutations, PCA and classification."),
  huji("huji-cancer", "ביולוגיה של הסרטן", "Cancer Biology", "A", "אונקוגנים ומדכאי גידול, מחזור התא ואפופטוזיס, איתות, סביבת הגידול, גרורות, חיסון, גנומיקה ואפיגנטיקה של סרטן.", "Oncogenes and tumor suppressors, the cell cycle and apoptosis, signaling, the tumor microenvironment, metastasis, immunity, cancer genomics and epigenetics."),
  huji("huji-microscopy", "מיקרוסקופיה למדעי החיים", "Microscopy for Life Sciences", "A", "עקרונות אופטיים, מיקרוסקופיית אור ופלואורסצנציה, ניתוח תמונה ומיקרוסקופיית אלקטרונים.", "Optical principles, light and fluorescence microscopy, image analysis and electron microscopy."),
  huji("huji-pathogen-cell", "ביולוגיה תאית של חיידקים גורמי מחלות", "Cell Biology of Bacterial Pathogens", "B", "הממשק בין חיידק לתא מארח: היצמדות, הפרשת אפקטורים, חטיפת ממברנות ושלד התא, רעלנים ותגובת המארח.", "The pathogen–host cell interface: adhesion, effector secretion, hijacking of membranes and the cytoskeleton, toxins and the host response."),
  huji("huji-ncrna", "הביולוגיה של רנ\"א לא-מקודד", "The Biology of Non-coding RNA", "A", "מבנה RNA, טלומראז, RNAi, miRNA, piRNA, RNA בחיידקים, שחבור, שינויים ועריכה, lncRNA ועולם ה-RNA.", "RNA structure, telomerase, RNAi, miRNA, piRNA, bacterial RNA, splicing, modifications and editing, lncRNA and the RNA world."),
  huji("huji-r-stats", "סטטיסטיקה מעשית באמצעות R", "Practical Statistics with R", "B", "עבודה ב-R: מבחנים, מודלים ליניאריים, מבחנים מרובים, סימולציות, ביטוי גנים, קיבוץ וסיווג.", "Working in R: tests, linear models, multiple testing, simulations, gene expression, clustering and classification."),
  huji("huji-animal-evolution", "אבולוציה של עולם החי", "Evolution of the Animal Kingdom", "B", "מהפרה-קמבריון ועד הפלייסטוקן: הפיצוץ הקמברי, המעבר ליבשה והקבוצות המודרניות — וכלי המחקר האבולוציוני.", "From the Precambrian to the Pleistocene: the Cambrian explosion, the move to land and the modern groups — and the tools of evolutionary research."),
  huji("huji-evo-devo", "אבולוציה והתפתחות (evo-devo)", "Evolution and Development (evo-devo)", "B", "איך שינויים בהתפתחות העוברית יוצרים מבני גוף חדשים.", "How changes in embryonic development create new body plans."),
  huji("huji-energy-organelles", "ביולוגיה של אברוני האנרגיה בתא", "Biology of the Energy Organelles", "B", "כלורופלסטים ומיטוכונדריות: אבולוציה, ביוגנזה, העברת אלקטרונים, ביטוי הגנום האברוני ודו-שיח עם הגרעין.", "Chloroplasts and mitochondria: evolution, biogenesis, electron transport, organellar gene expression and cross-talk with the nucleus."),
  huji("huji-phage-engineering", "הנדסה גנטית של חיידקים ובקטריופאג'ים", "Genetic Engineering of Bacteria and Phages", "B", "שיבוט, יצירת מוטנטים, אנליזה גנטית ומניפולציה גנומית בפרוקריוטים.", "Cloning, mutant generation, genetic analysis and genome manipulation in prokaryotes."),
  huji("huji-protein-design", "תכנון ואבולוציה של חלבונים", "Protein Design and Evolution", "B", "תכנון חלבונים חישובי וניסויי ואבולוציה מכוונת.", "Computational and experimental protein design and directed evolution."),
  huji("huji-iron", "הברזל כמתכת החיים בבריאות ובחולי", "Iron in Health and Disease", "A", "הכימיה והביולוגיה של הברזל, הומאוסטזיס של ברזל ומחלות הקשורות לברזל.", "The chemistry and biology of iron, iron homeostasis and iron-related disease."),
  // BGU, catalog תשפ"ו tables 3 and 5 (plans in bgu-electives.ts); year = the catalog's recommended year
  bgu("bgu-birds", "אקולוגיה של עופות", "Avian Ecology", 3, "B", "טקסונומיה ואבולוציה של העופות, אקולוגיה התנהגותית, רבייה, אוכלוסיות, נדידה, מקרואקולוגיה ושמירת טבע.", "Bird taxonomy and evolution, behavioral ecology, breeding, populations, migration, macroecology and conservation."),
  bgu("bgu-behavioral-ecology", "מבוא לאקולוגיה התנהגותית", "Introduction to Behavioral Ecology", 2, "B", "הנושאים המרכזיים של האקולוגיה ההתנהגותית והשיטה ההשוואתית, עם דוגמאות ממשפחת הסוסיים.", "The main topics of behavioral ecology and the comparative method, with examples from the horse family."),
  bgu("bgu-mobile-dna", "דנ\"א נייד", "Mobile DNA", 3, "B", "סוגי האלמנטים הניידים בגנום, מנגנוני התנועה שלהם ותפקידם המיידי והאבולוציוני.", "Types of mobile genetic elements, their mechanisms of movement and their immediate and evolutionary roles."),
  bgu("bgu-gene-regulation", "גנטיקה ובקרת ביטוי גנים", "Functional Genomics and Gene Regulation", 3, "B", "אלמנטים רגולטוריים, כרומטין ומבנה הגרעין, מתילציה, RNA לא מקודד, רשתות בקרה ומחלות.", "Regulatory elements, chromatin and nuclear architecture, methylation, non-coding RNA, regulatory networks and disease."),
  bgu("bgu-proteins-enzymes", "חלבונים ואנזימים: מבנה ותפקוד", "Proteins and Enzymes: Structure and Function", 2, "B", "מבנה חלבונים, ניבוי מבנה, קיפול, מבנה רבעוני וקינטיקה אנזימטית.", "Protein structure, structure prediction, folding, quaternary structure and enzyme kinetics."),
  bgu("bgu-applied-biochem", "ביוכימיה יישומית למחקר ותעשייה", "Applied Biochemistry for Research and Industry", 3, "B", "מאגרי חלבונים, מבנה אטומי, מערכות ביטוי, ניקוי חלבונים, נוגדנים, התאמת חלבונים לתעשייה ואפיון אינטראקציות.", "Protein databases, atomic models, expression systems, purification, antibodies, protein engineering for industry and interaction analysis."),
  bgu("bgu-psychopharmacology", "פסיכופרמקולוגיה", "Psychopharmacology", 3, "B", "יסודות הפרמקולוגיה, המוליכים העצביים העיקריים ומנגנון הפעולה של תרופות פסיכיאטריות.", "Principles of pharmacology, the main neurotransmitters and how psychiatric drugs act."),
  bgu("bgu-neural-networks", "מבוא לרשתות נוירונים", "Introduction to Neural Networks", 3, "B", "חישוביות עצבית ולמידה: מודל Hopfield, רשתות מרובות שכבות, backpropagation וקידוד עצבי.", "Neural computation and learning: the Hopfield model, multilayer networks, backpropagation and neural coding."),
  bgu("bgu-bacterial-genetics", "גנטיקה של חיידקים", "Bacterial Genetics", 2, "B", "מוטציות בחיידקים, העברת גנים, מיפוי, פאגים, פלסמידים, אופרונים ויסודות ההנדסה הגנטית.", "Bacterial mutations, gene transfer, mapping, phages, plasmids, operons and the basics of genetic engineering."),
  bgu("bgu-microbial-ecology", "אקולוגיה מיקרוביאלית: תיאוריה ושאלות עדכניות", "Microbial Ecology: Theory and Current Questions", 3, "B", "מין ונישה בעולם המיקרוביאלי, יחסי גומלין בין מיקרואורגניזמים וסימביוזה עם מאכסנים.", "Species and niche in microbes, microbial interactions and symbiosis with hosts."),
  bgu("bgu-microbial-ecology-comp", "אקולוגיה מיקרוביאלית חישובית", "Computational Microbial Ecology", 3, "B", "כלים ביואינפורמטיים לניתוח קהילות מיקרוביאליות: QIIME, עצים, השוואת גנומים, הורדת ממדים ורשתות.", "Bioinformatic tools for microbial communities: QIIME, trees, genome comparison, dimensionality reduction and networks."),
  bgu("bgu-cell-b", "התא ב'", "The Cell B", 2, "B", "ביולוגיה של התא עם דגש על האדם: תיקון DNA, הזדקנות, מטבוליזם וסרטן ובקרת מחזור התא.", "Cell biology with a human focus: DNA repair, aging, metabolism and cancer, and cell-cycle control."),
  bgu("bgu-immunology", "אימונולוגיה", "Immunology", 3, "B", "נוגדנים, משלים, הבסיס התאי לתגובה החיסונית, חיסון במחלות מדבקות, סבילות והשתלות.", "Antibodies, complement, the cellular basis of immunity, immunity to infection, tolerance and transplantation."),
  bgu("bgu-endo-development", "אנדוקרינולוגיה והתפתחות עוברית", "Endocrinology and Embryonic Development", 2, "B", "מהו הורמון, אנדוקרינולוגיה השוואתית, קולטנים ושליחים שניים, אבולוציה של הורמונים וסוכרת.", "What a hormone is, comparative endocrinology, receptors and second messengers, hormone evolution and diabetes."),
  bgu("bgu-spatial-ecology", "אקולוגיה מרחבית", "Spatial Ecology", 3, "B", "ביוגיאוגרפיה של איים, מטה-אוכלוסיות, מקור-בור, מטה-קהילות ומנגנוני הכחדה.", "Island biogeography, metapopulations, source–sink dynamics, metacommunities and extinction."),
  bgu("bgu-sensorimotor", "נוירופיזיולוגיה של מערכות סנסומוטוריות", "Neurophysiology of Sensorimotor Systems", 3, "B", "התמרה חושית, עיבוד מידע במערכת העצבים המרכזית, מערכות מוטוריות ובקרת התנהגות בסיסית.", "Sensory transduction, central processing, motor systems and the control of basic behavior."),
  bgu("bgu-epidemic-viruses", "עולם קטן, מגפות גדולות: נגיפים מחוללי מגפות", "Small World, Big Epidemics: Pandemic Viruses", 3, "A", "ביטוי הגנים של HIV, חביון והתמדה של הנגיף וכלים חדשים לסילוק ההדבקה.", "HIV gene expression, viral latency and persistence, and new tools for eliminating infection."),
  // TAU, faculty elective lists (years 2–3) with a syllabus for 2025–2027 (plans in tau-electives.ts)
  tau("tau-mol-evolution", "אבולוציה מולקולרית", "Molecular Evolution", "A", "עצים פילוגנטיים מרצפי DNA, האבולוציה של גנים וגנומים וניתוח כמותי של רצפים.", "Phylogenetic trees from DNA sequences, the evolution of genes and genomes and quantitative sequence analysis."),
  tau("tau-plant-pathogen", "אינטראקציות צמח-מיקרוב", "Plant–Microbe Interactions", "A", "זיהוי, תקשורת והגנה בין צמחים למיקרואורגניזמים, מהתא ועד האקולוגיה, ויישומים בחקלאות.", "Recognition, signaling and defense between plants and microbes, from cell to ecology, and agricultural applications."),
  tau("tau-cell-signaling", "איתותים מולקולריים", "Molecular Signaling", "A", "העברת אותות בתוך התא שמבקרת חלוקה, התמיינות ומוות תאי.", "Intracellular signaling that controls division, differentiation and cell death."),
  tau("tau-infectious", "ביולוגיה מולקולרית של מחלות מדבקות ממקור חיידקי", "Molecular Biology of Bacterial Infectious Diseases", "A", "איך חיידקים פתוגניים משתלטים על תאי המאכסן: חדירה, הישרדות ושכפול, ושיטות לזיהוי גורמי פתוגניות.", "How pathogenic bacteria manipulate host cells: invasion, survival and replication, and methods to find virulence factors."),
  tau("tau-endocrine", "בקרה אנדוקרינית", "Endocrine Control", "A", "בקרה אנדוקרינית ונוירו-אנדוקרינית בחולייתנים: רבייה, גדילה, סטרס, השעון הביולוגי ומטבוליזם.", "Endocrine and neuroendocrine control in vertebrates: reproduction, growth, stress, the biological clock and metabolism."),
  tau("tau-microbial-genetics", "גנטיקה של מיקרואורגניזמים ובקרת הביטוי הגנטי", "Microbial Genetics and Gene Regulation", "A", "גנומיקה ומטא-גנומיקה של חיידקים, אלמנטים ניידים, פאגים ומערכות הגנה כמו CRISPR.", "Bacterial genomics and metagenomics, mobile elements, phages and defense systems such as CRISPR."),
  tau("tau-developmental", "ביולוגיה התפתחותית", "Developmental Biology", "A", "התפתחות מוקדמת בחסרי חוליות ובחולייתנים, התפתחות מערכת העצבים, אורגנוגנזה ורגנרציה.", "Early development in invertebrates and vertebrates, nervous-system development, organogenesis and regeneration."),
  tau("tau-animal-behavior", "התנהגות בעלי חיים", "Animal Behavior", "A", "התפתחות, תקשורת, למידה, חיפוש מזון, הימנעות מטריפה, ברירה זוויגית וטיפול הורי.", "Development, communication, learning, foraging, predator avoidance, sexual selection and parental care."),
  tau("tau-vertebrates", "חולייתנים: אנטומיה ואבולוציה", "Vertebrates: Anatomy and Evolution", "A", "קבוצות החולייתנים, אנטומיה משווה של מערכות הגוף והשלד, ומורפולוגיה תפקודית.", "The vertebrate groups, comparative anatomy of body systems and skeleton, and functional morphology."),
  tau("tau-brain-imaging", "מיפוי המוח ודימות מוחי", "Brain Mapping and Imaging", "A", "הבסיס הפיזיקלי של MRI, fMRI, מיפוי אנטומי, דיפוזיה, קונקטומים וגמישות מוחית.", "The physics of MRI, fMRI, anatomical mapping, diffusion, connectomes and brain plasticity."),
  tau("tau-viruses", "וירוסים ומגפות בעידן המודרני", "Viruses and Epidemics in the Modern Era", "A", "איך נגיפים גורמים למחלה, אבולוציה של נגיפים ומגפות כמו HIV, שפעת וקורונה.", "How viruses cause disease, viral evolution and epidemics such as HIV, influenza and coronavirus."),
  tau("tau-human-evolution", "עדות המאובנים לאבולוציה של האדם", "The Fossil Evidence for Human Evolution", "A", "מאובני האדם וקרוביו: אוסטרלופיתקים, Homo erectus, נאנדרטלים והאדם המודרני.", "Human fossils and relatives: australopiths, Homo erectus, Neanderthals and modern humans."),
  tau("tau-fauna-birds-amphibians", "פאוניסטיקה של עופות ודו-חיים", "Faunistics of Birds and Amphibians", "Y", "זואוגאוגרפיה של ישראל, דו-חיים וביולוגיה של עופות: תעופה, רבייה, תזונה ונדידה; כולל סיורים.", "Zoogeography of Israel, amphibians and bird biology: flight, breeding, feeding and migration; with field trips."),
  tau("tau-animal-cognition", "קוגניציה בבעלי חיים", "Animal Cognition", "A", "תיאוריית התודעה, שימוש בכלים, ניווט, ספירה, רגשות, תכנון ותרבות בבעלי חיים.", "Theory of mind, tool use, navigation, numerosity, emotions, planning and culture in animals."),
  tau("tau-immunology", "אימונולוגיה כללית", "General Immunology", "B", "איברי החיסון, ציטוקינים, נוגדנים, MHC, תאי T ו-B, רגישות יתר, אוטואימוניות, השתלות וחיסונים.", "Immune organs, cytokines, antibodies, MHC, T and B cells, hypersensitivity, autoimmunity, transplantation and vaccines."),
  tau("tau-invertebrates", "חסרי חוליות למתקדמים", "Advanced Invertebrates", "B", "קבוצות נבחרות של חסרי חוליות: מבנה, תפקוד, פילוגנזה וחשיבות במחקר; קורס מעבדה.", "Selected invertebrate groups: structure, function, phylogeny and research importance; a lab course."),
  tau("tau-neuroinflammation", "מעורבות תהליכים דלקתיים במחלות ניווניות של המוח", "Inflammation in Neurodegenerative Disease", "B", "תאי גליה, מחסום דם-מוח, תאי חיסון במוח ותפקיד הדלקת במחלות ניווניות.", "Glia, the blood–brain barrier, immune cells in the brain and the role of inflammation in neurodegeneration."),
  tau("tau-insects", "עולם החרקים", "The World of Insects", "B", "סדרות החרקים: מגוון, מורפולוגיה, התנהגות, אבולוציה וחשיבות אקולוגית; כולל מעבדות וסיורים.", "Insect orders: diversity, morphology, behavior, evolution and ecological importance; with labs and field trips."),
  tau("tau-inflammation", "פתולוגיות במאה ה-21: הדלקת כמטרה לטיפול", "21st-Century Pathologies: Inflammation as a Therapeutic Target", "B", "דלקת בסביבת הגידול, עקה חמצונית, דלקות כרוניות ריריות והשמנה, וטיפולים חדשים.", "Inflammation in the tumor microenvironment, oxidative stress, chronic mucosal inflammation and obesity, and new therapies."),
  tau("tau-plant-mol-approaches", "גישות בגנטיקה מולקולרית וביוטכנולוגיה של צמחים", "Approaches in Plant Molecular Genetics and Biotechnology", "A", "דימות, אינטראקציות חלבונים, גנטיקה קדמית והפוכה, טרנסקריפטומיקה ועריכת גנום בצמחים.", "Imaging, protein interactions, forward and reverse genetics, transcriptomics and genome editing in plants."),
  tau("tau-microalgae", "ביוטכנולוגיה של מיקרואצות", "Microalgae Biotechnology", "B", "מגוון ופיזיולוגיה של מיקרואצות, מערכות גידול, הנדסה גנטית ויישומים במזון ובאנרגיה.", "Microalgal diversity and physiology, cultivation systems, genetic engineering and food and energy applications."),
  tau("tau-animal-motion", "בעלי חיים בתנועה", "Animals in Motion", "B", "ביומכניקה של תנועה ביבשה, במים ובאוויר: צעדים, שחייה, צלילה, גלישה ותעופה.", "Biomechanics of locomotion on land, in water and in air: gaits, swimming, diving, gliding and flight."),
  bgu("bgu-microscopy","מיקרוסקופיית אור והדמאה דיגיטלית", "Light Microscopy and Digital Imaging", 3, "B", "אופטיקה, מרכיבי המיקרוסקופ, פאזה, DIC, פלואורסצנציה וקונפוקלי, גלאים והדמאה דיגיטלית.", "Optics, microscope components, phase, DIC, fluorescence and confocal, detectors and digital imaging."),
  biu("biu-plant-stress", "מנגנוני חישה ותגובה של צמחים לתנאי עקה", "Plant Stress Sensing and Response", "B", "עקה חמצונית, מליחות ואיבוד מים, ABA, חישת אור, הורמוני הגנה, עקת חום ומוות תאי בצמחים.", "Oxidative stress, salinity and water loss, ABA, light sensing, defense hormones, heat stress and plant cell death."),
  biu("biu-learning-memory", "המוח: זיכרון, למידה ומה שביניהם", "The Brain: Memory and Learning", "A", "סוגי זיכרון, ההיפוקמפוס, המנגנון המולקולרי של הזיכרון, נוירוגנזה, זיכרון בזקנה ו-PTSD.", "Memory types, the hippocampus, molecular mechanisms of memory, neurogenesis, memory in aging and PTSD."),
  biu("biu-differentiation-epigenetics", "התמיינות תאים של בעלי חיים וצמחים: היבטים מולקולריים ואפיגנטיים", "Cell Differentiation: Molecular and Epigenetic Aspects", "B", "מתילציה של DNA, שינויים בהיסטונים, גורמי שעתוק, אפיגנטיקה בתאי גזע וארגון הגנום בתלת-ממד.", "DNA methylation, histone modifications, transcription factors, stem-cell epigenetics and 3D genome organization."),
  biu("biu-digestion", "עיכול והפרשה", "Digestion and Excretion", "A", "צינור העיכול ועצבובו, הקיבה, הכבד והלבלב, ספיגה במעי, ליפופרוטאינים והכליה.", "The gut and its innervation, stomach, liver and pancreas, intestinal absorption, lipoproteins and the kidney."),
  biu("biu-endocrinology", "אנדוקרינולוגיה", "Endocrinology", "A", "ההיפותלמוס וההיפופיזה, הורמוני רבייה והתנהגות, בקרת אכילה, שעון ביולוגי, שינה ועקה.", "Hypothalamus and pituitary, reproductive and behavioral hormones, feeding control, clocks, sleep and stress."),
  biu("biu-mol-virology", "וירולוגיה כללית ומולקולרית", "General and Molecular Virology", "A", "התרבות נגיפים, אינטראקציה עם התא, אינטרפרון, משפחות נבחרות, תרכיבים, התמרה סרטנית ושיטות.", "Virus replication, host interactions, interferon, selected families, vaccines, oncogenesis and methods."),
  biu("biu-rna-world", "עולם ה-RNA", "The RNA World", "A", "מגוון ה-RNA, שחבור, editing, polyadenylation, יציבות mRNA, בקרת תרגום ו-RNAi.", "RNA diversity, splicing, editing, polyadenylation, mRNA stability, translation control and RNAi."),
  biu("biu-ptm", "בקרת חלבונים לאחר תרגום", "Post-Translational Protein Control", "B", "ספציפיות, חלבוני פיגום, אצטילציה, ubiquitin, SUMO, NEDD8, ISG15 ושיטות לחקר PTMs.", "Specificity, scaffolds, acetylation, ubiquitin, SUMO, NEDD8, ISG15 and methods for PTM research."),
  biu("biu-sociomicrobiology", "תהליכים חברתיים בחיידקים", "Social Processes in Bacteria", "B", "Quorum sensing, סימביוזה ואלימות, מוות תאי מתוכנת בחיידקים, רמאות וביופילם.", "Quorum sensing, symbiosis and virulence, bacterial programmed cell death, cheating and biofilms."),
  biu("biu-aging", "ביולוגיה מולקולרית של הזדקנות", "Molecular Biology of Aging", "A", "תאוריות הזדקנות, מודלים, הגבלה קלורית ומסלול האינסולין, סירטואינים, טלומרים ומחלות גיל.", "Theories of aging, models, caloric restriction and insulin signaling, sirtuins, telomeres and age-related disease."),
  biu("biu-nucleus", "הגרעין: מבנה ותפקוד", "The Nucleus: Structure and Function", "B", "כרומטין, מיקום גנים, דינמיקה של שעתוק והכפלה, מבנים גרעיניים ופריפריית הגרעין.", "Chromatin, gene positioning, dynamics of transcription and replication, nuclear bodies and the nuclear periphery."),
  biu("biu-addiction", "השפעת סמים ממכרים על המוח", "Addictive Drugs and the Brain", "B", "סיווג סמים, תגמול וחיזוק, מודלים בבעלי חיים, הדמיה, פלסטיות ומנגנוני פעולה.", "Drug classes, reward and reinforcement, animal models, imaging, plasticity and mechanisms of action."),
  biu("biu-cancer-immunology", "אימונולוגיה ואימונותרפיה של סרטן", "Cancer Immunology and Immunotherapy", "B", "אנטיגנים סרטניים, פיקוח חיסוני, התחמקות, נוגדנים, ציטוקינים וטיפול תאי.", "Tumor antigens, immunosurveillance, immune evasion, antibodies, cytokines and cell therapy."),
  biu("biu-cell-stress", "התמודדות התא עם מצבי עקה", "Cellular Stress Responses", "A", "UPR ב-ER ובמיטוכונדריה, heat shock, עקה חמצונית, מחסור באנרגיה, היפוקסיה ועקה בזקנה.", "ER and mitochondrial UPR, heat shock, oxidative stress, energy shortage, hypoxia and stress in aging."),
  biu("biu-social-behavior", "החיים בקבוצה: הבסיס המולקולרי להתנהגות חברתית", "The Molecular Basis of Social Behavior", "A", "התנהגויות חברתיות בבעלי חיים, פרדיגמות מעבדה וגישות נוירוגנטיות.", "Social behaviors in animals, laboratory paradigms and neurogenetic approaches."),
  biu("biu-growth-death", "בקרת גדילה ותמותה של תאים", "Control of Cell Growth and Death", "A", "אפופטוזיס, BCL-2 ו-caspases, p53, מחזור התא ו-RB, MYC, נזק ל-DNA ותרופות.", "Apoptosis, BCL-2 and caspases, p53, the cell cycle and RB, MYC, DNA damage and drugs."),
  biu("biu-brain-functions", "המוח ותפקודיו", "The Brain and Its Functions", "A", "תנועה, מערכות נוירוכימיות, פרקינסון, שינה, דיכאון, סכיזופרניה ואפילפסיה.", "Movement, neurochemical systems, Parkinson's, sleep, depression, schizophrenia and epilepsy."),
  biu("biu-neuroimmunology", "נוירואימונולוגיה", "Neuroimmunology", "A", "עצבוב מערכת החיסון, נוירוטרופינים, מחסום דם-מוח, גליה ומחלות נוירודגנרטיביות.", "Immune innervation, neurotrophins, the blood-brain barrier, glia and neurodegenerative disease."),
  biu("biu-drug-development", "להבין מחלות ולפתח תרופות בעידן המודרני", "Understanding Diseases and Developing Drugs", "A", "פיתוח תרופות, ביולוגיה מערכתית, ניסויים בתפוקה גבוהה, רשתות, נוגדנים וסמנים ביולוגיים.", "Drug development, systems biology, high-throughput experiments, networks, antibodies and biomarkers."),
  biu("biu-diseased-brain", "המוח החולה", "The Diseased Brain", "B", "שבץ, דמנציה, פרקינסון, הנטינגטון, מחלות נפש, אפילפסיה ומחלות נוספות של מערכת העצבים.", "Stroke, dementia, Parkinson's, Huntington's, psychiatric disorders, epilepsy and other nervous-system diseases."),
  biu("biu-cell-gene-therapy", "תרפיה תאית וגנטית", "Cell and Gene Therapy", "A", "וקטורים לטיפול גנטי, עריכת גנום, תאי גזע, הנדסת רקמות ותאי T מהונדסים.", "Gene-therapy vectors, genome editing, stem cells, tissue engineering and engineered T cells."),
  biu("biu-microbiome-host", "אינטראקציות בין המיקרוביום והמאכסן בבריאות ובחולי", "Microbiome-Host Interactions", "B", "הרכב המיקרוביום, השפעתו על מערכת החיסון, חדירות המעי וקשר לסרטן.", "Microbiome composition, effects on immunity, gut permeability and links to cancer."),
  biu("biu-reproduction", "מערכת הרבייה ופוריות ביונקים", "Mammalian Reproduction and Fertility", "B", "קביעת מין, ציר הרבייה, גמטוגנזה והפריה, העובר המוקדם, שיבוט ותאי גזע.", "Sex determination, the reproductive axis, gametogenesis and fertilization, the early embryo, cloning and stem cells."),
  biu("biu-hematologic-malignancies", "הבסיס המולקולרי לממאירויות המטולוגיות", "Molecular Basis of Hematologic Malignancies", "B", "המטופואזה, טרנסלוקציות בלוקמיות, לימפומות, מיאלומה, טיפולים מכווני מטרה ואבחון.", "Hematopoiesis, leukemia translocations, lymphomas, myeloma, targeted therapy and diagnosis."),
  biu("biu-ion-channels", "תעלות יוניות: מבנה ובקרה", "Ion Channels: Structure and Regulation", "B", "פוטנציאל פעולה, תעלות תלויות מתח וליגנד, רעלנים, שיטות מדידה ומחלות תעלות.", "Action potentials, voltage- and ligand-gated channels, toxins, recording methods and channelopathies."),
  biu("biu-human-machine", "ממשק אדם מכונה", "Human-Machine Interface", "A", "גירוי חשמלי של נוירונים, ראייה ביונית ושתלים, וממשקי מוח-מחשב.", "Electrical stimulation of neurons, bionic vision and implants, and brain-computer interfaces."),
  biu("biu-biosphere", "תהליכים בביוספרה", "Processes in the Biosphere", "A", "אנרגיה לחיים, פוטוסינתזה ויעילותה, זרימת אנרגיה, מחזורים ביוגיאוכימיים ואקלים.", "Energy for life, photosynthesis and its efficiency, energy flow, biogeochemical cycles and climate."),
  biu("biu-medical-cannabis", "מבוא לעולם הקנאביס הרפואי", "Introduction to Medical Cannabis", "B", "צמח הקנאביס וגידולו, טריכומות וסינתזת קנבינואידים, מחלות והמערכת האנדוקנבינואידית.", "The cannabis plant and its cultivation, trichomes and cannabinoid synthesis, diseases and the endocannabinoid system."),
  biu("biu-whole-organism", "האורגניזם השלם כמודל למחקר ביו-רפואי", "The Whole Organism as a Biomedical Model", "B", "אורגניזמי מודל, גני Hox, גנטיקה קדימה, שעונים ומודלים של מחלות.", "Model organisms, Hox genes, forward genetics, clocks and disease models."),
  biu("biu-advanced-genetics", "גישות חדישות לאנליזות גנטיות מתקדמות", "Modern Approaches to Genetic Analysis", "B", "סריקות גנטיות, קטלניות סינתטית, CRISPR, טיפול ברמת DNA ו-RNA וגנומיקה של תאים בודדים.", "Genetic screens, synthetic lethality, CRISPR, DNA- and RNA-level therapy and single-cell genomics."),
  biu("biu-proteome", "הפרוטאום התאי: מנגנוני פירוק חלבונים ומסלולי בקרת איכות", "The Cellular Proteome: Degradation and Quality Control", "B", "קיפול ובקרת איכות, ubiquitin והפרוטאזום, אוטופגיה ותרופות.", "Folding and quality control, ubiquitin and the proteasome, autophagy and drugs."),
  biu("biu-heart", "פיזיולוגיה של הלב", "Cardiac Physiology", "B", "מבנה הלב, הולכה חשמלית, מחזור הלב, שריר הלב וכלי הדם.", "Heart structure, electrical conduction, the cardiac cycle, cardiac muscle and vessels."),
  biu("biu-marine-biology", "מבוא לביולוגיה ואקולוגיה ימית", "Introduction to Marine Biology and Ecology", "B", "הים כבית גידול, יצרנות ראשונית, אלמוגים, חסרי חוליות ימיים ודגים.", "The sea as a habitat, primary productivity, corals, marine invertebrates and fishes."),
  biu("biu-transcription-control", "בקרת שעתוק באאוקריוטים", "Transcription Control in Eukaryotes", "A", "RNA polymerase II, הפרומוטור המרכזי, CTD, מוטיבים קושרי DNA, כרומטין ושיטות.", "RNA polymerase II, the core promoter, the CTD, DNA-binding motifs, chromatin and methods."),
];

async function rollback(file: string) {
  const b = JSON.parse(fs.readFileSync(file, "utf8"));
  await db.batch(b.created.map((slug: string) => ({ sql: `DELETE FROM Course WHERE slug=?`, args: [slug] })), "write");
  console.log("rolled back", b.created.length);
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--rollback") return rollback(args[1]);
  const dry = args.includes("--dry-run");
  const existing = new Set((await db.execute(`SELECT slug FROM Course`)).rows.map((r) => String(r.slug)));
  const stmts: InStatement[] = [];
  const created: string[] = [];
  const nextPos = new Map<string, number>();
  for (const c of NEW) {
    if (existing.has(c.slug)) { console.log("exists:", c.slug); continue; }
    const key = `${c.university}|${c.year}|${c.semester}`;
    if (!nextPos.has(key)) nextPos.set(key, Number((await db.execute({ sql: `SELECT COALESCE(MAX(position),-1)+1 AS p FROM Course WHERE university=? AND year=? AND semester=?`, args: [c.university, c.year, c.semester] })).rows[0].p));
    const pos = nextPos.get(key)!; nextPos.set(key, pos + 1);
    stmts.push({
      sql: `INSERT INTO Course (slug, "nameHe", "nameEn", year, semester, "descHe", "descEn", units, position, university, kind, "updatedAt") VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      args: [c.slug, c.nameHe, c.nameEn, c.year, c.semester, c.descHe, c.descEn, "[]", pos, c.university, "elective", NOW],
    });
    created.push(c.slug);
    console.log(`create ${c.slug} (year ${c.year} ${c.semester}, position ${pos})`);
  }
  if (dry) { console.log("dry run —", stmts.length, "not sent"); return; }
  if (!stmts.length) { console.log("nothing to do"); return; }
  const file = path.join(".backups", `courses-phase-b-${NOW.replace(/[:.]/g, "-")}.json`);
  fs.mkdirSync(".backups", { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ created }, null, 1));
  await db.batch(stmts, "write");
  console.log("done; backup →", file);
}
main().catch((e) => { console.error(e); process.exit(1); });
