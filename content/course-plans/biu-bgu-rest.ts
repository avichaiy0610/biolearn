import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// Bar-Ilan (6) and Ben-Gurion (5) mandatory courses that had empty pages — mapped 2026-12-06.
//  - Bar-Ilan: no public syllabus (faculty page has no PDF for these codes; the Med-BSc folder has none either;
//    search 2026-12-06). Placement from the 2026/27 single-major timetable: General Biology A (80101) runs in
//    semester A next to the botany lab (80126), General Biology B (80102) in semester B next to the zoology lab
//    (80127); cell biology and genetics are separate courses. Topics = canonical content, labelled "suggested".
//  - Ben-Gurion: the shnaton abstract (bgu4u, synced by scripts/syllabus-fetch.ts) gives the topic list; no lecture
//    table or grading is public → "syllabus" (abstract order).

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
const BIU_TT = { labelHe: "מערכת מדעי החיים חד-חוגי, תשפ\"ז", url: "https://life-sciences.biu.ac.il/node/10404" };
const BIU_NOTE = "לא נמצא סילבוס פומבי (דף הסילבוסים של הפקולטה וחיפוש, 6.12.2026). הנושאים הם התוכן המקובל של קורס בשם הזה, בסדר לימוד שלנו.";
const biu = (extra = ""): CoursePlan["lectureOrder"] => ({ confidence: "suggested", noteHe: BIU_NOTE + extra, links: [BIU_TT] });
// The annual catalog is a search form (no per-course URL); the course number is in the label.
const bgu4u = (code: string) => ({ labelHe: `תקציר הקורס בשנתון (bgu4u, קורס ${code})`, url: "https://bgu4u.bgu.ac.il/html/annual/" });
const bgu = (code: string, year: string): CoursePlan["lectureOrder"] => ({
  confidence: "syllabus",
  noteHe: `לפי סדר הנושאים בתקציר הקורס בשנתון (עודכן לאחרונה ב-${year}); לוח הרצאות והרכב ציון אינם פומביים.`,
  links: [bgu4u(code)],
});

// ── BIU 80101 ביולוגיה כללית א' — evolution, the tree of life, microbes, fungi and plants.
const BIU_GEN_A: PlanGroup[] = [
  { titleHe: "מבוא: עקרונות הביולוגיה ושיטת המחקר", items: [L("b1-intro")(), L("b1-science")()] },
  { titleHe: "מוצא החיים ועץ החיים", items: [L("ev-origins")(), L("ev-tree-of-life")(), L("sh-phylogenetics")()] },
  { titleHe: "אבולוציה וברירה טבעית", items: [L("ev-evidence")(), L("ev-selection")()] },
  { titleHe: "מוצא האאוקריוטים וחד-תאיים", items: [L("ev-eukaryotes")(), L("z-protists")()] },
  { titleHe: "פטריות", items: [L("sh-fungi")()] },
  { titleHe: "מגוון הצמחים", items: [L("sh-plant-diversity")()] },
  { titleHe: "מבנה הצמח: תא, רקמות ואיברים", items: [L("pp-plant-cell")(), L("sh-plant-anatomy-metabolites")()] },
  { titleHe: "מים, הובלה ופוטוסינתזה בצמח", items: [L("pp-water-balance")(), L("sh-mineral-phloem")(), L("pp-light-reactions")()] },
  { titleHe: "רבייה והתפתחות בצמחים", items: [L("sh-plant-reproduction")(), L("pp-development")()] },
];

// ── BIU 80102 ביולוגיה כללית ב' — the animal kingdom and comparative animal systems.
const BIU_GEN_B: PlanGroup[] = [
  { titleHe: "מבוא לעולם החי ותוכניות גוף", items: [L("z-intro")(), L("ev-animals")()] },
  { titleHe: "ספוגים, נבוביים ותולעים", items: [L("z-sponges-cnidarians")(), L("z-worms")()] },
  { titleHe: "רכיכות ופרוקי רגליים", items: [L("sh-molluscs")(), L("z-arthropods")()] },
  { titleHe: "קווצי עור ומיתרניים", items: [L("sh-echinoderms")(), L("z-chordates")()] },
  { titleHe: "רקמות ואינטגומנט", items: [L("z-histology")(), L("z-integument")()] },
  { titleHe: "נשימה, עיכול והובלה", items: [L("z-respiration")(), L("z-digestive")(), L("sh-heart")()] },
  { titleHe: "מערכת העצבים והחושים", items: [L("z-nervous-senses")()] },
  { titleHe: "הפרשה, רבייה והתפתחות", items: [L("z-urogenital")(), L("z-embryology")()] },
];

// ── BIU 80207 מבוא לאקולוגיה (שנה ב').
const BIU_ECO: PlanGroup[] = [
  { titleHe: "הסביבה ותפוצת האורגניזמים; אדפטציות", items: [L("ec-environment")(), L("ec-adaptations")()] },
  { titleHe: "גידול אוכלוסיות וויסותן", items: [L("ec-population-growth")(), L("ec-population-regulation")()] },
  { titleHe: "תחרות, טריפה, הדדיות וטפילות", items: [L("ec-competition")(), L("ec-predation")(), L("sh-mutualism-parasitism")()] },
  { titleHe: "חברות: מגוון וסוקססיה", items: [L("ec-diversity")(), L("ec-succession")()] },
  { titleHe: "מערכות אקולוגיות: אנרגיה ומחזורים", items: [L("ec-energy-flow")(), L("ec-biogeochemical")()] },
  { titleHe: "ביומות והשפעת האדם", items: [L("ec-biomes")(), L("ec-human-impact")()] },
  { titleHe: "מחקר שדה", items: [L("sh-field-research")()] },
];

// ── BIU 80210 מבוא לאימונולוגיה (שנה ב').
const BIU_IMM: PlanGroup[] = [
  { titleHe: "מבוא: תאים ואיברים של מערכת החיסון", items: [L("im-intro")()] },
  { titleHe: "החסינות המולדת", items: [L("im-innate")()] },
  { titleHe: "נוגדנים וגנטיקה של נוגדנים", items: [L("im-antibodies")(), L("im-ig-genetics")()] },
  { titleHe: "MHC והצגת אנטיגנים", items: [L("im-mhc")()] },
  { titleHe: "תאי T ותאי B", items: [L("im-t-cells")(), L("im-b-cells")()] },
  { titleHe: "ציטוקינים ותאים מבצעים", items: [L("im-cytokines")(), L("im-effector")()] },
  { titleHe: "סבילות, אוטואימוניות ורגישות יתר", items: [L("im-tolerance")(), L("im-hypersensitivity")()] },
  { titleHe: "זיהומים, חיסונים, חסרים חיסוניים והשתלות", items: [L("im-infection")(), L("im-immunodeficiency")(), L("im-transplant")()] },
];

// ── BIU 80223 פיזיולוגיה של הצמח (שנה ב').
const BIU_PLANT: PlanGroup[] = [
  { titleHe: "התא הצמחי ופוטנציאל המים", items: [L("pp-plant-cell")(), L("pp-water-cells")()] },
  { titleHe: "מאזן המים והובלה", items: [L("pp-water-balance")(), L("sh-mineral-phloem")()] },
  { titleHe: "פוטוסינתזה: תגובות האור ומעגל קלווין", items: [L("pp-light-reactions")(), L("pp-calvin")()] },
  { titleHe: "נשימה ומטבוליזם של שומנים", items: [L("sh-plant-respiration")()] },
  { titleHe: "גדילת התא והורמונים", items: [L("pp-cell-growth")(), L("pp-auxin")(), L("pp-cytokinin-gibberellin")(), L("pp-aba-ethylene")()] },
  { titleHe: "אור, שעון ופריחה", items: [L("pp-photoreceptors")(), L("pp-circadian-photoperiod")(), L("pp-flowering")()] },
  { titleHe: "טרופיזם, התפתחות ועקות", items: [L("pp-tropisms")(), L("pp-development")(), L("pp-biotic-stress")()] },
];

// ── BIU 80513 ביואינפורמטיקה (שנה ג').
const BIU_BIOINF: PlanGroup[] = [
  { titleHe: "מאגרי מידע", items: [L("bi-databases")()] },
  { titleHe: "עימוד זוגי ו-BLAST", items: [L("bi-pairwise")(), L("bi-blast")()] },
  { titleHe: "עימוד מרובה ופילוגנטיקה", items: [L("bi-msa")(), L("sh-phylogenetics")()] },
  { titleHe: "מבנה חלבונים ו-RNA", items: [L("bi-protein-structure")(), L("bi-rna-structure")()] },
  { titleHe: "ריצוף, RNA-seq והעשרה", items: [L("bi-sequencing")(), L("bi-rnaseq")(), L("bi-enrichment")()] },
  { titleHe: "R וסטטיסטיקה לנתוני ענק", items: [L("bi-r-basics")(), L("bi-stats-exploration")()] },
];

// ── BGU 205.1.1221 מדעי הצמח — abstract: plant kingdom and evolution; cell and tissues; organs; reproduction.
const BGU_PLANTSCI: PlanGroup[] = [
  { titleHe: "ממלכת הצמחים: מגוון, מיון ואבולוציה; צמחים במערכות אקולוגיות", items: [L("sh-plant-diversity")(), L("ec-biogeochemical")()] },
  { titleHe: "התא הצמחי והרקמות: חלוקה, התמיינות ומריסטמות", items: [L("pp-plant-cell")(), L("pp-development")()] },
  { titleHe: "שורש, גבעול ועלה", items: [L("sh-plant-anatomy-metabolites")()] },
  { titleHe: "רבייה בצמחים", items: [L("sh-plant-reproduction")()] },
];

// ── BGU 205.1.9161 פיזיולוגיה של בעלי חיים — abstract order.
const BGU_ANIMAL: PlanGroup[] = [
  { titleHe: "מבוא ומנגנוני הומאוסטזיס; מעבר חומרים דרך ממברנות", items: [L("sh-homeostasis-autonomic")(), L("ph-transport")()] },
  { titleHe: "פוטנציאל המנוחה ופוטנציאל הפעולה; סינפסות", items: [L("ph-membrane-potential")(), L("ph-action-potential")(), L("ph-synapse")()] },
  { titleHe: "מבנה מערכת העצבים, מערכת אוטונומית וחושים", items: [L("ph-nervous-system")(), L("sh-somatosensory")(), L("sh-special-senses")()] },
  { titleHe: "בקרה הורמונלית", items: [L("en-intro")(), L("en-control")()] },
  { titleHe: "שריר מפוספס ושריר חלק", items: [L("ph-skeletal-muscle")(), L("ph-smooth-cardiac-muscle")()] },
  { titleHe: "מערכת הנשימה", items: [L("sh-respiration")()] },
  { titleHe: "מערכת הלב וכלי הדם", items: [L("sh-heart")(), L("sh-vessels")()] },
  { titleHe: "מערכת העיכול ומערכת העצבים האנטרית", items: [L("sh-digestion")()] },
  { titleHe: "הכליה", items: [L("ph-kidney-filtration")(), L("ph-kidney-tubules")()] },
];

// ── BGU 205.1.9181 ביוכימיה ב' — abstract: metabolism, glycogen, TCA, oxphos & photosynthesis, fatty acids, membrane transport, integration.
const BGU_BIOCHEM_B: PlanGroup[] = [
  { titleHe: "מבוא למטבוליזם", items: [L("met-concepts")()] },
  { titleHe: "מטבוליזם הגליקוגן", items: [L("met-glycogen")()] },
  { titleHe: "מעגל החומצה הציטרית", items: [L("met-citric-acid")()] },
  { titleHe: "זרחון חמצוני ופוטוסינתזה", items: [L("met-oxphos")(), L("met-photosynthesis")()] },
  { titleHe: "מטבוליזם של חומצות שומן ובקרתו", items: [L("met-fatty-acids")()] },
  { titleHe: "מעבר יונים, מומסים וחלבונים דרך ממברנות", items: [L("ph-transport")(), L("cell-nuclear-mito-import")()] },
  { titleHe: "אינטגרציה", items: [L("met-integration")()] },
];

// ── BGU 205.1.9191 הנדסה גנטית — abstract order.
const BGU_GENENG: PlanGroup[] = [
  { titleHe: "DNA רקומביננטי: אנזימי רסטריקציה, ליגציה ומיפוי", items: [L("mol-pcr-sequencing")()] },
  { titleHe: "ריצוף, פלסמידים, שיבוט וספריות", items: [L("mol-pcr-sequencing")(), L("sh-mol-methods")()] },
  { titleHe: "זיהוי גנים ותוצריהם; ניתוח רצפים ושבבי DNA", items: [L("sh-genomics-data")(), L("bi-blast")()] },
  { titleHe: "החדרת DNA לפרוקריוטים ולאאוקריוטים; ברירה", items: [L("mv-gene-transfer")(), L("sh-bacterial-genetics-methods")()] },
  { titleHe: "אורגניזמים טרנסגניים", items: [L("sh-transgenic-mice")(), L("pp-research-tools")(), L("gx-crispr-tools")()] },
];

// ── BGU 205.1.1121 פיזיולוגיה של הצמח — abstract order.
const BGU_PLANTPHYS: PlanGroup[] = [
  { titleHe: "ממשק המים בתא ובצמח", items: [L("pp-water-cells")(), L("pp-water-balance")()] },
  { titleHe: "הזנה מינרלית ותנועת מים ומוטמעים", items: [L("sh-mineral-phloem")()] },
  { titleHe: "פוטוסינתזה, נשימה תלוית אור ונשימה; מנגנוני ריכוז CO₂", items: [L("pp-light-reactions")(), L("pp-calvin")(), L("sh-plant-respiration")()] },
  { titleHe: "צמיחה והתפתחות; חומרי צמיחה", items: [L("pp-cell-growth")(), L("pp-development")(), L("pp-auxin")(), L("pp-cytokinin-gibberellin")(), L("pp-aba-ethylene")()] },
  { titleHe: "בקרת ההתפתחות על ידי אור", items: [L("pp-photoreceptors")(), L("pp-circadian-photoperiod")(), L("pp-flowering")()] },
];

export const biuGeneralAPlan = plan("biu-general-a", BIU_GEN_A, biu(" שיבוץ לפי המערכת: סמסטר א', לצד מעבדת הבוטניקה; ביולוגיה של התא וגנטיקה הם קורסים נפרדים."), "סדר מוצע: אין סילבוס פומבי.");
export const biuGeneralBPlan = plan("biu-general-b", BIU_GEN_B, biu(" שיבוץ לפי המערכת: סמסטר ב', לצד מעבדת הזואולוגיה."), "סדר מוצע: אין סילבוס פומבי.");
export const biuEcologyPlan = plan("biu-ecology", BIU_ECO, biu(), "סדר מוצע: אין סילבוס פומבי.");
export const biuImmunologyPlan = plan("biu-immunology", BIU_IMM, biu(), "סדר מוצע: אין סילבוס פומבי.");
export const biuPlantPhysiologyPlan = plan("biu-plant-physiology", BIU_PLANT, biu(), "סדר מוצע: אין סילבוס פומבי.");
export const biuBioinformaticsPlan = plan("biu-bioinformatics", BIU_BIOINF, biu(), "סדר מוצע: אין סילבוס פומבי.");

export const bguPlantSciencesPlan = plan("bgu-plant-sciences", BGU_PLANTSCI, bgu("205.1.1221", "2013"), "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.");
export const bguAnimalPhysiologyPlan = plan("bgu-animal-physiology", BGU_ANIMAL, bgu("205.1.9161", "2015"), "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.");
export const bguBiochemBPlan = plan("bgu-biochem-b", BGU_BIOCHEM_B, bgu("205.1.9181", "2002"), "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.");
export const bguGeneticEngineeringPlan = plan("bgu-genetic-engineering", BGU_GENENG, bgu("205.1.9191", "2002"), "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.");
export const bguPlantPhysiologyPlan = plan("bgu-plant-physiology", BGU_PLANTPHYS, bgu("205.1.1121", "2005"), "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.");
