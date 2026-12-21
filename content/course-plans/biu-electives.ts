import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// Bar-Ilan — Life Sciences electives (year 3), phase B (2026-12-06).
// Bar-Ilan publishes no elective syllabi on the sync path (course catalog behind bot protection — not bypassed), so:
// 1. The list and official names: the faculty's elective page (node/7904, 2021), the year-3 track page (node/7869,
//    2025) and the תשפ"ז year-3 timetable (numbers). Only courses with a sign of being taught recently were kept
//    (in the תשפ"ז timetable or with student material from 2021–2026).
// 2. Syllabi: the faculty's syllabus page for the non-thesis MSc track (node/6562, now removed; Internet Archive copy of
//    2026-01) links per-course syllabus files. They are from תשע"ו–תשע"ז, so their lecture tables are "official-past"
//    and old; for every course the newest student material (the public student drive) was checked against them.
// 3. No syllabus: the order of the lecture headings in the newest student summary ("students"), or — when only exam
//    reconstructions exist — our order of the topics the official name and the public exam reconstructions show
//    ("suggested"). Student files are evidence of scope only; nothing from them is copied to the site.
// Not mapped: 80338 (cellular neurophysiology), 80540 (behavioral ecology), 80559 (lab on a chip), 80399, 80327 —
// no description or student material found; 80352 (medical microbiology) and 80373 (phytopathology) — pathogen
// courses, left for a separate session; labs (80528, 80567), seminars, Eilat and Volcani courses.

const FAC = { labelHe: "רשימת קורסי הבחירה של הפקולטה", url: "https://life-sciences.biu.ac.il/node/7904" };
const wb = (f: string) => `https://web.archive.org/web/2026/https://life-sciences.biu.ac.il/files/life-sciences/shared/${f}`;
const live = (f: string) => `https://life-sciences.biu.ac.il/sites/life-sciences/files/shared/${f}`;
const old = (url: string, year: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "official-past",
  noteHe: `לפי טבלת השיעורים בסילבוס הרשמי של הקורס משנת ${year} (ישן; ייתכנו שינויים מאז).${extra}`,
  links: [{ labelHe: `הסילבוס (${year})`, url }, FAC],
});
const sylTopics = (url: string, year: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "syllabus",
  noteHe: `לפי סדר הנושאים בסילבוס הרשמי משנת ${year}; אין בו טבלת שיעורים.${extra}`,
  links: [{ labelHe: `הסילבוס (${year})`, url }, FAC],
});
const students = (year: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "students",
  noteHe: `לפי סדר ההרצאות בסיכום של סטודנטים בקורס (${year}); אין סילבוס פומבי.${extra}`,
  links: [FAC],
});
const named = (extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "suggested",
  noteHe: `אין סילבוס פומבי: הנושאים לפי שם הקורס הרשמי ושחזורי מבחנים פומביים של סטודנטים; הסדר שלנו.${extra}`,
  links: [FAC],
});
const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"]): CoursePlan => {
  const official = lectureOrder?.confidence === "official-past";
  return {
    courseSlug,
    lectureOrder,
    tutorialOrder: null,
    schedule: official ? "official" : "suggested",
    scheduleNoteHe: official ? "לפי טבלת השיעורים בסילבוס ישן של הקורס." : "אין לוח הרצאות רשמי פומבי.",
    topics,
    lectures: sessionsFromTopics(topics),
    tutorials: [],
  };
};

// ---- with an official (older) syllabus ----

export const biuPlantStressPlan = plan("biu-plant-stress", [
  { titleHe: "מבוא: עקה, אילוצים סביבתיים וקטגוריות של תגובה", items: [L("pp-water-balance")(), L("pp-biotic-stress")()] },
  { titleHe: "עקה חמצונית ומולקולות חמצן פעיל באיתות", items: [L("sh-oxidative-folding")()] },
  { titleHe: "מליחות ואיבוד מים", items: [L("pp-water-balance")(), L("pp-water-cells")()] },
  { titleHe: "ABA בתגובה לעקות: קינאזות, פוספטאזות ופקטורי שעתוק", items: [L("pp-aba-ethylene")()] },
  { titleHe: "חישת אור: פיטוכרום וקריפטוכרום", items: [L("pp-photoreceptors")()] },
  { titleHe: "הורמונים בהסתגלות לעקות: ג'סמונית, סליצילית, ציטוקינינים ואתילן", items: [L("pp-biotic-stress")(), L("pp-cytokinin-gibberellin")()] },
  { titleHe: "צמח-פתוגן: הכרה, הגנה ומוות תאי מתוכנת", items: [L("pp-biotic-stress")(), L("cell-death")()] },
  { titleHe: "עקת חום וחלבוני heat shock", items: [L("protein-folding")()] },
  { titleHe: "הזדקנות ומוות תאי בצמחים; יישומים בהנדסה גנטית", items: [L("cell-death")(), L("pp-research-tools")()] },
], old(wb("8032401.doc"), "תשע\"ו", " ציון: מטלה 100%."));

export const biuLearningMemoryPlan = plan("biu-learning-memory", [
  { titleHe: "מושגי יסוד בחקר המוח", items: [L("nb-cells")(), L("nb-synapse")()] },
  { titleHe: "סוגי זיכרון, ההיפוקמפוס וזיכרון בבני אדם", items: [L("nb-learning-memory")()] },
  { titleHe: "המנגנון המולקולרי של הזיכרון וצורת הנוירון", items: [L("nb-learning-memory")(), L("ph-synapse")()] },
  { titleHe: "נוירוגנזה", items: [L("sc-adult")()] },
  { titleHe: "מבחנים קוגניטיביים", items: [L("nb-methods")()] },
  { titleHe: "זיכרון והזדקנות; תסמונת פוסט-טראומטית", items: [L("nb-neurodegeneration")(), L("sh-psychiatric")()] },
  { titleHe: "מנגנוני למידה בסיסיים המשותפים לכל האורגניזמים", items: [L("nb-learning-memory")()] },
  { titleHe: "מוח ומערכת החיסון; מעי וזיכרון", items: [L("nb-neuroimmune")(), L("sh-interoception")(), L("pg-microbiome")()] },
], old(wb("8033301.docx"), "תשע\"ו", " ציון: בחינה 100%."));

export const biuDifferentiationEpigeneticsPlan = plan("biu-differentiation-epigenetics", [
  { titleHe: "מבוא: אפיגנטיקה וגנומיקה", items: [L("gx-epigenetics")()] },
  { titleHe: "מתילציה של DNA בצמחים וביונקים, מבט גנומי ובקרה על ידי RNA", items: [L("gx-chromatin-modifications")(), L("gx-epigenetics")(), L("gx-ncrna")()] },
  { titleHe: "מתילציה בהתמיינות", items: [L("gx-epigenetics")()] },
  { titleHe: "שינויים בהיסטונים וצירופיהם לאורך הגנום", items: [L("gx-chromatin-modifications")()] },
  { titleHe: "פקטורי שעתוק והגדרת אתרי בקרה בגנום", items: [L("gx-transcription-factors")(), L("gx-genomic-tracks")()] },
  { titleHe: "אפיגנטיקה בתאי גזע של צמחים ושל בעלי חיים", items: [L("pp-development")(), L("sc-embryonic")()] },
  { titleHe: "ארגון הגנום בתלת-ממד ובקרתו", items: [L("gx-genome-wide")()] },
], old(wb("8034101.docx"), "תשע\"ו", " במדור הגנטיקה של שנה ג."));

export const biuDigestionPlan = plan("biu-digestion", [
  { titleHe: "אנטומיה של צינור העיכול ועצבובו; הפה והוושט", items: [L("sh-digestion")(), L("sh-homeostasis-autonomic")()] },
  { titleHe: "הקיבה: עיכול, בקרה עצבית והורמונלית, הורמוני רעב ושובע", items: [L("sh-digestion")(), L("md-fed-fasted")()] },
  { titleHe: "הכבד, כיס המרה והלבלב", items: [L("sh-digestion")(), L("en-pancreas")(), L("sh-iron")()] },
  { titleHe: "המעי הדק והגס: פירוק וספיגה; ליפופרוטאינים", items: [L("sh-digestion")(), L("met-lipids-cholesterol")()] },
  { titleHe: "מערכת ההפרשה: סינון בכליה וספיגה לאורך הנפרון", items: [L("ph-kidney-filtration")(), L("ph-kidney-tubules")()] },
], old(live("8034501.pdf"), "תשע\"ז", " ציון: בחינה אמריקאית 100%. שחזורי מבחנים עד 2026 כוללים שאלות על הכליה."));

export const biuEndocrinologyPlan = plan("biu-endocrinology", [
  { titleHe: "מבוא ושיטות מחקר: גילוי הסקרטין והאינסולין", items: [L("en-intro")(), L("en-methods")()] },
  { titleHe: "ההיפותלמוס וההיפופיזה", items: [L("en-pituitary")()] },
  { titleHe: "נוירופפטידים, הורמונים וקולטנים", items: [L("en-receptors")(), L("sh-neuromodulators")()] },
  { titleHe: "התפתחות זוויגית ואירגון המוח", items: [L("hg-sex-determination")(), L("en-puberty")()] },
  { titleHe: "מערכות הרבייה הזכרית והנקבית", items: [L("en-reproduction")(), L("en-hpg")()] },
  { titleHe: "הורמונים והתנהגות הורית וחברתית: oxytocin, טסטוסטרון, קורטיזול", items: [L("sh-neuromodulators")(), L("en-adrenal")()] },
  { titleHe: "בקרה היפותלמית של צריכת מזון: orexin, MCH ו-leptin", items: [L("md-obesity")(), L("sh-brain-energy")()] },
  { titleHe: "השעון הביולוגי, melatonin, שינה וערות", items: [L("sh-animal-clocks")()] },
  { titleHe: "עקה וגלוקוקורטיקואידים; בלוטת התריס", items: [L("en-adrenal")(), L("en-thyroid")()] },
], old(wb("8034901.docx"), "תשע\"ו", " ציון: בחינה 100%. סיכום סטודנטים מ-2022 מראה אותם נושאים, ובנוסף בלוטת התריס."));

export const biuMolVirologyPlan = plan("biu-mol-virology", [
  { titleHe: "מנגנוני התרבות: הכפלת הגנום, שעתוק וביטוי חלבונים", items: [L("vr-genome-replication")(), L("vr-dna-expression")(), L("vr-rna-expression")()] },
  { titleHe: "אינטראקציות עם מנגנוני בקרה בתא; miRNA ונגיפים", items: [L("vr-animal-defenses")(), L("gx-ncrna")()] },
  { titleHe: "פתוגנזה ואלימות; מסלול האינטרפרון", items: [L("sh-viral-disease")(), L("vr-animal-defenses")()] },
  { titleHe: "משפחות נבחרות: Retroviridae, Herpesviridae ועוד", items: [L("sh-retroviruses")(), L("vr-latency")()] },
  { titleHe: "תרכיבים ותרופות אנטי-נגיפיות", items: [L("im-infection")(), L("sh-retroviruses")()] },
  { titleHe: "נגיפים והתמרה סרטנית", items: [L("ca-viruses")()] },
  { titleHe: "שיטות מחקר, אבחון וגילוי נגיפים", items: [L("vr-methods")()] },
  { titleHe: "נגיפים ככלי מחקר וריפוי גני", items: [L("sh-gene-therapy")()] },
], sylTopics(wb("8035701.doc"), "תשע\"ז", " ציון: בחינה אמריקאית 100%."));

export const biuRnaWorldPlan = plan("biu-rna-world", [
  { titleHe: "מגוון ה-RNA בתא, שינויים כימיים ושיטות", items: [L("rn-m6a")(), L("bi-rnaseq")()] },
  { titleHe: "Self-splicing: אינטרונים מקבוצה I ו-II", items: [L("rn-ribozymes")()] },
  { titleHe: "שחבור pre-mRNA ושחבור חלופי", items: [L("mol-rna-processing")(), L("gx-alternative-splicing")()] },
  { titleHe: "Trans-splicing ו-RNA editing", items: [L("mol-rna-processing")()] },
  { titleHe: "יצירת קצה 3' ו-polyadenylation", items: [L("mol-rna-processing")()] },
  { titleHe: "יציבות mRNA, ה-exosome ובקרת תרגום", items: [L("gx-translation-control")()] },
  { titleHe: "RNAi ו-microRNA", items: [L("gx-ncrna")()] },
], old(wb("8036701.doc"), "תשע\"ו"));

export const biuPtmPlan = plan("biu-ptm", [
  { titleHe: "מבוא לשינויים שלאחר תרגום", items: [L("covalent-regulation")()] },
  { titleHe: "ספציפיות אנזים-סובסטרט", items: [L("covalent-regulation")(), L("cell-signaling-principles")()] },
  { titleHe: "חלבוני פיגום (scaffold)", items: [L("cell-rtk")()] },
  { titleHe: "אצטילציה ובקרת ביטוי גנים", items: [L("gx-chromatin-modifications")()] },
  { titleHe: "גילוי מערכת ה-ubiquitin ומערכת ה-ubiquitin", items: [L("ub-history")(), L("ub-conjugation")(), L("ub-code")()] },
  { titleHe: "פירוק חלבונים וחד-כיווניות", items: [L("ub-proteasome")(), L("ub-cell-cycle")()] },
  { titleHe: "SUMO ומעגל Ran; neddylation; ISG15 ו-FAT10", items: [L("ub-like")(), L("cell-nuclear-mito-import")(), L("ub-immune")()] },
  { titleHe: "שיטות כמותיות לחקר PTMs", items: [L("protein-methods")()] },
], old(wb("8038001.doc"), "תשע\"ו"));

export const biuSociomicrobiologyPlan = plan("biu-sociomicrobiology", [
  { titleHe: "היסטוריה של הסוציומיקרוביולוגיה ותקשורת בין חיידקים", items: [L("mv-ecology")()] },
  { titleHe: "Quorum sensing ב-Vibrio וסימביוזה בדיונון", items: [L("mv-ecology")(), L("sh-mutualism-parasitism")()] },
  { titleHe: "Quorum sensing ואלימות: V. cholerae ו-P. aeruginosa", items: [L("pg-evasion-regulation")()] },
  { titleHe: "תקשורת בפפטידים ומוות תאי מתוכנת בחיידקים", items: [L("mv-ecology")()] },
  { titleHe: "מעכבי quorum sensing ו\"רמאות\" בחיידקים", items: [L("mv-antibiotics")(), L("ev-social")()] },
  { titleHe: "ביופילם: היווצרות, עמידות, שיתוף פעולה וחומרים נגד ביופילם", items: [L("mv-ecology")(), L("pg-antimicrobials")()] },
], old(live("8038701.rtf"), "תשע\"ו"));

export const biuAgingPlan = plan("biu-aging", [
  { titleHe: "תאוריות אבולוציוניות של הזדקנות", items: [L("sh-aging")()] },
  { titleHe: "מנגנונים מולקולריים של הזדקנות", items: [L("sh-aging")(), L("gx-chromatin-modifications")()] },
  { titleHe: "הזדקנות בשמרים ובמודלים של בעלי חיים", items: [L("sh-aging")()] },
  { titleHe: "מטבוליזם והזדקנות: הגבלה קלורית, אינסולין ו-IGF1", items: [L("sh-aging")(), L("md-master-regulators")()] },
  { titleHe: "יציבות גנטית, טלומרים והזדקנות", items: [L("mol-repair")(), L("mol-replication-origins")()] },
  { titleHe: "מחלות תלויות גיל ומחלות של הזדקנות מואצת", items: [L("sh-aging")()] },
], old(wb("8051401.pdf"), "תשע\"ו", " ציון: בחינה 100%. סיכומי סטודנטים מ-2021 מוסיפים את SIRT1/SIRT6 ופעילות גופנית."));

export const biuNucleusPlan = plan("biu-nucleus", [
  { titleHe: "הקדמה על הגרעין", items: [L("cell-nuclear-mito-import")()] },
  { titleHe: "מבנה הכרומטין והמרחב הבין-כרומטיני", items: [L("mol-chromatin")(), L("gx-genome-wide")()] },
  { titleHe: "מיקום גנים בגרעין", items: [L("gx-genome-wide")()] },
  { titleHe: "דינמיקה של כרומטין, DNA, שעתוק והכפלה", items: [L("sh-protein-methods-dynamics")(), L("mol-transcription-euk")(), L("mol-replication-origins")()] },
  { titleHe: "מבנים גרעיניים", items: [L("sh-idps-condensates")()] },
  { titleHe: "פריפריית הגרעין ומטריקס הגרעין", items: [L("sh-lamina-peroxisome")()] },
], old(wb("8052001.doc"), "תשע\"ו"));

export const biuAddictionPlan = plan("biu-addiction", [
  { titleHe: "סיווג הסמים הממכרים", items: [L("sh-psychiatric")()] },
  { titleHe: "חיזוק ותגמול חיובי ושלילי", items: [L("sh-psychiatric")()] },
  { titleHe: "מודלים של התמכרות בבעלי חיים", items: [L("nb-methods")()] },
  { titleHe: "הדמיית המוח בתגובה לסמים", items: [L("sh-mri")()] },
  { titleHe: "השפעת הסמים על הסביבה הנוירוכימית", items: [L("nb-synapse")(), L("ph-synapse")()] },
  { titleHe: "פלסטיות עצבית אחרי חשיפה ממושכת", items: [L("nb-learning-memory")()] },
  { titleHe: "מנגנוני פעולה של סמים מסוימים", items: [L("sh-neuromodulators")(), L("sh-psychiatric")()] },
], old(live("8052101.rtf"), "תשע\"ו", " שחזורי מבחנים: incentive sensitization, קולטני D2, אופיאטים וסבילות מותנית."));

export const biuCancerImmunologyPlan = plan("biu-cancer-immunology", [
  { titleHe: "מבוא", items: [L("ca-immunology")()] },
  { titleHe: "עיבוד והצגת אנטיגנים", items: [L("im-mhc")()] },
  { titleHe: "זיהוי אנטיגנים סרטניים", items: [L("ca-immunology")()] },
  { titleHe: "פיקוח חיסוני", items: [L("ca-immunology")()] },
  { titleHe: "מנגנוני התחמקות של הגידול", items: [L("ca-microenvironment")()] },
  { titleHe: "מנגנונים אפקטוריים של מערכת החיסון", items: [L("im-effector")()] },
  { titleHe: "אימונותרפיה: מבוא, נוגדנים וציטוקינים", items: [L("dg-immunotherapy")(), L("dg-targeted-antibodies")()] },
  { titleHe: "טיפול תאי בסרטן והעתיד", items: [L("dg-engineered-t-cells")()] },
], old(live("8052401.rtf"), "תשע\"ו", " סיכומי סטודנטים מ-2023 מראים אותו מבנה."));

export const biuCellStressPlan = plan("biu-cell-stress", [
  { titleHe: "עקרונות שמירת ההומאוסטזיס בתא", items: [L("sh-homeostasis-autonomic")()] },
  { titleHe: "תגובת ה-UPR ב-ER", items: [L("cell-quality-control")(), L("sh-oxidative-folding")()] },
  { titleHe: "heat shock response ותגובת ה-UPR במיטוכונדריה", items: [L("protein-folding")()] },
  { titleHe: "עקה חמצונית", items: [L("sh-oxidative-folding")()] },
  { titleHe: "מחסור באנרגיה, עקת קור והיפוקסיה", items: [L("md-master-regulators")(), L("ca-microenvironment")()] },
  { titleHe: "עקה פסיכולוגית", items: [L("en-adrenal")()] },
  { titleHe: "עקה בזקנה", items: [L("sh-aging")()] },
], old(wb("8055401.docx"), "תשע\"ו", " סיכום סטודנטים מתשפ\"א-תשפ\"ב מראה אותו סדר."));

export const biuSocialBehaviorPlan = plan("biu-social-behavior", [
  { titleHe: "מגוון התנהגויות חברתיות בבעלי חיים", items: [L("ev-social")(), L("sh-behavioral-ecology")()] },
  { titleHe: "פרדיגמות לחקר התנהגות חברתית במעבדה", items: [L("nb-methods")()] },
  { titleHe: "הבסיס הגנטי והנוירוגנטי של התנהגות", items: [L("hg-behavior")(), L("sh-neuromodulators")()] },
], sylTopics(live("8036001.docx"), "2014", " ציון: בחינה 100%."));

// ---- order from the newest student summaries ----

export const biuGrowthDeathPlan = plan("biu-growth-death", [
  { titleHe: "משוואת בקרת הגדילה: התרבות מול מוות", items: [L("cell-cycle-control")()] },
  { titleHe: "המסלול הפנימי ומשפחת BCL-2; caspases", items: [L("cell-death")()] },
  { titleHe: "המסלול החיצוני: קולטני מוות", items: [L("cell-death")()] },
  { titleHe: "שיטות למדידת אפופטוזיס", items: [L("cell-death")(), L("cell-methods")()] },
  { titleHe: "אונקוגנים ו-p53", items: [L("ca-p53-apoptosis")()] },
  { titleHe: "התרבות: מחזור התא, CDK4/6, RB ו-E2F", items: [L("cell-cycle-control")(), L("ca-rb-cell-cycle")()] },
  { titleHe: "MYC", items: [L("ca-oncogenes")()] },
  { titleHe: "נזק ל-DNA ומחזור התא", items: [L("mol-repair")(), L("ca-p53-apoptosis")()] },
  { titleHe: "תרופות אנטי-סרטניות", items: [L("ub-cancer-death")()] },
], students("תשפ\"ו"));

export const biuBrainFunctionsPlan = plan("biu-brain-functions", [
  { titleHe: "תנועה: המוחון והגרעינים הבסיסיים", items: [L("sh-motor-control")()] },
  { titleHe: "סמים פסיכואקטיביים והמערכת הפפטידרגית", items: [L("sh-psychiatric")(), L("sh-neuromodulators")()] },
  { titleHe: "פרקינסון וטיפולים בו", items: [L("nb-neurodegeneration")()] },
  { titleHe: "שינה וחלימה", items: [L("sh-animal-clocks")()] },
  { titleHe: "דיכאון, סכיזופרניה ותרופות", items: [L("sh-psychiatric")()] },
  { titleHe: "אפילפסיה", items: [L("nb-channels")()] },
  { titleHe: "תאי גזע במוח", items: [L("sc-adult")()] },
], students("סיכום ללא שנה", " שחזורי מבחנים 2019–2023: אמריקאי, כולל בחנים."));

export const biuNeuroimmunologyPlan = plan("biu-neuroimmunology", [
  { titleHe: "יסודות הנוירואימונולוגיה", items: [L("nb-neuroimmune")(), L("im-intro")()] },
  { titleHe: "עצבוב מערכת החיסון ונוירוטרנסמיטורים בתאי החיסון", items: [L("sh-homeostasis-autonomic")(), L("nb-neuroimmune")()] },
  { titleHe: "נוירוטרופינים", items: [L("nb-development")()] },
  { titleHe: "מחסום דם-מוח", items: [L("nb-neuroimmune")()] },
  { titleHe: "תאי גליה: אסטרוציטים ומיקרוגליה", items: [L("nb-cells")()] },
  { titleHe: "מחלות נוירודגנרטיביות וטרשת נפוצה", items: [L("nb-neurodegeneration")(), L("im-tolerance")()] },
], students("2023"));

export const biuDrugDevelopmentPlan = plan("biu-drug-development", [
  { titleHe: "מבוא: פיתוח תרופות, החזר השקעה ומולקולות חדשות", items: [L("dg-foundations")()] },
  { titleHe: "ביולוגיה מערכתית ולוח הזמנים של פיתוח תרופה; פיתוח תרכיב הקורונה", items: [L("sy-information")(), L("im-infection")()] },
  { titleHe: "ניסויים בתפוקה גבוהה, מערכי DNA ו-FDR", items: [L("sh-genomics-data")(), L("bi-stats-exploration")()] },
  { titleHe: "מוטיבים ברשתות בקרה ותורת הגרפים", items: [L("sy-response-feedback")(), L("bi-networks")(), L("cb-networks")()] },
  { titleHe: "גילוי מוביל, רשתות בייסיאניות ותורת המידע", items: [L("sy-information")()] },
  { titleHe: "נוגדנים כתרופות", items: [L("dg-targeted-antibodies")()] },
  { titleHe: "סמנים ביולוגיים, רגולציה ושרשרת הערך", items: [L("hg-diagnosis")(), L("dg-personalized")()] },
], students("2021"));

export const biuDiseasedBrainPlan = plan("biu-diseased-brain", [
  { titleHe: "שבץ וחבלת ראש", items: [L("sh-vessels")(), L("nb-anatomy-senses")()] },
  { titleHe: "הזדקנות, דמנציה ואלצהיימר", items: [L("nb-neurodegeneration")()] },
  { titleHe: "פרקינסון ומחלות חוט השדרה", items: [L("nb-neurodegeneration")(), L("sh-motor-control")()] },
  { titleHe: "הנטינגטון", items: [L("hg-repeats")()] },
  { titleHe: "סרטן במערכת העצבים ומחלות זיהומיות", items: [L("ca-nature")(), L("sh-viral-disease")()] },
  { titleHe: "מחלות התפתחותיות", items: [L("nb-development")()] },
  { titleHe: "הפרעות אישיות, דיכאון וסכיזופרניה", items: [L("sh-psychiatric")()] },
  { titleHe: "אפילפסיה וטורט", items: [L("nb-channels")(), L("sh-motor-control")()] },
  { titleHe: "מחלות של מערכת הנשימה", items: [L("sh-respiration")()] },
], students("2022", " רשימת הנושאים נמסרה בהרצאה הראשונה; בחינה אמריקאית בחומר סגור."));

// ---- no syllabus: topics from the official name and public exam reconstructions ----

export const biuCellGeneTherapyPlan = plan("biu-cell-gene-therapy", [
  { titleHe: "טיפול גנטי: וקטורים, מטען ודרכי מסירה", items: [L("sh-gene-therapy")()] },
  { titleHe: "עריכת גנום", items: [L("gx-crispr-tools")()] },
  { titleHe: "עריכת גנום נגד זיהום: CRISPR ו-HIV", items: [L("sh-retroviruses")()] },
  { titleHe: "השתלת מח עצם ותאי גזע בוגרים", items: [L("sc-adult")()] },
  { titleHe: "תאי גזע, ריפרוגרמינג וטיפול תאי", items: [L("sc-reprogramming")(), L("sc-therapy")()] },
  { titleHe: "מתילציה בהתפתחות העוברית ותאי מין מתאי גזע", items: [L("hg-imprinting")(), L("sh-gametogenesis-fertilization")()] },
  { titleHe: "פוטנציאל הרגנרציה", items: [L("dv-regeneration")()] },
  { titleHe: "הנדסת רקמות ואורגנואידים", items: [L("sc-engineering")()] },
  { titleHe: "תאי T מהונדסים", items: [L("dg-engineered-t-cells")()] },
], named(" סיכום סטודנטים מ-2025."));

export const biuMicrobiomeHostPlan = plan("biu-microbiome-host", [
  { titleHe: "המיקרוביום האנושי: הרכב, רכישה ושיטות", items: [L("pg-microbiome")(), L("bi-microbiome")()] },
  { titleHe: "מיקרוביום ומערכת החיסון: Treg, Th17 ו-SFB", items: [L("im-infection")(), L("im-cytokines")(), L("im-tolerance")()] },
  { titleHe: "חדירות המעי ותאי הגזע של המעי", items: [L("sh-digestion")(), L("sc-adult")()] },
  { titleHe: "מיקרוביום וסרטן", items: [L("ca-immunology")()] },
], named(" בשחזורים: ניסויים בעכברים נטולי חיידקים וחומצות שומן קצרות."));

export const biuReproductionPlan = plan("biu-reproduction", [
  { titleHe: "קביעת מין ראשונית ושניונית ביונקים", items: [L("hg-sex-determination")()] },
  { titleHe: "ציר הרבייה והמחזור", items: [L("en-hpg")(), L("en-reproduction")()] },
  { titleHe: "גמטוגנזה, PGC והפריה; מניעת פוליספרמיה והפריה בקיפוד ים", items: [L("sh-gametogenesis-fertilization")(), L("z-embryology")()] },
  { titleHe: "מורפוגנים ואנהנסרים בהתמיינות", items: [L("dv-principles")(), L("gx-cis-elements")()] },
  { titleHe: "חלוקות ראשונות, החלטת הגורל הראשונה, השרשה וההיריון", items: [L("sc-embryonic")(), L("dv-vertebrate-axes")(), L("en-pregnancy")()] },
  { titleHe: "שיבוט, תאי ESC ו-iPSC", items: [L("sc-reprogramming")()] },
  { titleHe: "שיטות: cre/loxP ומדידת RNA", items: [L("sh-transgenic-mice")(), L("gx-expression-data")()] },
], named(" שחזורים מ-2021 עד תשפ\"ו."));

export const biuHematologicMalignanciesPlan = plan("biu-hematologic-malignancies", [
  { titleHe: "המטופואזה וסיווג הממאירויות", items: [L("ph-blood")(), L("sh-heme-malignancies")("classification")] },
  { titleHe: "טרנסלוקציות בלוקמיות: BCR-ABL ו-PML-RARA", items: [L("sh-heme-malignancies")("cml"), L("sh-heme-malignancies")("apl-all"), L("ca-oncogenes")(), L("dg-gleevec")()] },
  { titleHe: "לימפומות: תאי B, מרכז הנבט ו-somatic hypermutation", items: [L("sh-heme-malignancies")("germinal-center"), L("sh-heme-malignancies")("lymphomas"), L("sh-heme-malignancies")("cll"), L("im-b-cells")(), L("im-ig-genetics")()] },
  { titleHe: "מיאלומה נפוצה ונוגדנים לטיפול", items: [L("sh-heme-malignancies")("myeloma"), L("dg-targeted-antibodies")()] },
  { titleHe: "אבחון ותסמונות נטייה: Fanconi", items: [L("hg-diagnosis")(), L("ub-genome")(), L("mol-repair")()] },
], named(" שחזורים מ-2012 עד 2022."));

export const biuIonChannelsPlan = plan("biu-ion-channels", [
  { titleHe: "פוטנציאל המנוחה ופוטנציאל הפעולה", items: [L("ph-membrane-potential")(), L("ph-action-potential")()] },
  { titleHe: "מבנה ובקרה של תעלות תלויות מתח", items: [L("nb-channels")(), L("sh-hodgkin-huxley")()] },
  { titleHe: "תעלות תלויות ליגנד: NMDA וחסימת מגנזיום; nAChR ורעלנים", items: [L("ph-synapse")(), L("ph-skeletal-muscle")()] },
  { titleHe: "שיטות מדידה", items: [L("nb-methods")()] },
  { titleHe: "מחלות תעלות: אפילפסיה, hyperPP", items: [L("nb-channels")()] },
], named(" שחזורים עד 2019."));

export const biuHumanMachinePlan = plan("biu-human-machine", [
  { titleHe: "מערכת העצבים: מבנה, קורטקס, קרומי המוח ונוזל השדרה", items: [L("nb-anatomy-senses")(), L("ph-membrane-potential")()] },
  { titleHe: "גירוי נוירונים באלקטרודה: זרם קיבולי ופאראדי", items: [L("sh-neuroprosthetics")("neuron-basics"), L("sh-neuroprosthetics")("electrode-interface"), L("sh-neuroprosthetics")("arrays"), L("ph-action-potential")(), L("nb-methods")()] },
  { titleHe: "ראייה ביונית ושתל השבלול", items: [L("sh-neuroprosthetics")("vision"), L("sh-neuroprosthetics")("hearing"), L("sh-special-senses")()] },
  { titleHe: "ממשקי מוח-מחשב לתנועה", items: [L("sh-neuroprosthetics")("bci"), L("sh-motor-control")(), L("sh-neural-networks")()] },
  { titleHe: "גירוי מוחי עמוק בפרקינסון", items: [L("sh-neuroprosthetics")("dbs"), L("nb-neurodegeneration")()] },
], named(" שחזור 2022."));

export const biuBiospherePlan = plan("biu-biosphere", [
  { titleHe: "אנרגיה לחיים: קרינה והמקור ליסודות", items: [L("ev-origins")()] },
  { titleHe: "פוטוסינתזה ויעילותה", items: [L("pp-light-reactions")(), L("met-photosynthesis")()] },
  { titleHe: "זרימת אנרגיה ומחזורים ביוגיאוכימיים", items: [L("ec-energy-flow")(), L("ec-biogeochemical")()] },
  { titleHe: "אדפטציה ואקלימציה", items: [L("ec-adaptations")()] },
  { titleHe: "הכחדות המוניות ותיארוך", items: [L("ev-animals")(), L("ev-origins")()] },
  { titleHe: "ביומות, אקלים והשפעת האדם", items: [L("ec-biomes")(), L("ec-human-impact")()] },
], named(" שחזור 2022: 25 שאלות, מחשבון."));

export const biuMedicalCannabisPlan = plan("biu-medical-cannabis", [
  { titleHe: "צמח הקנאביס: מקור, מבנה, פריחה וגידול", items: [L("sh-cannabis")("plant"), L("sh-cannabis")("cultivation"), L("pp-flowering")()] },
  { titleHe: "טריכומות וסינתזת הקנבינואידים", items: [L("sh-cannabis")("trichomes"), L("sh-cannabis")("biosynthesis"), L("sh-plant-anatomy-metabolites")()] },
  { titleHe: "מחלות: קימחון", items: [L("sh-cannabis")("diseases"), L("sh-fungi")()] },
  { titleHe: "אנליזה של קנבינואידים", items: [L("sh-cannabis")("analysis")] },
  { titleHe: "המערכת האנדוקנבינואידית וקולטני CB", items: [L("sh-cannabis")("pharmacology"), L("sh-neuromodulators")()] },
], named(" שחזור תשפ\"ב."));

export const biuWholeOrganismPlan = plan("biu-whole-organism", [
  { titleHe: "מודלים של בעלי חיים: זבוב, נמטודה, דג וטוניקטה", items: [L("dv-fly-axes")(), L("dv-worm")(), L("z-chordates")()] },
  { titleHe: "גני Hox", items: [L("dv-hox")()] },
  { titleHe: "גנטיקה קדימה ומוטגנזה", items: [L("dv-genes")(), L("sh-transgenic-mice")()] },
  { titleHe: "שעונים ביולוגיים במודלים; קריפטוכרום", items: [L("sh-animal-clocks")(), L("pp-photoreceptors")()] },
  { titleHe: "אופטוגנטיקה וכלי מחקר בארבידופסיס", items: [L("nb-methods")(), L("pp-research-tools")()] },
  { titleHe: "מודל לתסמונת Kallmann", items: [L("en-hpg")()] },
  { titleHe: "מודלים של מחלות: אלצהיימר", items: [L("nb-neurodegeneration")()] },
], named(" שחזורים 2013 ו-2023."));

export const biuAdvancedGeneticsPlan = plan("biu-advanced-genetics", [
  { titleHe: "שמרים כמודל: הזדווגות, טטרדות וסמנים", items: [L("sh-yeast-genetics")("yeast-model"), L("sh-yeast-genetics")("mating-tetrads"), L("sh-yeast-genetics")("markers")] },
  { titleHe: "סריקות גנטיות, קומפלמנטציה וקטלניות סינתטית", items: [L("sh-yeast-genetics")("cloning-by-complementation"), L("sh-yeast-genetics")("genetic-interactions"), L("sh-yeast-genetics")("sga"), L("dv-genes")(), L("nature-of-gene")(), L("mol-repair")()] },
  { titleHe: "אינטראקציות חלבון-חלבון: two-hybrid", items: [L("sh-yeast-genetics")("protein-interactions")] },
  { titleHe: "CRISPR ככלי", items: [L("gx-crispr-tools")()] },
  { titleHe: "טיפול ברמת DNA וברמת RNA", items: [L("sh-gene-therapy")(), L("gx-ncrna")()] },
  { titleHe: "גנומיקה של תאים בודדים", items: [L("bi-singlecell")()] },
], named(" שחזורים 2018–2020."));

export const biuProteomePlan = plan("biu-proteome", [
  { titleHe: "קיפול ובקרת איכות", items: [L("protein-folding")(), L("cell-quality-control")()] },
  { titleHe: "מערכת ה-ubiquitin והפרוטאזום", items: [L("ub-conjugation")(), L("ub-proteasome")()] },
  { titleHe: "אוטופגיה ופירוק בליזוזום", items: [L("md-autophagy")(), L("ub-trafficking")()] },
  { titleHe: "תרופות שפועלות על מערכת הפירוק", items: [L("ub-drugs")()] },
], named(" שם הקורס: \"הפרוטאום התאי: מנגנוני פירוק חלבונים ומסלולי בקרת איכות\"."));

export const biuHeartPlan = plan("biu-heart", [
  { titleHe: "הלב: מבנה, הולכה ומחזור", items: [L("sh-heart")()] },
  { titleHe: "שריר הלב", items: [L("ph-smooth-cardiac-muscle")()] },
  { titleHe: "כלי הדם ולחץ הדם", items: [L("sh-vessels")()] },
], named(" קורס של שעה שבועית."));

export const biuMarineBiologyPlan = plan("biu-marine-biology", [
  { titleHe: "הים כבית גידול", items: [L("ec-biomes")()] },
  { titleHe: "יצרנות ראשונית", items: [L("ec-energy-flow")()] },
  { titleHe: "אלמוגים ונבוביים", items: [L("z-sponges-cnidarians")()] },
  { titleHe: "רכיכות, קווצי עור ודגים", items: [L("sh-molluscs")(), L("sh-echinoderms")(), L("sh-fish-amphibians")()] },
  { titleHe: "האדם והים", items: [L("ec-human-impact")()] },
], named(" שחזור תשפ\"א."));

export const biuTranscriptionControlPlan = plan("biu-transcription-control", [
  { titleHe: "RNA polymerase II ופקטורי השעתוק הכלליים", items: [L("mol-transcription-euk")()] },
  { titleHe: "הפרומוטור המרכזי: TATA, Inr, DPE ו-TCT", items: [L("gx-cis-elements")()] },
  { titleHe: "זרחון ה-CTD", items: [L("mol-transcription-euk")()] },
  { titleHe: "מוטיבים קושרי DNA", items: [L("gx-transcription-factors")()] },
  { titleHe: "כרומטין ושעתוק", items: [L("mol-chromatin")(), L("gx-chromatin-modifications")()] },
  { titleHe: "שיטות: טיהור חלבונים, EMSA, ChIP וגנים מדווחים", items: [L("protein-methods")(), L("mol-transcription-methods")(), L("gx-genomic-tracks")()] },
], named(" סיכום סטודנטים ישן (2013) ושחזור 2019."));
