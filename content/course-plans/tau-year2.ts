import type { CoursePlan, PlanGroup } from "./types";
import { L, soon, sessionsFromTopics } from "./helpers";

// TAU — the year-2/3 mandatory biology courses of the single-major program (yedion 2020/21 structure page),
// mapped 2026-12-06 after Avichai found them missing (courses existed in the DB with no plan).
// Sources: the official IMS syllabus page of each course (תשפ"ז, synced by scripts/syllabus-fetch.ts) and, where
// public, the detailed syllabus file. Every topic points to units that already exist; topics with no unit are
// marked soon() and listed in other-universities/coverage-audit.md for the writing phase.

const ims = (code: string, label = "הסילבוס ב-IMS (תשפ\"ז)") => ({ labelHe: label, url: `https://www.ims.tau.ac.il/Tal/Syllabus/Syllabus_L.aspx?course=${code}01&year=2026` });
const detailed = (code: string) => ({ labelHe: "הסילבוס המפורט (תשפ\"ז)", url: `https://www.ims.tau.ac.il/Tal/Scans/Syllabus_Download.aspx?kurs=${code}&syllabus=kr_syllabus_s20261_k00_v00.pdf` });
const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"], scheduleNoteHe: string, official = false): CoursePlan => ({
  courseSlug,
  lectureOrder,
  tutorialOrder: null,
  schedule: official ? "official" : "suggested",
  scheduleNoteHe,
  topics,
  lectures: sessionsFromTopics(topics),
  tutorials: [],
});

// ── 0455-2548 ביוכימיה (פרופ' צפריר צור, ד"ר רותם רובינשטיין) — detailed syllabus with a dated lecture table.
// Grading: exam 80–100%, midterm 10% (מגן), short quizzes 4×2.5% (מגן). Book: Lehninger 6e (pages per topic).
const BIOCHEM: PlanGroup[] = [
  { titleHe: "מבוא, חומצות אמינו ומבנה חלבונים", items: [L("amino-acids")(), L("protein-structure")()] },
  { titleHe: "מתחמי חלבונים, חלבוני ממברנה וקישור חלבון-DNA", items: [L("fibrous-membrane")(), L("gx-transcription-factors")()] },
  { titleHe: "שיטות בביוכימיה: ביטוי, טיהור והפרדה, SDS-PAGE ו-Western, מדידת קישור", items: [L("protein-methods")(), L("sh-protein-methods-dynamics")()] },
  { titleHe: "קביעת מבנה: קריסטלוגרפיה, cryo-EM ו-AlphaFold", items: [L("bi-protein-structure")()] },
  { titleHe: "קיפול חלבונים, שפרונים ופרוטאוסטזיס", items: [L("protein-folding")(), L("sh-oxidative-folding")()] },
  { titleHe: "פירוק חלבונים: יוביקוויטין, ליזוזום ועמילואידים", items: [L("ub-conjugation")(), L("ub-proteasome")(), L("ub-trafficking")(), L("sh-idps-condensates")()] },
  { titleHe: "תכנון חלבונים", items: [soon("תכנון חלבונים (protein design)")] },
  { titleHe: "אנזימולוגיה: מנגנון, מיכאליס-מנטן, kcat ו-KM, מעכבים", items: [L("enzyme-principles")(), L("catalytic-mechanisms")(), L("enzyme-kinetics")()] },
  { titleHe: "אלוסטריה: המוגלובין ומיוגלובין, אפקט Bohr ו-BPG", items: [L("hemoglobin")(), L("allosteric-regulation")()] },
  { titleHe: "הולכת סיגנלים: סוגי רצפטורים, GPCR ורצפטורים אנזימטיים", items: [L("cell-signaling-principles")(), L("cell-gpcr")(), L("cell-rtk")()] },
  { titleHe: "ביואנרגטיקה ומבנה סוכרים", items: [L("met-concepts")(), L("carbs-lipids")()] },
  { titleHe: "גליקוליזה, גלוקונאוגנזה ובקרה", items: [L("met-glycolysis")(), L("met-gluconeogenesis")()] },
  { titleHe: "מסלול הפנטוז פוספט", items: [L("met-pentose")()] },
  { titleHe: "מטבוליזם הגליקוגן ובקרתו", items: [L("met-glycogen")()] },
  { titleHe: "פירובאט דהידרוגנאז ומעגל קרבס", items: [L("met-citric-acid")()] },
  { titleHe: "זרחון חמצוני: חמצון, ROS וצימוד, סינתזת ATP, shuttles ובקרה", items: [L("met-oxphos")()] },
  { titleHe: "אינטגרציה של מטבוליזם", items: [L("met-integration")()] },
];

// ── 0455-1569 זואולוגיה / עקרונות בזואולוגיה (פרופ' אור שפיגל, נועה שנקר, גל ריבק) — 13-week table.
// Grading: quizzes 15%, written exam 85% (multiple choice with written reasoning). Book: Hickman, Integrated Principles of Zoology.
const ZOOLOGY: PlanGroup[] = [
  { titleHe: "רקע, טקסונומיה ופילוגנזה; ספוגים", items: [L("z-intro")(), L("sh-phylogenetics")(), L("z-sponges-cnidarians")()] },
  { titleHe: "צורבים", items: [L("z-sponges-cnidarians")()] },
  { titleHe: "תולעים", items: [L("z-worms")()] },
  { titleHe: "רכיכות", items: [L("sh-molluscs")()] },
  { titleHe: "סרטנים, פרוקי רגליים יבשתיים, עכבישניים וחרקים", items: [L("z-arthropods")()] },
  { titleHe: "קווצי עור ואיצטלנים", items: [L("sh-echinoderms")(), L("z-chordates")()] },
  { titleHe: "דגים ודו-חיים", items: [soon("דגים ודו-חיים: תבנית גוף, מגוון והסתגלות"), L("z-integument")()] },
  { titleHe: "זוחלים, עופות ויונקים", items: [soon("זוחלים, עופות ויונקים: תבנית גוף, מגוון והסתגלות")] },
  { titleHe: "שלד ותנועה; עצבים וחישה", items: [L("sh-skeleton")(), L("ph-skeletal-muscle")(), L("z-nervous-senses")()] },
  { titleHe: "רבייה ומחזורי חיים; תבנית גוף ומורכבות", items: [L("z-embryology")(), L("z-urogenital")()] },
  { titleHe: "מערכות הובלה, נשימה ועיכול", items: [L("sh-heart")(), L("z-respiration")(), L("z-digestive")()] },
  { titleHe: "הומאוסטזיס ואוסמורגולציה", items: [L("sh-homeostasis-autonomic")(), L("z-urogenital")()] },
];

// ── 0455-2552 פיזיולוגיה (פרופ' יפתח יעקובי, אופיר לוי, ערן לוין) — IMS: two thirds comparative animal physiology,
// the last third plant physiology. The detailed syllabus is closed to course students, so the topics are the
// canonical content of the two parts; thermal physiology is raised because it is the lecturers' field.
const PHYSIOLOGY: PlanGroup[] = [
  { titleHe: "עקרונות: הומאוסטזיס, משוב ומערכת אוטונומית", items: [L("sh-homeostasis-autonomic")()] },
  { titleHe: "ויסות חום ומטבוליזם אנרגטי בבעלי חיים", items: [soon("ויסות חום ומאזן אנרגיה: אנדותרמים ואקטותרמים")] },
  { titleHe: "תאי עצב ושריר", items: [L("ph-membrane-potential")(), L("ph-action-potential")(), L("ph-skeletal-muscle")()] },
  { titleHe: "מחזור הדם", items: [L("sh-heart")(), L("sh-vessels")()] },
  { titleHe: "נשימה וחילוף גזים", items: [L("sh-respiration")(), L("z-respiration")()] },
  { titleHe: "עיכול וספיגה", items: [L("sh-digestion")(), L("z-digestive")()] },
  { titleHe: "אוסמורגולציה והפרשה", items: [L("ph-kidney-filtration")(), L("ph-kidney-tubules")(), L("z-urogenital")()] },
  { titleHe: "בקרה הורמונלית", items: [L("en-intro")(), L("en-control")()] },
  { titleHe: "צמחים: יחסי מים והובלה", items: [L("pp-water-cells")(), L("pp-water-balance")(), L("sh-mineral-phloem")()] },
  { titleHe: "צמחים: פוטוסינתזה", items: [L("pp-light-reactions")(), L("pp-calvin")()] },
  { titleHe: "צמחים: הורמונים, אור וגדילה", items: [L("pp-auxin")(), L("pp-cytokinin-gibberellin")(), L("pp-aba-ethylene")(), L("pp-photoreceptors")()] },
];

// ── 0455-1510 ביולוגיה של התא (פרופ' מרסלו ארליך, מיגל וייל, ד"ר דניאל בן הלוי) — the IMS page names no topics
// ("key topics in cell biology"); the detailed syllabus is closed. Canonical cell-biology core; membrane traffic
// and endocytosis (Ehrlich's field) and cell death (Weil's field) get full units.
const CELL: PlanGroup[] = [
  { titleHe: "הממברנה והתא", items: [L("cell-membranes")(), L("ph-transport")()] },
  { titleHe: "ה-ER, תרגום לממברנה ובקרת איכות", items: [L("cell-er")(), L("cell-quality-control")()] },
  { titleHe: "גולג'י, ליזוזומים ואנדוזומים; טרנספורט וסיקולרי ואנדוציטוזה", items: [L("cell-golgi-endosomes")(), L("cell-vesicle-transport")()] },
  { titleHe: "יבוא לגרעין ולמיטוכונדריה; גרעין ופרוקסיזום", items: [L("cell-nuclear-mito-import")(), L("sh-lamina-peroxisome")()] },
  { titleHe: "שלד התא וחלבונים מוטוריים", items: [L("cell-cytoskeleton")(), L("cell-motors-polarity")()] },
  { titleHe: "צמתים בין תאים ומטריקס חוץ-תאי", items: [L("cell-junctions")(), L("cell-ecm")()] },
  { titleHe: "העברת אותות", items: [L("cell-signaling-principles")(), L("cell-gpcr")(), L("cell-rtk")()] },
  { titleHe: "מחזור התא וחלוקה", items: [L("cell-cycle-control")(), L("cell-division")()] },
  { titleHe: "מוות תאי", items: [L("cell-death")()] },
  { titleHe: "שיטות בביולוגיה של התא", items: [L("cell-methods")()] },
];

// ── 0455-2549 ביולוגיה מולקולרית וביוטכנולוגיה (פרופ' עדי ברזל, עומרי וורצל, דינורה מורבינסקי) — topic list of the
// IMS page, in its order (no detailed syllabus yet). Gene therapy is Barzel's field (B-cell engineering, gene editing).
const MOLBIOTECH: PlanGroup[] = [
  { titleHe: "מבנה ה-DNA ודינמיקה", items: [L("mol-nucleic-acids")()] },
  { titleHe: "שכפול", items: [L("mol-replication-fork")(), L("mol-replication-origins")()] },
  { titleHe: "שעתוק: עקרונות ורגולציה", items: [L("mol-transcription-prok")(), L("mol-transcription-euk")(), L("gx-transcription-factors")()] },
  { titleHe: "נזקי DNA ותיקונם", items: [L("mol-repair")(), L("mol-recombination")()] },
  { titleHe: "מבנה כרומטין", items: [L("mol-chromatin")()] },
  { titleHe: "תרגום", items: [L("mol-genetic-code")(), L("mol-ribosome-initiation")(), L("mol-translation-elongation")()] },
  { titleHe: "אפיגנטיקה ומתילציה של DNA", items: [L("gx-chromatin-modifications")(), L("gx-epigenetics")()] },
  { titleHe: "עיבוד ושחבור של mRNA; עריכת RNA", items: [L("mol-rna-processing")(), L("gx-alternative-splicing")()] },
  { titleHe: "RNA רגולטורי", items: [L("gx-ncrna")(), L("rn-lncrna")()] },
  { titleHe: "ביוטכנולוגיה: שיבוט", items: [L("mol-pcr-sequencing")(), L("sh-mol-methods")()] },
  { titleHe: "ניתוח אינטראקציה בין DNA לחלבון", items: [L("mol-transcription-methods")(), L("gx-genomic-tracks")()] },
  { titleHe: "\"אומיקס\"", items: [L("sh-genomics-data")(), L("gx-expression-data")(), L("bi-rnaseq")()] },
  { titleHe: "הנדסה גנטית: אורגניזמים ומודלים טרנסגניים, עריכה גנומית", items: [L("sh-transgenic-mice")(), L("gx-crispr-tools")()] },
  { titleHe: "טיפול גנטי", items: [soon("ריפוי גנטי: וקטורים, עריכה בגוף וטיפולים מאושרים")] },
];

// ── 0455-1521 ביולוגיה מולקולרית של צמחים (פרופ' שאול ילובסקי, ד"ר ליאור טל) — the IMS page lists 26 lectures in order.
// Grading: a 50-question multiple-choice exam.
const PLANT: PlanGroup[] = [
  { titleHe: "דופן התא, ציטוקינזה וגדילת התא הצמחי", items: [L("pp-plant-cell")(), L("pp-cell-growth")()] },
  { titleHe: "ביוגנזה של פלסטידות ואנדוסימביוזה", items: [L("cell-nuclear-mito-import")(), soon("פלסטידות: גנום, יבוא חלבונים ותקשורת גרעין-פלסטידה")] },
  { titleHe: "ברסינוסטרואידים", items: [soon("ברסינוסטרואידים: ביוסינתזה והעברת אותות")] },
  { titleHe: "חישת אור: פיטוכרומים, קריפטוכרומים, פוטוטרופינים ו-UVR8", items: [L("pp-photoreceptors")()] },
  { titleHe: "הורמונים פפטידיים בצמחים", items: [soon("הורמונים פפטידיים בצמחים: מבנה, קולטנים ותפקיד")] },
  { titleHe: "מהשבחה קלאסית להנדסה גנטית, גנומיקה ועריכה גנומית", items: [L("pp-research-tools")(), L("gx-crispr-tools")()] },
  { titleHe: "המריסטמה, עלים, פלוריגן, פריחה ותפרחות", items: [L("pp-development")(), L("pp-flowering")()] },
  { titleHe: "תגובות גרביטרופיות בשורש", items: [L("pp-tropisms")()] },
  { titleHe: "אוקסין: ביוסינתזה, הובלה וקליטה", items: [L("pp-auxin")()] },
  { titleHe: "ג'יברלין, ABA וציטוקינינים", items: [L("pp-cytokinin-gibberellin")(), L("pp-aba-ethylene")()] },
  { titleHe: "סטריגולקטון ואתילן", items: [soon("סטריגולקטונים: ביוסינתזה, חישה ותפקיד חקלאי"), L("pp-aba-ethylene")()] },
  { titleHe: "מערכת החיסון בצמחים: עקה ביוטית, SAR וחומצה סליצילית, חלבוני עמידות והנדסה לעמידות", items: [L("pp-biotic-stress")()] },
];

// ── 0455-2237 נוירוביולוגיה / מבוא לנוירוביולוגיה (פרופ' אסיה רולס, אורי אשרי) — detailed syllabus with dated sessions.
// Grading: exam 90%, exercises 10% (מגן, 5 of 6). Rolls: brain–immune interaction and interoception (her field).
const NEURO: PlanGroup[] = [
  { titleHe: "ארגון ומבנה מערכת העצבים: מרכזית, היקפית ואוטונומית; כלי מחקר", items: [L("nb-anatomy-senses")(), L("sh-homeostasis-autonomic")(), L("nb-methods")()] },
  { titleHe: "תאי מערכת העצבים: נוירונים ותאי גליה", items: [L("nb-cells")()] },
  { titleHe: "תקשורת בין נוירונים ורשתות", items: [L("nb-synapse")()] },
  { titleHe: "נוירוטרנסמיטורים: גלוטמט וגאבא, מונואמינים ואצטילכולין", items: [L("ph-synapse")()] },
  { titleHe: "נוירופפטידים ואנדוקנבינואידים", items: [soon("נוירופפטידים ומערכת האנדוקנבינואידים")] },
  { titleHe: "תכונות חשמליות: מוליכות, Nernst ועקומות זרם-מתח", items: [L("ph-membrane-potential")(), L("nb-channels")()] },
  { titleHe: "פוטנציאל פעולה ומודל הודג'קין-האקסלי", items: [L("ph-action-potential")(), L("sh-hodgkin-huxley")()] },
  { titleHe: "הסינפסה: מחזור הווזיקולה, מנגנון האיחוי ושיטות מדידה", items: [L("nb-synapse")(), L("cell-vesicle-transport")("secretion")] },
  { titleHe: "אינטגרציה סינפטית וחישוביות", items: [L("nb-synapse")()] },
  { titleHe: "פלסטיות קצרת-טווח וארוכת-טווח, LTP ולמידה", items: [L("nb-learning-memory")()] },
  { titleHe: "מתא לרשת: מערכת הראייה והרשתית", items: [L("sh-special-senses")()] },
  { titleHe: "התפתחות מערכת העצבים", items: [L("nb-development")(), L("sh-neural-patterning")()] },
  { titleHe: "אינטרוספציה והקשר מוח-גוף", items: [L("nb-neuroimmune")(), soon("אינטרוספציה: איך המוח חש את הגוף")] },
  { titleHe: "מחלות מערכת העצבים: ניווניות ופסיכיאטריות", items: [L("nb-neurodegeneration")(), soon("הפרעות פסיכיאטריות: מנגנונים ביולוגיים")] },
];

export const tauBiochemistryPlan = plan("tau-biochemistry", BIOCHEM, {
  confidence: "official",
  noteHe: "לפי לוח השיעורים בסילבוס המפורט של תשפ\"ז: חלבונים ואנזימים (ד\"ר רובינשטיין), ואחריהם הולכת סיגנלים ומטבוליזם (פרופ' צור).",
  links: [ims("04552548"), detailed("04552548")],
}, "לוח השיעורים הרשמי של סמסטר א' תשפ\"ז.", true);

export const tauZoologyPlan = plan("tau-zoology", ZOOLOGY, {
  confidence: "official",
  noteHe: "לפי טבלת 13 השבועות בסילבוס המפורט של תשפ\"ז.",
  links: [ims("04551569"), detailed("04551569")],
}, "טבלת השבועות הרשמית של סמסטר א' תשפ\"ז.", true);

export const tauPhysiologyPlan = plan("tau-physiology", PHYSIOLOGY, {
  confidence: "suggested",
  noteHe: "הסילבוס המפורט פתוח לתלמידי הקורס בלבד. בדף הרשמי: שני שלישים פיזיולוגיה משווה של בעלי חיים, והשליש האחרון פיזיולוגיה של צמחים. הנושאים הם התוכן המקובל של שני החלקים, בסדר לימוד שלנו.",
  links: [ims("04552552")],
}, "סדר מוצע: אין לוח הרצאות פומבי.");

export const tauCellPlan = plan("tau-cell", CELL, {
  confidence: "suggested",
  noteHe: "הדף הרשמי לא מפרט נושאים, והסילבוס המפורט פתוח לתלמידי הקורס בלבד. הנושאים הם הליבה המקובלת של ביולוגיה של התא, בסדר לימוד שלנו.",
  links: [ims("04551510", "הסילבוס ב-IMS (תשפ\"ו)")],
}, "סדר מוצע: אין לוח הרצאות פומבי.");

export const tauMolecularBiotechPlan = plan("tau-molecular-biotech", MOLBIOTECH, {
  confidence: "syllabus",
  noteHe: "לפי סדר הנושאים בדף הסילבוס הרשמי (עוד לא פורסם סילבוס מפורט).",
  links: [ims("04552549")],
}, "לפי סדר הנושאים בסילבוס הרשמי; אין לוח הרצאות פומבי.");

export const tauPlantMolecularPlan = plan("tau-plant-molecular", PLANT, {
  confidence: "official",
  noteHe: "לפי רשימת 26 ההרצאות בסדרן בדף הסילבוס הרשמי.",
  links: [ims("04551521")],
}, "סדר ההרצאות הרשמי מדף הסילבוס.", true);

// The detailed syllabus also has the dated tutorial table (12 sessions, Itai Zlait and Ofir Sade).
const NEURO_TUT: PlanGroup[] = [
  { titleHe: "ארגון מערכת העצבים: מבט-על על המערכת", items: [L("nb-anatomy-senses")()] },
  { titleHe: "מבנה המוח והאונות: מיפוי אזורים ותפקודים", items: [L("nb-anatomy-senses")(), L("nb-methods")()] },
  { titleHe: "תאי מערכת העצבים: נוירונים ותאי גליה", items: [L("nb-cells")()] },
  { titleHe: "קישוריות במוח: מתא בודד לרשת", items: [L("nb-synapse")()] },
  { titleHe: "תקשורת עצבית: נוירוטרנסמיטורים", items: [L("ph-synapse")()] },
  { titleHe: "פוטנציאל נרנסט, פוטנציאל ממברנה", items: [L("ph-membrane-potential")()] },
  { titleHe: "פוטנציאל פעולה", items: [L("ph-action-potential")(), L("sh-hodgkin-huxley")()] },
  { titleHe: "מחזור וזיקולות סינפטיות והחלבונים הסינפטיים", items: [L("nb-synapse")(), L("cell-vesicle-transport")("secretion")] },
  { titleHe: "אינטגרציה", items: [L("nb-synapse")()] },
  { titleHe: "פלסטיות", items: [L("nb-learning-memory")()] },
  { titleHe: "נוירופפטידים ואנדוקנבינואידים: מסרים מודולטוריים", items: [soon("נוירופפטידים ומערכת האנדוקנבינואידים")] },
  { titleHe: "שאלות וחזרה", items: [L("nb-synapse")(), L("ph-action-potential")()] },
];

export const tauNeurobiologyPlan: CoursePlan = {
  ...plan("tau-neurobiology", NEURO, {
    confidence: "official",
    noteHe: "לפי לוח המפגשים בסילבוס המפורט של תשפ\"ז (פרופ' רולס ופרופ' אשרי).",
    links: [ims("04552237"), detailed("04552237")],
  }, "לוח המפגשים והתרגולים הרשמי של סמסטר א' תשפ\"ז.", true),
  tutorialOrder: {
    confidence: "official",
    noteHe: "טבלת 12 התרגולים המתוארכת בסילבוס המפורט של תשפ\"ז.",
    links: [detailed("04552237")],
  },
  tutorials: sessionsFromTopics(NEURO_TUT),
};
