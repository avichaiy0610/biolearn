import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// BGU — Life Sciences electives, phase B (2026-12-06). The list: catalog תשפ"ו tables 3 ("בחירה מוגברת לפי תחומים")
// and 5 ("בחירה במחלקה לפי תחומים"). Topic lists: the course abstract in the annual catalog (bgu4u), synced by
// scripts/syllabus-fetch.ts; no lecture tables are public, so the order is the abstract's topic order.
// Not mapped: 205.1.9212 (field trips only), 205.1.9101 (one-sentence abstract), labs, research projects, math.
// Not in the catalog this year or last (sync failed, no topics to map): 205.1.3211, 205.1.4561, 205.1.5022, 205.1.7141,
// 205.1.9481, 205.1.1911, 205.1.1671, 205.1.3041, 205.1.2141, 205.2.1601, 369.2.5061, 205.2.9213.
// The marine-biology electives (table 5א, a separate program) are not included yet.

const bgu4u = (code: string) => ({ labelHe: `תקציר הקורס בשנתון (bgu4u, קורס ${code})`, url: "https://bgu4u.bgu.ac.il/html/annual/" });
const bgu = (code: string, year: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "syllabus",
  noteHe: `לפי סדר הנושאים בתקציר הקורס בשנתון (עודכן לאחרונה ב-${year}); לוח הרצאות אינו פומבי.${extra}`,
  links: [bgu4u(code)],
});
const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"]): CoursePlan => ({
  courseSlug,
  lectureOrder,
  tutorialOrder: null,
  schedule: "suggested",
  scheduleNoteHe: "לפי סדר הנושאים בתקציר; אין לוח הרצאות פומבי.",
  topics,
  lectures: sessionsFromTopics(topics),
  tutorials: [],
});

export const bguBirdsPlan = plan("bgu-birds", [
  { titleHe: "טקסונומיה ואבולוציה של העופות; תעופה", items: [L("sh-amniotes")("birds"), L("sh-amniotes")("flight")] },
  { titleHe: "אקולוגיה התנהגותית: ברירה זוויגית, בחירת בית גידול ושיחור מזון", items: [L("sh-sexual-selection")(), L("sh-behavioral-ecology")()] },
  { titleHe: "מערכות חברתיות: טריטוריאליות ומושבות", items: [L("ev-social")(), L("sh-behavioral-ecology")()] },
  { titleHe: "קינון ורבייה: גודל התטולה האופטימלי", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "מחזורי חיים ואוכלוסיות; מלכודות אקולוגיות", items: [L("ec-population-growth")(), L("ec-population-regulation")()] },
  { titleHe: "חברת העופות ויחסי גומלין בין מינים", items: [L("ec-competition")(), L("sh-coexistence")()] },
  { titleHe: "האקולוגיה של הנדידה והחנייה", items: [L("sh-navigation-migration")()] },
  { titleHe: "מקרואקולוגיה: מגוון מינים ודגמי תפוצה", items: [L("ec-diversity")(), L("ec-environment")()] },
  { titleHe: "אקולוגיה יישומית, ממשק ושמירת טבע", items: [L("ec-human-impact")()] },
], bgu("205.1.9141", "2014", " כולל שני סיורים."));

export const bguBehavioralEcologyPlan = plan("bgu-behavioral-ecology", [
  { titleHe: "הנושאים המרכזיים של האקולוגיה ההתנהגותית", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "השיטה ההשוואתית ועצים פילוגנטיים", items: [L("sh-phylogenetics")(), L("sh-evo-methods")()] },
  { titleHe: "ברירה זוויגית ומערכות זיווג", items: [L("sh-sexual-selection")()] },
  { titleHe: "התנהגות חברתית", items: [L("ev-social")()] },
  { titleHe: "שיטות עבודה במחקר שדה; הצעת מחקר", items: [L("sh-field-research")()] },
], bgu("205.1.7112", "2012", " ציון: בחינה 50%, הצעת מחקר קצרה 30%, 4 תרגילים 20%."));

export const bguMobileDnaPlan = plan("bgu-mobile-dna", [
  { titleHe: "אי-יציבות בגנום וסוגי האלמנטים הניידים", items: [L("gx-repeats-mobile")()] },
  { titleHe: "מנגנוני תנועה: טרנספוזונים של DNA ורטרוטרנספוזונים", items: [L("gx-repeats-mobile")(), L("sh-retroviruses")()] },
  { titleHe: "אלמנטים ניידים בחיידקים", items: [L("mv-gene-transfer")()] },
  { titleHe: "תכולת האלמנטים בגנומים השונים", items: [L("gx-genome-structure")(), L("sh-genomics-data")()] },
  { titleHe: "השתקה והגנה על הגנום", items: [L("rn-pirna")(), L("gx-epigenetics")()] },
  { titleHe: "תפקיד אבולוציוני", items: [L("ev-genetic-systems")()] },
], bgu("205.1.3711", "2021"));

export const bguGeneRegulationPlan = plan("bgu-gene-regulation", [
  { titleHe: "מבוא לשעתוק", items: [L("mol-transcription-euk")()] },
  { titleHe: "הגרעין ומבנה הגנום", items: [L("gx-genome-structure")(), L("mol-chromatin")()] },
  { titleHe: "אלמנטים רגולטוריים: promoter, enhancers, repressors, insulators", items: [L("gx-transcription-factors")()] },
  { titleHe: "הכרומטין והמבנה התלת-ממדי שלו בגרעין", items: [L("gx-genome-wide")()] },
  { titleHe: "מתילציה ושינויים בכרומטין", items: [L("gx-chromatin-modifications")(), L("gx-epigenetics")()] },
  { titleHe: "RNA שאינו מקודד", items: [L("gx-ncrna")(), L("rn-lncrna")()] },
  { titleHe: "גישות חישוביות וניסוייות בחקר הבקרה", items: [L("mol-transcription-methods")(), L("bi-rnaseq")()] },
  { titleHe: "רשתות בקרה, התפתחות ומחלות", items: [L("bi-networks")(), L("hg-imprinting")()] },
], bgu("205.1.6111", "2017"));

export const bguProteinsEnzymesPlan = plan("bgu-proteins-enzymes", [
  { titleHe: "מבנה שניוני ושלישוני; השוואת קיפולים", items: [L("protein-structure")()] },
  { titleHe: "ניבוי מבנה שניוני ושלישוני", items: [L("bi-protein-structure")()] },
  { titleHe: "תהליך הקיפול למבנה הטבעי", items: [L("protein-folding")()] },
  { titleHe: "מבנה רבעוני", items: [L("protein-structure")(), L("hemoglobin")()] },
  { titleHe: "קינטיקה של המצב העמיד ושל קדם המצב העמיד", items: [L("enzyme-kinetics")(), L("sh-protein-methods-dynamics")()] },
], bgu("205.1.2381", "2013", " תרגול מחשב שבועי; התרגילים והבחינה באנגלית."));

export const bguAppliedBiochemPlan = plan("bgu-applied-biochem", [
  { titleHe: "מאגרי מידע של חלבונים: רצף, מבנה, הומולוגים", items: [L("bi-databases")(), L("bi-blast")()] },
  { titleHe: "מודל אטומי של חלבון: צפייה, ניתוח והשוואה", items: [L("bi-protein-structure")()] },
  { titleHe: "מערכות ביטוי", items: [L("sh-mol-methods")()] },
  { titleHe: "ניקוי והפרדה של חלבונים", items: [L("protein-methods")()] },
  { titleHe: "נוגדנים במחקר ובתעשייה", items: [L("im-antibodies")(), L("dg-antibodies")()] },
  { titleHe: "התאמת חלבון לתעשייה: ייצוב ושיפור פעילות", items: [L("dg-evolution")(), L("sh-protein-design")()] },
  { titleHe: "אפיון כמותי וספקטרוסקופי; אינטראקציות בין מקרומולקולות", items: [L("sh-protein-methods-dynamics")()] },
], bgu("205.1.9781", "2025"));

export const bguPsychopharmacologyPlan = plan("bgu-psychopharmacology", [
  { titleHe: "יסודות הפרמקולוגיה", items: [L("dg-principles")()] },
  { titleHe: "המוליכים העצביים העיקריים", items: [L("nb-synapse")(), L("sh-neuromodulators")()] },
  { titleHe: "מנגנונים מוחיים של מחלות נפש", items: [L("sh-psychiatric")(), L("hg-behavior")()] },
  { titleHe: "נוגדי דיכאון, תרופות אנטי-פסיכוטיות ותרופות הרגעה", items: [L("sh-psychiatric")("depression"), L("sh-psychiatric")("schizophrenia"), L("sh-psychiatric")("anxiety")] },
  { titleHe: "התמכרות ושינה", items: [L("sh-psychiatric")("addiction")] },
], bgu("205.1.7913", "2015"));

export const bguNeuralNetworksPlan = plan("bgu-neural-networks", [
  { titleHe: "הנוירון כיחידה חישובית", items: [L("sh-hodgkin-huxley")()] },
  { titleHe: "מודל Hopfield וזיכרון אסוציאטיבי", items: [L("sh-neural-networks")("hopfield")] },
  { titleHe: "רשתות מרובות שכבות ו-backpropagation", items: [L("sh-neural-networks")("perceptron"), L("sh-neural-networks")("backprop"), L("sh-machine-learning")()] },
  { titleHe: "תיאוריות דינמיות של חישוביות עצבית וקידוד עצבי", items: [L("sh-neural-networks")("dynamics"), L("sh-neural-networks")("coding")] },
], bgu("205.1.7924", "2022", " ציון: 4 תרגילים ובחינה סופית (50%)."));

export const bguBacterialGeneticsPlan = plan("bgu-bacterial-genetics", [
  { titleHe: "הגן כמקודד לחלבון; מוטציות בחיידקים", items: [L("mutations")(), L("sh-bacterial-genetics-methods")()] },
  { titleHe: "מבחן התנודות; מוטציה ורברסיה; מסלולים מטבוליים", items: [L("mutations")(), L("sh-bacterial-genetics-methods")()] },
  { titleHe: "טרנספורמציה, קוניוגציה, ליזוגניה וטרנסדוקציה; מיפוי", items: [L("mv-gene-transfer")(), L("mv-phages")()] },
  { titleHe: "רקומבינציה בפאגים והמבנה העדין של הגן; פלסמידים", items: [L("mv-phages")(), L("mv-gene-transfer")()] },
  { titleHe: "ויסות פעולת הגן: אופרון הלקטוז ו-attenuation", items: [L("gx-operons")(), L("mol-transcription-prok")()] },
  { titleHe: "מוטגנזה כימית ופיזיקלית", items: [L("mutations")()] },
  { titleHe: "יסודות ההנדסה הגנטית; הגבלה ומודיפיקציה", items: [L("sh-mol-methods")(), L("vr-bacterial-defenses")()] },
], bgu("205.1.1621", "2021"));

export const bguMicrobialEcologyPlan = plan("bgu-microbial-ecology", [
  { titleHe: "הגדרת מין בעולם המיקרוביאלי", items: [L("mv-evolution")()] },
  { titleHe: "הנישה האקולוגית", items: [L("sh-coexistence")()] },
  { titleHe: "יחסי גומלין חיוביים ושליליים בין מיקרואורגניזמים", items: [L("mv-ecology")(), L("sh-mutualism-parasitism")()] },
  { titleHe: "סימביוזה עם מאכסנים רב-תאיים ושינוי מבנה האוכלוסייה", items: [L("pg-microbiome")(), L("bi-microbiome")()] },
], bgu("205.2.2123", "2025"));

export const bguMicrobialEcologyCompPlan = plan("bgu-microbial-ecology-comp", [
  { titleHe: "לינוקס וכלי עבודה בביואינפורמטיקה", items: [L("bi-sequencing")()] },
  { titleHe: "ניתוח קהילות מיקרוביאליות (QIIME)", items: [L("bi-microbiome")()] },
  { titleHe: "עצים פילוגנטיים", items: [L("sh-phylogenetics")()] },
  { titleHe: "השוואת גנומים, אנוטציה והרכבה מנתוני ריצוף", items: [L("sh-genomics-data")(), L("bi-sequencing")()] },
  { titleHe: "הורדת ממדים ושונות בין דוגמאות", items: [L("bi-stats-exploration")()] },
  { titleHe: "תפקודי הקהילה ורשתות אינטראקציה", items: [L("bi-enrichment")(), L("bi-networks")()] },
], bgu("205.2.2124", "2025", " צמוד לקורס אקולוגיה מיקרוביאלית."));

export const bguCellBPlan = plan("bgu-cell-b", [
  { titleHe: "תיקון DNA", items: [L("mol-repair")()] },
  { titleHe: "הזדקנות", items: [L("sh-aging")()] },
  { titleHe: "מטבוליזם וסרטן", items: [L("ca-nature")(), L("ca-multistep")()] },
  { titleHe: "בקרה על מחזור התא", items: [L("cell-cycle-control")()] },
], bgu("205.1.9012", "2018"));

export const bguImmunologyPlan = plan("bgu-immunology", [
  { titleHe: "מבוא: חסינות מולדת ונרכשת", items: [L("im-intro")(), L("im-innate")()] },
  { titleHe: "אנטיגנים, תגובת אנטיגן-נוגדן ומבנה הנוגדן", items: [L("im-antibodies")()] },
  { titleHe: "יצירת נוגדנים ברמת הגנים וברמת התא", items: [L("im-ig-genetics")(), L("im-b-cells")()] },
  { titleHe: "מערכת המשלים", items: [L("im-innate")()] },
  { titleHe: "הבסיס התאי: הצגת אנטיגן ותגובות תאיות", items: [L("im-mhc")(), L("im-t-cells")(), L("im-effector")()] },
  { titleHe: "החיסון במחלות מדבקות", items: [L("im-infection")()] },
  { titleHe: "סבילות חיסונית", items: [L("im-tolerance")()] },
  { titleHe: "השתלות ודחיית רקמות", items: [L("im-transplant")()] },
], bgu("205.1.2151", "2005"));

export const bguEndoDevelopmentPlan = plan("bgu-endo-development", [
  { titleHe: "מהו הורמון; אנדוקרינולוגיה השוואתית", items: [L("en-intro")()] },
  { titleHe: "בלוטות והורמונים ביונקים", items: [L("en-pituitary")(), L("en-control")()] },
  { titleHe: "הורמונים בפרוקי רגליים ובצמחים", items: [L("z-arthropods")(), L("pp-auxin")()] },
  { titleHe: "שליחים שניים וקולטנים ממברנליים; קולטנים גרעיניים", items: [L("en-receptors")()] },
  { titleHe: "אבולוציה של הורמונים ופרומונים", items: [L("en-steroids-disruptors")()] },
  { titleHe: "שיטות מחקר", items: [L("en-methods")()] },
  { titleHe: "סוכרת כדוגמה להפרעה אנדוקרינית", items: [L("en-pancreas")()] },
], bgu("205.1.2031", "2025"));

export const bguSpatialEcologyPlan = plan("bgu-spatial-ecology", [
  { titleHe: "קנה מידה והטרוגניות; ביוגיאוגרפיה של איים", items: [L("sh-landscape-ecology")(), L("ec-diversity")()] },
  { titleHe: "דינמיקה של מטה-אוכלוסיה: מודל Levins ומודל ליבה-לוויין", items: [L("sh-landscape-ecology")()] },
  { titleHe: "מבנה דמוגרפי: יבשת-אי, מקור-בור", items: [L("ec-population-regulation")(), L("sh-landscape-ecology")()] },
  { titleHe: "מטה-קהילות: פשרות של תחרות וטריפה", items: [L("sh-community-theory")(), L("sh-coexistence")()] },
  { titleHe: "מנגנוני הכחדה: דטרמיניסטיים וסטוכסטיים", items: [L("ec-human-impact")(), L("ec-population-growth")()] },
], bgu("205.2.8031", "2024"));

export const bguSensorimotorPlan = plan("bgu-sensorimotor", [
  { titleHe: "התמרה חושית באברי החישה", items: [L("sh-special-senses")(), L("sh-somatosensory")()] },
  { titleHe: "עיבוד מידע במערכת העצבים המרכזית", items: [L("nb-anatomy-senses")()] },
  { titleHe: "מערכות מוטוריות", items: [L("sh-motor-control")()] },
  { titleHe: "בקרת התנהגות בסיסית: אכילה והתמצאות במרחב", items: [L("sh-interoception")(), L("nb-learning-memory")()] },
], bgu("419.1.3000", "2022"));

export const bguEpidemicVirusesPlan = plan("bgu-epidemic-viruses", [
  { titleHe: "ביטוי הגנים של HIV", items: [L("sh-retroviruses")()] },
  { titleHe: "התמדה וחביון של הנגיף ומנגנוניהם המולקולריים", items: [L("sh-retroviruses")(), L("sh-viral-disease")()] },
  { titleHe: "טיפולים קיימים וכלים חדשים לסילוק ההדבקה", items: [L("sh-viral-disease")(), L("sh-gene-therapy")("editing")] },
], bgu("470.2.5056", "2022", " הקורס ניתן באנגלית."));

export const bguMicroscopyPlan = plan("bgu-microscopy", [
  { titleHe: "מושגי יסוד באופטיקה; הדמאה, NA, רזולוציה וגבול הדיפרקציה", items: [L("sh-microscopy")("optics"), L("sh-microscopy")("resolution")] },
  { titleHe: "מרכיבי המיקרוסקופ; מיקרוסקופ העברה, החזרה והפוך", items: [L("sh-microscopy")("components")] },
  { titleHe: "פאזה, DIC, פלואורסצנציה, קונפוקלי, רב-פוטוני ו-TIRF", items: [L("sh-microscopy")("contrast"), L("sh-microscopy")("fluorescence-confocal"), L("cell-methods")()] },
  { titleHe: "גלאי אור והדמאה דיגיטלית; עיבוד תמונה", items: [L("sh-microscopy")("digital-imaging")] },
], bgu("369.2.6473", "2004", " כולל מעבדה."));
