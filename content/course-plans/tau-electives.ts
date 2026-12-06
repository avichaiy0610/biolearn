import type { CoursePlan, PlanGroup } from "./types";
import { L, soon, sessionsFromTopics } from "./helpers";

// TAU — Life Sciences electives (years 2–3), phase B (2026-12-06).
// The list: the faculty's elective lists on mashdsp (2019 and 2021; newer years return no rows) → every biology course
// was synced from IMS, and only those with a syllabus for 2025/26 or 2026/27 were kept (26 of 52).
// Order: the lecture table of the detailed syllabus where it is public ("official" = 2026/27, "official-past" = 2025/26);
// otherwise the topic order of the IMS description ("syllabus").
// Not mapped: 0455-2817 (school outreach), 0455-3466 and 0455-3581 (paper-reading seminars), 0455-3555 (one-week
// sequencing lab). Synced but not taught in 2025–2027 (no syllabus): 26 courses — see registry history.

const ims = (code: string) => ({ labelHe: "הסילבוס ב-IMS", url: `https://www.ims.tau.ac.il/Tal/Syllabus/Syllabus_L.aspx?course=${code}01&year=2026` });
const file = (code: string, id: string, year: string) => ({ labelHe: `הסילבוס המפורט (${year})`, url: `https://www.ims.tau.ac.il/Tal/Scans/Syllabus_Download.aspx?kurs=${code}&syllabus=kr_syllabus_${id}_k00_v00.pdf` });
const off = (code: string, id: string, past: boolean, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: past ? "official-past" : "official",
  noteHe: `לפי טבלת השיעורים בסילבוס המפורט של הקורס (${past ? "תשפ\"ו" : "תשפ\"ז"}).${extra}`,
  links: [ims(code), file(code, id, past ? "תשפ\"ו" : "תשפ\"ז")],
});
const syl = (code: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "syllabus",
  noteHe: `לפי סדר הנושאים בתיאור הקורס ב-IMS; הסילבוס המפורט מפורסם לתלמידי הקורס בלבד.${extra}`,
  links: [ims(code)],
});
const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"]): CoursePlan => {
  const official = lectureOrder?.confidence === "official" || lectureOrder?.confidence === "official-past";
  return {
    courseSlug,
    lectureOrder,
    tutorialOrder: null,
    schedule: official ? "official" : "suggested",
    scheduleNoteHe: official ? "לפי טבלת השיעורים בסילבוס המפורט." : "לפי סדר הנושאים בתיאור הקורס; אין לוח הרצאות פומבי.",
    topics,
    lectures: sessionsFromTopics(topics),
    tutorials: [],
  };
};

export const tauMolEvolutionPlan = plan("tau-mol-evolution", [
  { titleHe: "רצפי DNA והסקת עצים פילוגנטיים", items: [L("sh-phylogenetics")(), L("bi-msa")()] },
  { titleHe: "האבולוציה של גנים וגנומים", items: [L("ev-genetic-systems")(), L("gx-genome-structure")()] },
  { titleHe: "ניתוח כמותי של רצפים: ברירה וסחף ברמה המולקולרית", items: [L("ev-drift")(), L("ev-measuring-selection")(), L("sh-evo-methods")()] },
], syl("04553348"));

export const tauPlantPathogenPlan = plan("tau-plant-pathogen", [
  { titleHe: "מגוון האינטראקציות בין צמחים למיקרואורגניזמים", items: [L("sh-mutualism-parasitism")(), L("sh-fungi")()] },
  { titleHe: "זיהוי, תקשורת והגנה: אותות כימיים ותגובת הצמח", items: [L("pp-biotic-stress")()] },
  { titleHe: "מהתא לאקולוגיה: מיקרוביום הצמח", items: [L("mv-ecology")(), L("mv-nutrient-cycles")()] },
  { titleHe: "יישומים ביוטכנולוגיים וחקלאיים", items: [L("pp-research-tools")()] },
], syl("04553424"));

export const tauCellSignalingPlan = plan("tau-cell-signaling", [
  { titleHe: "איתות שמבקר חלוקה", items: [L("cell-rtk")(), L("cell-cycle-control")()] },
  { titleHe: "איתות שמבקר התמיינות", items: [L("dv-signaling")()] },
  { titleHe: "איתות שמבקר מוות תאי", items: [L("cell-death")(), L("ca-p53-apoptosis")()] },
], syl("04553798"));

export const tauInfectiousPlan = plan("tau-infectious", [
  { titleHe: "אסטרטגיות של חיידקים פתוגניים לשליטה בתא המאכסן", items: [L("pg-intro")(), L("pg-adhesion")()] },
  { titleHe: "חדירה, הישרדות ושכפול בתוך תאי המאכסן: Yersinia, Listeria, Legionella, Salmonella", items: [L("pg-invasion")(), L("pg-evasion-regulation")()] },
  { titleHe: "רעלנים ואפקטורים", items: [L("pg-toxins")()] },
  { titleHe: "שיטות לאפיון גורמי פתוגניות: IVET ו-signature tagged mutagenesis; גנומיקה", items: [L("sh-bacterial-genetics-methods")(), L("sh-genomics-data")()] },
], syl("04553032"));

export const tauEndocrinePlan = plan("tau-endocrine", [
  { titleHe: "בקרה אנדוקרינית ונוירו-אנדוקרינית; היבטים השוואתיים", items: [L("en-intro")(), L("en-pituitary")(), L("en-control")()] },
  { titleHe: "בקרת הרבייה", items: [L("en-hpg")(), L("en-reproduction")()] },
  { titleHe: "בקרת הגדילה", items: [L("en-growth")(), L("en-thyroid")()] },
  { titleHe: "סטרס", items: [L("en-adrenal")()] },
  { titleHe: "השעון הביולוגי", items: [soon("שעון היממה בבעלי חיים: המנגנון המולקולרי והמרכזי")] },
  { titleHe: "מטבוליזם ותצרוכת מזון", items: [L("en-pancreas")(), L("sh-brain-energy")()] },
], syl("04553051"));

export const tauMicrobialGeneticsPlan = plan("tau-microbial-genetics", [
  { titleHe: "מבוא לגנומיקה של חיידקים; ארגון ואבולוציה של גנומים פרוקריוטיים", items: [L("sh-genomics-data")(), L("mv-evolution")()] },
  { titleHe: "הסתגלות אקולוגית של גנומים", items: [L("mv-ecology")()] },
  { titleHe: "מטא-גנומיקה תפקודית ומבוססת רצף", items: [L("bi-microbiome")()] },
  { titleHe: "אלמנטים אנוכיים: פלסמידים מצמדים, ICEs, אינטגרונים", items: [L("mv-gene-transfer")(), L("gx-repeats-mobile")()] },
  { titleHe: "טרנסדוקציה, GTAs ו-PICIs; פאגים והמרוץ בין פאג למאכסן", items: [L("mv-phages")(), L("vr-evolution")()] },
  { titleHe: "CRISPR-Cas ו-anti-CRISPR", items: [L("vr-bacterial-defenses")()] },
  { titleHe: "מערכות abortive infection ו-CBASS; anti-defense", items: [L("vr-bacterial-defenses")()] },
], off("04553682", "s20261", false, " ציון: בחינה 100%."));

export const tauDevelopmentalPlan = plan("tau-developmental", [
  { titleHe: "מבוא: עקרונות ושיטות מחקר", items: [L("dv-principles")()] },
  { titleHe: "דגם מבנה הגוף, פולריות וסגמנטציה בדרוזופילה", items: [L("dv-fly-axes")(), L("dv-hox")()] },
  { titleHe: "פולריות תאית", items: [L("cell-motors-polarity")()] },
  { titleHe: "התפתחות מוקדמת ביונקים ותאי גזע עובריים", items: [L("sc-embryonic")()] },
  { titleHe: "ציר העובר ושכבות הנבט בחולייתנים", items: [L("dv-vertebrate-axes")()] },
  { titleHe: "התפתחות האקטודרם", items: [L("sh-neural-patterning")()] },
  { titleHe: "התפתחות מערכת העצבים ההיקפית והמרכזית", items: [L("nb-development")(), L("sh-neural-patterning")()] },
  { titleHe: "התפתחות מערכת הראייה ואורגנוגנזה", items: [L("dv-genes")()] },
  { titleHe: "התפתחות הגף", items: [L("dv-limb")()] },
  { titleHe: "אינטראקציות בין תאים שכנים", items: [L("dv-signaling")()] },
  { titleHe: "התחדשות ורגנרציה של רקמות בבוגר", items: [L("dv-regeneration")(), L("sc-adult")()] },
], off("04553063", "s20261", false, " ציון: בחינה 70%, הצגת מאמר בקבוצה 30%."));

export const tauAnimalBehaviorPlan = plan("tau-animal-behavior", [
  { titleHe: "מבוא להתנהגות בעלי חיים", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "התפתחות והשפעתה על ההתנהגות", items: [L("hg-behavior")()] },
  { titleHe: "תקשורת בבעלי חיים", items: [L("ev-social")()] },
  { titleHe: "למידה", items: [L("nb-learning-memory")()] },
  { titleHe: "חיפוש מזון", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "הימנעות מטריפה", items: [L("ec-predation")()] },
  { titleHe: "תחרות ובחירת בית גידול", items: [L("ec-competition")()] },
  { titleHe: "ברירה זוויגית; מערכות רבייה", items: [L("sh-sexual-selection")()] },
  { titleHe: "טיפול הורי; התנהגות האדם בראי האבולוציה", items: [L("ev-social")(), L("ev-human")()] },
], off("04552807", "s20261", false, " ציון: בחינה 100%. ספר: Alcock, Animal Behavior."));

export const tauVertebratesPlan = plan("tau-vertebrates", [
  { titleHe: "מוצא החולייתנים", items: [L("z-chordates")()] },
  { titleHe: "דגי סחוס ודגי גרם", items: [L("sh-fish-amphibians")("jaws-cartilaginous"), L("sh-fish-amphibians")("bony-fishes")] },
  { titleHe: "מערכות הגוף: מבנה כללי ורקמות", items: [L("z-histology")(), L("z-digestive")()] },
  { titleHe: "דו-חיים ואבולוציה של טטרפודים", items: [L("sh-fish-amphibians")("to-land"), L("sh-fish-amphibians")("amphibians")] },
  { titleHe: "זוחלים ואבולוציה של אמניוטים", items: [L("sh-amniotes")("amniotic-egg"), L("sh-amniotes")("reptiles")] },
  { titleHe: "עופות", items: [L("sh-amniotes")("birds"), L("sh-amniotes")("flight")] },
  { titleHe: "יונקים", items: [L("sh-amniotes")("mammals")] },
  { titleHe: "הכרת השלד ופילוגנזה של השלד", items: [L("sh-skeleton")()] },
  { titleHe: "מורפולוגיה תפקודית: תנועה ותזונה", items: [L("z-respiration")(), L("z-integument")()] },
], off("04552535", "s20261", false, " כולל 9 מעבדות. ציון: בחינה 80%, מעבדה 20%. ספר: Kardong, Vertebrates."));

export const tauBrainImagingPlan = plan("tau-brain-imaging", [
  { titleHe: "הקדמה למיפוי המוח", items: [L("nb-methods")()] },
  { titleHe: "הבסיס הפיזיקלי של MRI: ספינים, דעיכה וסוגי תמונות; חומרי ניגוד", items: [soon("MRI ו-fMRI: עקרונות פיזיקליים ומיפוי המוח")] },
  { titleHe: "הבסיס הפיזיולוגי של fMRI; שיטות ויישומים", items: [L("nb-methods")(), L("sh-brain-energy")()] },
  { titleHe: "מיפוי אנטומי, דיפוזיה וקונקטומים", items: [soon("MRI ו-fMRI: עקרונות פיזיקליים ומיפוי המוח"), L("nb-anatomy-senses")()] },
  { titleHe: "גמישות מוחית", items: [L("nb-learning-memory")()] },
], off("04553505", "s20261", false, " ציון: בחינה 80%, אתגר מיפוי המוח 20%."));

export const tauVirusesPlan = plan("tau-viruses", [
  { titleHe: "איך נגיפים גורמים למחלה", items: [L("sh-viral-disease")(), L("vr-attachment-entry")()] },
  { titleHe: "אבולוציה של נגיפים", items: [L("vr-evolution")()] },
  { titleHe: "איך נגיפים יוצרים מגפות", items: [L("pg-emergence")()] },
  { titleHe: "קבוצות טקסונומיות ומנגנוני השתלטות על התא", items: [L("mv-viruses")(), L("vr-genome-replication")()] },
  { titleHe: "מגפות: HIV, שפעת וקורונה", items: [L("sh-retroviruses")(), L("sh-viral-disease")()] },
], syl("04553034"));

export const tauHumanEvolutionPlan = plan("tau-human-evolution", [
  { titleHe: "עדות המאובנים; קופי-העל החיים כיום", items: [L("ev-origins")(), L("ev-human")()] },
  { titleHe: "לוסי, ההליכה הדו-רגלית ו\"במחצית הדרך\"", items: [L("ev-human")()] },
  { titleHe: "סולם או שיח: האוסטרלופיתקים המגושמים", items: [L("ev-human")(), L("sh-phylogenetics")()] },
  { titleHe: "ראשית הסוג Homo: Homo habilis ו-Homo erectus", items: [L("ev-human")()] },
  { titleHe: "הנאנדרטלים", items: [L("ev-human")()] },
  { titleHe: "האדם המודרני: מוצא ועתיקות", items: [L("ev-human")(), L("ev-population-structure")()] },
], off("04553519", "s20251", true, " ציון: בחינה בסוף הסמסטר."));

export const tauFaunaBirdsAmphibiansPlan = plan("tau-fauna-birds-amphibians", [
  { titleHe: "גאולוגיה וזואוגאוגרפיה: אזורי תפוצה, תקופות קרח וזואוגאוגרפיה של ישראל", items: [L("ec-environment")(), L("ec-biomes")()] },
  { titleHe: "דו-חיים", items: [L("sh-fish-amphibians")("amphibians")] },
  { titleHe: "ביולוגיה של עופות: נוצות ותעופה", items: [L("sh-amniotes")("birds"), L("sh-amniotes")("flight"), L("z-integument")()] },
  { titleHe: "רבייה והתנהגות בעופות: תזמון, חיזור וטפילות קינון", items: [L("sh-sexual-selection")(), L("sh-behavioral-ecology")()] },
  { titleHe: "פיזיולוגיה ותזונה של עופות; מקור ואכילה", items: [L("z-digestive")(), L("z-respiration")()] },
  { titleHe: "תעופה ונדידה", items: [soon("ניווט ונדידה בבעלי חיים")] },
], off("04552656", "s20250", true, " קורס שנתי עם כשמונה ימי סיור. ציון: בחינה 80% (כולל זיהוי מינים), סמינריון 20%."));

export const tauAnimalCognitionPlan = plan("tau-animal-cognition", [
  { titleHe: "ההיסטוריה של חקר התבונה בבעלי חיים", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "תיאוריית התודעה; קוגניציה חברתית ושיתוף פעולה", items: [L("ev-social")()] },
  { titleHe: "קוגניציה פיזיקלית ושימוש בכלים", items: [L("nb-learning-memory")()] },
  { titleHe: "ניווט והתמצאות במרחב", items: [soon("ניווט ונדידה בבעלי חיים")] },
  { titleHe: "ספירה, רגשות ותכנון העתיד", items: [L("nb-learning-memory")()] },
  { titleHe: "תרבות בבעלי חיים", items: [L("ev-social")()] },
], syl("04553835", " הקורס מקוון ברובו."));

export const tauImmunologyPlan = plan("tau-immunology", [
  { titleHe: "מבוא; מקורות המטופויאטיים ואיברי החיסון", items: [L("im-intro")()] },
  { titleHe: "ציטוקינים, כימוקינים ודלקת", items: [L("im-cytokines")(), L("im-innate")()] },
  { titleHe: "אנטיגנים ונוגדנים; הגנטיקה של המגוון הנוגדני", items: [L("im-antibodies")(), L("im-ig-genetics")()] },
  { titleHe: "קולטני T, MHC ועיבוד והצגת אנטיגנים", items: [L("im-t-cells")(), L("im-mhc")()] },
  { titleHe: "מנגנוני אפקטור; התפתחות ואקטיבציה של לימפוציטי T ו-B", items: [L("im-effector")(), L("im-b-cells")()] },
  { titleHe: "רגישות יתר ומחלות אוטואימוניות", items: [L("im-hypersensitivity")(), L("im-tolerance")()] },
  { titleHe: "חסר חיסוני, אימונולוגיה של סרטן, השתלות וחיסונים", items: [L("im-immunodeficiency")(), L("ca-immunology")(), L("im-transplant")(), L("im-infection")()] },
], syl("04552688", " ספרים: Kuby Immunology; Janeway's Immunobiology."));

export const tauInvertebratesPlan = plan("tau-invertebrates", [
  { titleHe: "חשיבות חסרי החוליות ודפוסי מבנה ותפקוד", items: [L("z-intro")()] },
  { titleHe: "ספוגים ונבוביים", items: [L("z-sponges-cnidarians")()] },
  { titleHe: "תולעים ורכיכות", items: [L("z-worms")(), L("sh-molluscs")()] },
  { titleHe: "פרוקי רגליים", items: [L("z-arthropods")()] },
  { titleHe: "קווצי עור", items: [L("sh-echinoderms")()] },
  { titleHe: "חסרי חוליות כמודלים במחקר ובפילוגנזה", items: [L("ev-animals")()] },
], syl("04552806", " קורס מעבדה עם שני ימי סיור."));

export const tauNeuroinflammationPlan = plan("tau-neuroinflammation", [
  { titleHe: "סוגי תאי הגליה ואינטראקציה עם נוירונים", items: [L("nb-cells")()] },
  { titleHe: "מחסום דם-מוח; גליה ותאי חיסון היקפיים בדלקת", items: [L("nb-neuroimmune")()] },
  { titleHe: "טרשת נפוצה ותאי דלקת בגידולי מוח", items: [L("nb-neuroimmune")(), L("im-tolerance")()] },
  { titleHe: "שבץ, חבלות, אלצהיימר, ALS, פרקינסון, הנטינגטון ופריונים", items: [L("nb-neurodegeneration")()] },
  { titleHe: "גליה בריפוי וביצירת נוירונים; טיפולים אנטי-דלקתיים וחיסון", items: [L("nb-neuroimmune")(), L("nb-neurodegeneration")()] },
], syl("04553516", " ציון: בחינה 100%."));

export const tauInsectsPlan = plan("tau-insects", [
  { titleHe: "מחלקת החרקים: תכונות ההצלחה והמגוון בהקשר פילוגנטי", items: [L("z-arthropods")()] },
  { titleHe: "סדרות החרקים: מאפיינים, התנהגות וחשיבות אקולוגית", items: [L("z-arthropods")(), L("sh-behavioral-ecology")()] },
  { titleHe: "חרקים בבתי גידול בישראל", items: [L("ec-adaptations")()] },
], syl("04553897", " כולל מעבדות ושלושה סיורים."));

export const tauInflammationPlan = plan("tau-inflammation", [
  { titleHe: "הדלקת כחלק מתפקוד מערכת החיסון", items: [L("im-innate")(), L("im-cytokines")()] },
  { titleHe: "סביבת הגידול הדלקתית ו-immune checkpoint blockade", items: [L("ca-microenvironment")(), L("dg-immunotherapy")()] },
  { titleHe: "עקה חמצונית, HIF וממאירויות", items: [L("ca-microenvironment")()] },
  { titleHe: "דלקות כרוניות במשטחים ריריים", items: [L("im-infection")()] },
  { titleHe: "דלקת בהשמנה ובתסמונת המטבולית", items: [L("en-pancreas")()] },
], syl("04553832"));

export const tauPlantMolApproachesPlan = plan("tau-plant-mol-approaches", [
  { titleHe: "יעילות ניצול מים", items: [L("pp-water-balance")()] },
  { titleHe: "שיטות דימות ועקרונותיהן", items: [L("pp-research-tools")(), L("cell-methods")()] },
  { titleHe: "אינטראקציות חלבון-חלבון", items: [L("sh-protein-methods-dynamics")()] },
  { titleHe: "גנטיקה קדמית והפוכה", items: [L("pp-research-tools")()] },
  { titleHe: "כלי ביטוי-יתר וביטוי חוץ-רחמי; ניתוח תפקודי", items: [L("pp-research-tools")()] },
  { titleHe: "ניתוח ביטוי וטרנסקריפטומיקה", items: [L("bi-rnaseq")()] },
  { titleHe: "מורכבות הגנום הצמחי", items: [L("gx-genome-structure")()] },
  { titleHe: "עריכת גנום וניתוח סלקציה", items: [L("gx-crispr-tools")()] },
], off("04553562", "s20261", false, " בסוף הקורס הצגת מאמר בקבוצות."));

export const tauMicroalgaePlan = plan("tau-microalgae", [
  { titleHe: "הכרת המיקרואצות: אבולוציה, תפוצה ומגוון", items: [L("ev-eukaryotes")(), L("sh-plastids")("endosymbiosis")] },
  { titleHe: "פיזיולוגיה של גידול: אור, נשימה ונוטריינטים", items: [L("pp-light-reactions")(), L("mv-growth")()] },
  { titleHe: "מערכות גידול ואיסוף", items: [L("mv-growth")()] },
  { titleHe: "ביולוגיה סינתטית והנדסה גנטית", items: [L("sh-mol-methods")()] },
  { titleHe: "יישומים: מזון, חיסונים, שפכים וביואנרגיה", items: [L("mv-metabolic-diversity")()] },
], syl("04553563", " קבלה בממוצע 83 ומעלה."));

export const tauAnimalMotionPlan = plan("tau-animal-motion", [
  { titleHe: "מבוא לתנועה בבעלי חיים: כוח, מהירות, תאוצה ואנרגיה", items: [L("sh-skeleton")()] },
  { titleHe: "מכניקה של צעדים וקפיצה; סדר צעדים וזחילה", items: [L("sh-skeleton")(), L("sh-motor-control")()] },
  { titleHe: "תנועה בנוזל ושחייה; מספרי Reynolds נמוכים", items: [L("sh-fish-amphibians")("fish-physiology")] },
  { titleHe: "חיסכון באנרגיה ופיזיולוגיה של צלילה", items: [L("sh-respiration")()] },
  { titleHe: "מעבר ממים לאוויר, גלישה וצניחה", items: [L("sh-fish-amphibians")("to-land")] },
  { titleHe: "תעופה בחולייתנים ובחרקים", items: [L("sh-amniotes")("flight"), L("z-arthropods")()] },
], off("04552812", "s20262", false, " קורס היברידי עם 4 מפגשי ניסוי. ציון: בחינה 60%, ארבע עבודות 40%."));
