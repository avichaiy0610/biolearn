import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// Haifa — the rest of the single-major biology mandatory list (shnaton תשפ"ו), mapped 2026-12-06 after Avichai found
// empty course pages. Haifa publishes few syllabi: the department course list (2021 PDFs) has none of these, so:
//  - haifa-cell-a (223.1206), haifa-genetic-engineering (223.3026): the 2021/22 Word syllabi on biology.haifa.ac.il,
//    each with a week-by-week table → "official-past";
//  - haifa-molecular-b (223.3003): the 2020/21 PDF on marsci.haifa.ac.il, lecture table read by eye → "official-past";
//  - the other eight: no public syllabus found (department list, marine-sciences and DEEB syllabus pages, search,
//    2026-12-06). Topics = the canonical content of a course with that name, at the shnaton's credit weight → "suggested".
// Every topic points to existing units.

const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"], scheduleNoteHe: string): CoursePlan => ({
  courseSlug,
  lectureOrder,
  tutorialOrder: null,
  schedule: "suggested",
  scheduleNoteHe,
  topics,
  lectures: sessionsFromTopics(topics),
  tutorials: [],
});
const SHNATON = { labelHe: "שנתון חיפה תשפ\"ו — ביולוגיה חד-חוגי", url: "https://shnaton2026.haifa.ac.il/2020/02/23/223-%D7%91%D7%99%D7%95%D7%9C%D7%95%D7%92%D7%99%D7%94" };
const NO_SYL = "לא נמצא סילבוס פומבי (רשימת הקורסים של החוג, אתרי החוגים השכנים וחיפוש, 6.12.2026). הנושאים הם התוכן המקובל של קורס בשם הזה, בהיקף שבשנתון, בסדר לימוד שלנו.";
const suggested = (extra = ""): CoursePlan["lectureOrder"] => ({ confidence: "suggested", noteHe: NO_SYL + extra, links: [SHNATON] });

// ── 223.1206 ביולוגיה של התא א' (פרופ' אסתי קורנט, ד"ר הגית פרנקל-מולרד) — 2021/22 week table; exam 100%. Book: Life (Sadava).
const CELL_A: PlanGroup[] = [
  { titleHe: "מבוא — דוגמה למחקר ביולוגי", items: [L("b1-science")()] },
  { titleHe: "מאקרו-מולקולות: סוכרים, שומנים וחלבונים", items: [L("b1-proteins-enzymes")(), L("carbs-lipids")()] },
  { titleHe: "מאקרו-מולקולות: חומצות גרעין", items: [L("mol-nucleic-acids")()] },
  { titleHe: "התא — יחידת החיים", items: [L("b1-eukaryotic-cell")()] },
  { titleHe: "ממברנות התא", items: [L("b1-membranes")(), L("cell-membranes")()] },
  { titleHe: "מחזור התא וחלוקה", items: [L("cell-division")(), L("cell-cycle-control")()] },
  { titleHe: "אנזימים ותהליכים מטבוליים", items: [L("enzyme-principles")(), L("met-concepts")()] },
  { titleHe: "הפקת אנרגיה: נשימה, תסיסה ופוטוסינתזה", items: [L("b1-energy")(), L("met-glycolysis")(), L("met-photosynthesis")()] },
  { titleHe: "הקוד הגנטי, יצירת חלבונים ופירוקם", items: [L("b1-gene-expression")(), L("mol-genetic-code")()] },
  { titleHe: "התמיינות, מורפוגנזה ומוות תאי", items: [L("dv-principles")(), L("cell-death")()] },
  { titleHe: "תאי גזע, סרטן ורפואה מותאמת אישית", items: [L("sc-concepts")(), L("ca-nature")()] },
  { titleHe: "מודלים גנטיים במחקר הביולוגי", items: [L("sh-transgenic-mice")(), L("dv-genes")()] },
];

// ── 223.3026 הנדסה גנטית (פרופ' פואד פארס) — 2021/22 week table; exam 100%. Books: Lodish 9e; Sambrook, Molecular Cloning.
const GENENG: PlanGroup[] = [
  { titleHe: "מבוא להנדסה גנטית", items: [L("mol-pcr-sequencing")()] },
  { titleHe: "שכפול DNA", items: [L("mol-replication-fork")()] },
  { titleHe: "שיבוט גנים", items: [L("mol-pcr-sequencing")(), L("sh-mol-methods")()] },
  { titleHe: "טרנספורמציה של גנים", items: [L("mv-gene-transfer")(), L("sh-bacterial-genetics-methods")()] },
  { titleHe: "מוטגנזה מכוונת", items: [L("sh-mol-methods")()] },
  { titleHe: "איחוי גנים", items: [L("cell-methods")(), L("mol-transcription-methods")()] },
  { titleHe: "ביטוי גנים בתאים פרוקריוטיים ואאוקריוטיים", items: [L("gx-operons")(), L("gx-cis-elements")()] },
  { titleHe: "חלבונים רקומביננטיים ותכנון חלבונים ארוכי-טווח", items: [L("protein-methods")(), L("dg-targeted-antibodies")()] },
  { titleHe: "חיות טרנסגניות ושיבוט בעלי חיים", items: [L("sh-transgenic-mice")(), L("sc-reprogramming")()] },
  { titleHe: "צמחים טרנסגניים", items: [L("pp-research-tools")()] },
  { titleHe: "הנדסה גנטית במרפאה", items: [L("gx-crispr-tools")(), L("hg-diagnosis")()] },
];

// ── 223.3003 ביולוגיה מולקולרית ב' / בקרה גנטית באאוקריוטים (ד"ר הילה טולדאנו, ד"ר סמדר בן טאבו-דה לאון) — 2020/21 table.
// Grading: exam 80% (2 open of 3 + 20 multiple choice), writing MC questions in groups 20%. Books: Lewin; Brown, Genomes.
const MOLB: PlanGroup[] = [
  { titleHe: "ארגון הכרומטין", items: [L("mol-chromatin")()] },
  { titleHe: "החלבונים ההיסטונים", items: [L("gx-chromatin-modifications")(), L("gx-epigenetics")()] },
  { titleHe: "ההיסטונים ומנגנון השעתוק הכללי; פקטורי השעתוק הכלליים", items: [L("mol-transcription-euk")()] },
  { titleHe: "אנהנסרים", items: [L("gx-cis-elements")(), L("gx-transcription-factors")()] },
  { titleHe: "מנגנוני הבקרה של יציבות ותחלופת הרנ\"א; עיבוד mRNA ומיקרו-רנ\"א", items: [L("gx-translation-control")(), L("mol-rna-processing")(), L("gx-ncrna")()] },
  { titleHe: "תרגום לחלבון", items: [L("mol-ribosome-initiation")(), L("mol-translation-elongation")()] },
  { titleHe: "שכפול DNA", items: [L("mol-replication-origins")(), L("mol-replication-fork")()] },
  { titleHe: "מסלולי הולכת אותות", items: [L("cell-signaling-principles")(), L("cell-rtk")()] },
];

// ── מבוא לפיזיולוגיה ומבנה גוף האדם (שנה א', שנתי, 3 נ"ז).
const HUMAN_PHYS: PlanGroup[] = [
  { titleHe: "מבנה גוף האדם ורקמות", items: [L("ph-anatomy")(), L("z-histology")()] },
  { titleHe: "הומאוסטזיס ומערכת העצבים האוטונומית", items: [L("sh-homeostasis-autonomic")()] },
  { titleHe: "תאי עצב: פוטנציאל מנוחה ופוטנציאל פעולה; סינפסה", items: [L("ph-membrane-potential")(), L("ph-action-potential")(), L("ph-synapse")()] },
  { titleHe: "מערכת העצבים והחושים", items: [L("ph-nervous-system")(), L("sh-special-senses")()] },
  { titleHe: "שריר השלד, שריר הלב ושריר חלק", items: [L("ph-skeletal-muscle")(), L("ph-smooth-cardiac-muscle")()] },
  { titleHe: "הלב וכלי הדם", items: [L("sh-heart")(), L("sh-vessels")()] },
  { titleHe: "הדם", items: [L("ph-blood")()] },
  { titleHe: "מערכת הנשימה", items: [L("sh-respiration")()] },
  { titleHe: "הכליה ומאזן נוזלים", items: [L("ph-kidney-filtration")(), L("ph-kidney-tubules")(), L("ph-volume-pressure")()] },
  { titleHe: "מערכת העיכול", items: [L("sh-digestion")()] },
  { titleHe: "המערכת האנדוקרינית ורבייה", items: [L("en-intro")(), L("en-reproduction")()] },
];

// ── מבוא לביואינפורמטיקה (שנה ב', שנתי, 3 נ"ז).
const BIOINF: PlanGroup[] = [
  { titleHe: "מאגרי מידע ביולוגיים", items: [L("bi-databases")()] },
  { titleHe: "עימוד זוגי ו-BLAST", items: [L("bi-pairwise")(), L("bi-blast")()] },
  { titleHe: "עימוד מרובה, מוטיבים ותחומים", items: [L("bi-msa")()] },
  { titleHe: "פילוגנטיקה", items: [L("sh-phylogenetics")()] },
  { titleHe: "מבנה חלבונים וחיזויו", items: [L("bi-protein-structure")()] },
  { titleHe: "נתוני ריצוף, גנומיקה ודפדפני גנום", items: [L("bi-sequencing")(), L("sh-genomics-data")()] },
  { titleHe: "ביטוי גנים: RNA-seq והעשרה תפקודית", items: [L("bi-rnaseq")(), L("bi-enrichment")()] },
];

// ── אקולוגיה (שנה ב', חובת בחירה, 3 נ"ז) — the advanced follow-up of year-1 ecology & evolution.
const ECOLOGY: PlanGroup[] = [
  { titleHe: "הסביבה ותפוצת האורגניזמים; אדפטציות", items: [L("ec-environment")(), L("ec-adaptations")()] },
  { titleHe: "גידול אוכלוסיות וויסותן", items: [L("ec-population-growth")(), L("ec-population-regulation")()] },
  { titleHe: "תחרות וקיום יחדיו", items: [L("ec-competition")(), L("sh-coexistence")()] },
  { titleHe: "טריפה, רעייה, הדדיות וטפילות", items: [L("ec-predation")(), L("sh-mutualism-parasitism")()] },
  { titleHe: "חברות: מגוון וסוקססיה", items: [L("ec-diversity")(), L("ec-succession")(), L("sh-community-theory")()] },
  { titleHe: "מערכות אקולוגיות: זרימת אנרגיה ומחזורים ביוגיאוכימיים", items: [L("ec-energy-flow")(), L("ec-biogeochemical")()] },
  { titleHe: "ביומות והשפעת האדם", items: [L("ec-biomes")(), L("ec-human-impact")()] },
];

// ── אימונולוגיה (שנה ב', שנתי, 4 נ"ז).
const IMMUNO: PlanGroup[] = [
  { titleHe: "מבוא: חסינות מולדת ונרכשת, תאים ואיברים", items: [L("im-intro")()] },
  { titleHe: "החסינות המולדת", items: [L("im-innate")()] },
  { titleHe: "נוגדנים: מבנה, גנטיקה ותבחינים", items: [L("im-antibodies")(), L("im-ig-genetics")()] },
  { titleHe: "MHC והצגת אנטיגנים", items: [L("im-mhc")()] },
  { titleHe: "תאי T ותאי B: התפתחות והפעלה", items: [L("im-t-cells")(), L("im-b-cells")()] },
  { titleHe: "ציטוקינים ותאים מבצעים", items: [L("im-cytokines")(), L("im-effector")()] },
  { titleHe: "סבילות ואוטואימוניות; רגישות יתר", items: [L("im-tolerance")(), L("im-hypersensitivity")()] },
  { titleHe: "זיהומים, חיסונים וחסרים חיסוניים; השתלות", items: [L("im-infection")(), L("im-immunodeficiency")(), L("im-transplant")()] },
];

// ── מבוא למדעי הצמח (שנה ב', חובת בחירה, 3 נ"ז).
const PLANTS: PlanGroup[] = [
  { titleHe: "מגוון הצמחים ומחזורי חיים", items: [L("sh-plant-diversity")()] },
  { titleHe: "מבנה הצמח והתא הצמחי; אנטומיה", items: [L("pp-plant-cell")(), L("sh-plant-anatomy-metabolites")()] },
  { titleHe: "מים, הובלה ותזונה מינרלית", items: [L("pp-water-cells")(), L("pp-water-balance")(), L("sh-mineral-phloem")()] },
  { titleHe: "פוטוסינתזה ונשימה", items: [L("pp-light-reactions")(), L("pp-calvin")(), L("sh-plant-respiration")()] },
  { titleHe: "הורמונים, אור וגדילה", items: [L("pp-auxin")(), L("pp-cytokinin-gibberellin")(), L("pp-aba-ethylene")(), L("pp-photoreceptors")()] },
  { titleHe: "התפתחות ורבייה", items: [L("pp-development")(), L("pp-flowering")(), L("sh-plant-reproduction")()] },
  { titleHe: "עקות ביוטיות", items: [L("pp-biotic-stress")()] },
];

// ── פיזיולוגיה של מערכות א' (שנה ב', חובת בחירה, 3–4 נ"ז).
const SYSPHYS: PlanGroup[] = [
  { titleHe: "פיזיולוגיה של התא: הובלה ופוטנציאלים", items: [L("ph-transport")(), L("ph-membrane-potential")(), L("ph-action-potential")()] },
  { titleHe: "סינפסה ומערכת העצבים", items: [L("ph-synapse")(), L("ph-nervous-system")(), L("sh-homeostasis-autonomic")()] },
  { titleHe: "שרירים", items: [L("ph-skeletal-muscle")(), L("ph-smooth-cardiac-muscle")()] },
  { titleHe: "מערכת הלב וכלי הדם", items: [L("sh-heart")(), L("sh-vessels")()] },
  { titleHe: "מערכת הנשימה", items: [L("sh-respiration")()] },
  { titleHe: "הכליה ובקרת נפח ולחץ", items: [L("ph-kidney-filtration")(), L("ph-kidney-tubules")(), L("ph-volume-pressure")()] },
];

// ── התפתחות עוברית (שנה ג', שנתי, 3 נ"ז).
const EMBRYO: PlanGroup[] = [
  { titleHe: "גמטוגנזה והפריה", items: [L("sh-gametogenesis-fertilization")()] },
  { titleHe: "עקרונות: גורל תאים, מורפוגנים ומורפוגנזה", items: [L("dv-principles")(), L("z-embryology")()] },
  { titleHe: "גנים התפתחותיים ואיתות בין תאים", items: [L("dv-genes")(), L("dv-signaling")()] },
  { titleHe: "זבוב התסיסה: צירים ומקטעים; גני Hox", items: [L("dv-fly-axes")(), L("dv-hox")()] },
  { titleHe: "צירי הגוף בחולייתנים", items: [L("dv-vertebrate-axes")()] },
  { titleHe: "מערכת העצבים, הגפה והשלד", items: [L("sh-neural-patterning")(), L("dv-limb")(), L("sh-skeleton")()] },
  { titleHe: "תאי גזע, התחדשות ו-Evo-Devo", items: [L("sc-concepts")(), L("dv-regeneration")(), L("dv-evo-devo")()] },
];

// ── מבוא לנוירוביולוגיה (שנה ב', שנתי, 2 נ"ז). The department's link under this name serves a Medical Microbiology file
// (rejected by the identity check, see the skill's sources.md).
const NEURO: PlanGroup[] = [
  { titleHe: "תאי מערכת העצבים", items: [L("nb-cells")()] },
  { titleHe: "תעלות יונים ואותות חשמליים", items: [L("nb-channels")(), L("ph-action-potential")()] },
  { titleHe: "הסינפסה ועיבוד מידע", items: [L("nb-synapse")()] },
  { titleHe: "נוירואנטומיה וחושים", items: [L("nb-anatomy-senses")()] },
  { titleHe: "התפתחות המוח", items: [L("nb-development")()] },
  { titleHe: "למידה וזיכרון", items: [L("nb-learning-memory")()] },
  { titleHe: "מחלות נוירודגנרטיביות", items: [L("nb-neurodegeneration")()] },
];

export const haifaCellAPlan = plan("haifa-cell-a", CELL_A, {
  confidence: "official-past",
  noteHe: "לפי טבלת השבועות בסילבוס של תשפ\"ב (223.1206, פרופ' קורנט וד\"ר פרנקל-מולרד); לא פורסם סילבוס חדש יותר.",
  links: [{ labelHe: "סילבוס תשפ\"ב (Word)", url: "https://biology.haifa.ac.il/wp-content/uploads/2022/10/%D7%91%D7%99%D7%95%D7%9C%D7%95%D7%92%D7%99%D7%94-%D7%A9%D7%9C-%D7%94%D7%AA%D7%90-%D7%90.docx" }],
}, "לפי לוח השבועות של תשפ\"ב.");

export const haifaGeneticEngineeringPlan = plan("haifa-genetic-engineering", GENENG, {
  confidence: "official-past",
  noteHe: "לפי טבלת 14 השבועות בסילבוס של תשפ\"ב (223.3026, פרופ' פואד פארס).",
  links: [{ labelHe: "סילבוס תשפ\"ב (Word)", url: "https://biology.haifa.ac.il/wp-content/uploads/2022/10/Genetic-Engineering.docx" }],
}, "לפי לוח השבועות של תשפ\"ב.");

export const haifaMolecularBPlan = plan("haifa-molecular-b", MOLB, {
  confidence: "official-past",
  noteHe: "לפי טבלת 14 ההרצאות בסילבוס של תשפ\"א (223.3003, בקרה גנטית באאוקריוטים), שנקראה בעין. הקובץ מתפרסם באתר החוג לביולוגיה ימית.",
  links: [{ labelHe: "סילבוס תשפ\"א (PDF)", url: "https://marsci.haifa.ac.il/wp-content/uploads/2021/02/Eukaryotic-Gene-Control-Molecular-biology-B-223.3003.pdf" }],
}, "לפי לוח ההרצאות של תשפ\"א.");

export const haifaHumanPhysiologyPlan = plan("haifa-human-physiology", HUMAN_PHYS, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaBioinformaticsPlan = plan("haifa-bioinformatics", BIOINF, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaEcologyPlan = plan("haifa-ecology", ECOLOGY, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaImmunologyPlan = plan("haifa-immunology", IMMUNO, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaPlantSciencesPlan = plan("haifa-plant-sciences", PLANTS, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaSystemsPhysiologyPlan = plan("haifa-systems-physiology", SYSPHYS, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaEmbryologyPlan = plan("haifa-embryology", EMBRYO, suggested(), "סדר מוצע: אין סילבוס פומבי.");
export const haifaNeurobiologyPlan = plan("haifa-neurobiology", NEURO, suggested(" הקישור בשם הקורס באתר החוג מוביל לסילבוס של קורס אחר (מיקרוביולוגיה רפואית)."), "סדר מוצע: אין סילבוס פומבי.");
