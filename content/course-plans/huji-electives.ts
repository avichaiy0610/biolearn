import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// HUJI — year 2–3 electives of the Life Sciences single-major track (4010), phase B (2026-12-06).
// Source of each topic list: the official syllabus (HUJI syllabus API, תשפ"ז), synced by scripts/syllabus-fetch.ts.
// Order = the syllabus topic order ("syllabus"); no lecture tables are public. Not mapped: 72683 (paper-presentation
// seminar), 94674 (lab), 72329 (research exposure), 94623 (lab); 72639, 72940, 94506 have no published syllabus.

const syl = (code: string, extra = ""): CoursePlan["lectureOrder"] => ({
  confidence: "syllabus",
  noteHe: `לפי סדר הנושאים בסילבוס הרשמי (${code}, תשפ"ז); אין לוח הרצאות פומבי.${extra}`,
  links: [{ labelHe: "הסילבוס הרשמי", url: `https://shnaton.huji.ac.il/course/${code}/syllabus/year/2027` }],
});
const plan = (courseSlug: string, topics: PlanGroup[], lectureOrder: CoursePlan["lectureOrder"]): CoursePlan => ({
  courseSlug,
  lectureOrder,
  tutorialOrder: null,
  schedule: "suggested",
  scheduleNoteHe: "לפי סדר הנושאים בסילבוס הרשמי; אין לוח הרצאות פומבי.",
  topics,
  lectures: sessionsFromTopics(topics),
  tutorials: [],
});

export const hujiHumanGeneticsPlan = plan("huji-human-genetics", [
  { titleHe: "פרויקט גנום האדם וארגון הגנום", items: [L("sh-genomics-data")(), L("gx-genome-structure")()] },
  { titleHe: "אברציות כרומוזומליות ואינאקטיבציה של X", items: [L("chromosome-number")(), L("chromosome-structure")(), L("hg-x-linked")()] },
  { titleHe: "סרטן תורשתי", items: [L("hg-cancer")()] },
  { titleHe: "מיפוי וזיהוי מחלות גנטיות", items: [L("hg-mapping-cloning")(), L("hg-variants")()] },
  { titleHe: "מוטציות דינמיות", items: [L("hg-repeats")()] },
  { titleHe: "בדיקות סקר ואבחון גנטי", items: [L("hg-diagnosis")()] },
  { titleHe: "מחלות מיטוכונדריאליות", items: [L("hg-mitochondrial")()] },
  { titleHe: "תכונות כמותיות ומחלות מולטיפקטוריאליות", items: [L("sh-quantitative-genetics")(), L("hg-multifactorial")()] },
  { titleHe: "החתמה גנומית", items: [L("hg-imprinting")()] },
  { titleHe: "תאי גזע ושיבוט; ריפוי גנטי", items: [L("sc-reprogramming")(), L("sh-gene-therapy")()] },
  { titleHe: "אבולוציה של גנום האדם", items: [L("ev-human")()] },
], syl("72350", " ציון: בחינה 80%, תרגילים 20%."));

export const hujiMicrobialEcologyPlan = plan("huji-microbial-ecology", [
  { titleHe: "איך ניגשים לחברות מיקרוביאליות: מיקרוסקופיה, תרבית ושיטות מולקולריות", items: [L("mv-methods")(), L("bi-microbiome")()] },
  { titleHe: "תהליכים: מטבוליזם ומחזורי החומרים", items: [L("mv-metabolic-diversity")(), L("mv-nutrient-cycles")()] },
  { titleHe: "סביבות מיקרוביאליות ויחסי גומלין", items: [L("mv-ecology")(), L("mv-environment")(), L("pg-microbiome")()] },
  { titleHe: "אבולוציה מיקרוביאלית והופעת האאוקריוטים", items: [L("mv-evolution")(), L("ev-tree-of-life")(), L("ev-eukaryotes")()] },
], syl("72501", " ציון: בחינה 60%, מצגת 25%, תרגילים 10%, השתתפות 5%."));

export const hujiAnimalBehaviorPlan = plan("huji-animal-behavior", [
  { titleHe: "אתולוגיה קלאסית וברירה טבעית של התנהגות", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "גנים, עצבים והורמונים והתנהגות", items: [L("hg-behavior")(), L("nb-synapse")(), L("en-intro")()] },
  { titleHe: "התפתחות התנהגות; למידה וזיכרון", items: [L("nb-learning-memory")()] },
  { titleHe: "שעונים ביולוגיים", items: [L("pp-circadian-photoperiod")(), L("sh-animal-clocks")()] },
  { titleHe: "ניווט ונדידה; חיפוש מזון ומציאת בית גידול", items: [L("sh-behavioral-ecology")(), L("sh-navigation-migration")()] },
  { titleHe: "הגנה מטורפים, חיזור ומערכות רבייה", items: [L("ec-predation")(), L("sh-sexual-selection")()] },
  { titleHe: "תקשורת והתנהגות חברתית", items: [L("ev-social")()] },
], syl("72585"));

export const hujiNeuralBehaviorPlan = plan("huji-neural-behavior", [
  { titleHe: "נוירואתולוגיה; מרפלקסים ל-CPGs ורשתות מוטוריות", items: [L("sh-motor-control")()] },
  { titleHe: "העולם הנשמע: סונאר בעטלפים, שירת ציפורים ומיקום טרף בתנשמת", items: [L("sh-neuroethology")("echolocation"), L("sh-neuroethology")("owl-localization"), L("sh-neuroethology")("birdsong")] },
  { titleHe: "העולם הכימי והחשמלי: ריח ודגי חשמל", items: [L("sh-special-senses")(), L("sh-neuroethology")("passive-electro"), L("sh-neuroethology")("active-electro"), L("sh-neuroethology")("jar")] },
  { titleHe: "מערכת הראייה: רשתית, LGN, V1 ועיבוד תנועה", items: [L("sh-special-senses")()] },
  { titleHe: "קידוד עצבי בקורטקס הסומטו-סנסורי והמוטורי; פלסטיות", items: [L("sh-somatosensory")(), L("sh-motor-control")()] },
  { titleHe: "התמצאות במרחב (היפוקמפוס), למידה וזיכרון", items: [L("nb-learning-memory")()] },
  { titleHe: "חישוביות עצבית ורשתות", items: [L("sh-hodgkin-huxley")(), L("nb-synapse")()] },
], syl("72625", " ציון: בחינה 100%."));

export const hujiPlantDevelopmentPlan = plan("huji-plant-development", [
  { titleHe: "התפתחות העלה והמריסטמות", items: [L("pp-development")()] },
  { titleHe: "מקצבים סירקדיאניים, פלוריגן והמעבר לפריחה; אברי הפרח", items: [L("pp-circadian-photoperiod")(), L("pp-flowering")()] },
  { titleHe: "נקרוזיס, הזדקנות ומוות תאי מכוון בצמחים", items: [L("cell-death")(), L("pp-biotic-stress")()] },
], syl("72653", " ציון: מבחן בית 75%, הרצאה 20%, נוכחות 5%."));

export const hujiClocksPlan = plan("huji-clocks", [
  { titleHe: "אקולוגיה התנהגותית ואבולוציה של שמירת זמן", items: [L("sh-behavioral-ecology")()] },
  { titleHe: "הביולוגיה המולקולרית של השעון", items: [L("sh-animal-clocks")("properties"), L("sh-animal-clocks")("fly-clock"), L("sh-animal-clocks")("mammal-clock")] },
  { titleHe: "השעון בציאנובקטריה, בפטריות ובצמחים", items: [L("pp-circadian-photoperiod")()] },
  { titleHe: "שעון היממה ביונקים", items: [L("sh-animal-clocks")("scn"), L("sh-animal-clocks")("peripheral")] },
  { titleHe: "מקצבים עונתיים ופוטופריודיזם", items: [L("pp-circadian-photoperiod")()] },
], syl("72756"));

export const hujiBiostatAdvPlan = plan("huji-biostat-adv", [
  { titleHe: "אומדנים: תכונות, נראות מרבית ושיטת המומנטים; bootstrap", items: [L("bs-confidence-intervals")(), L("sh-estimation")()] },
  { titleHe: "ANOVA ומבחני המשך", items: [L("bs-anova")(), L("sh-two-way-anova")()] },
  { titleHe: "מבחנים על נתונים מדורגים", items: [L("bs-nonparametric")()] },
  { titleHe: "השוואות מרובות ומבחני פרמוטציה", items: [L("bi-stats-exploration")()] },
  { titleHe: "הורדת ממדים: PCA ו-t-SNE", items: [L("bi-stats-exploration")()] },
  { titleHe: "סיווג ורגרסיה לוגיסטית; רגרסיה מרובה", items: [L("sh-machine-learning")(), L("bs-multiple-regression")()] },
  { titleHe: "טבלאות שכיחות: מבחן היפרגאומטרי ו-Fisher", items: [L("bs-categorical")(), L("bi-enrichment")()] },
], syl("72920", " ציון: בחינה 80%, תרגילים 20%."));

export const hujiCancerPlan = plan("huji-cancer", [
  { titleHe: "הגורמים לסרטן", items: [L("ca-nature")(), L("ca-multistep")(), L("ca-viruses")()] },
  { titleHe: "מחזור התא ומוות תאי מתוכנת", items: [L("ca-rb-cell-cycle")(), L("ca-p53-apoptosis")()] },
  { titleHe: "אונקוגנים וגנים מדכאי גידול", items: [L("ca-oncogenes")(), L("ca-tumor-suppressors")()] },
  { titleHe: "אלמוּתיות", items: [L("mol-replication-origins")("telomerase")] },
  { titleHe: "מנגנוני איתות וחסימתם כטיפול", items: [L("ca-growth-signaling")(), L("ca-degradation")()] },
  { titleHe: "סביבת הגידול, כלי דם ופולשנות", items: [L("ca-microenvironment")(), L("ca-metastasis")()] },
  { titleHe: "מערכת החיסון וסרטן", items: [L("ca-immunology")()] },
  { titleHe: "גנומיקה של סרטן ורפואה מותאמת; אפיגנטיקה", items: [L("hg-cancer")(), L("ca-epigenetics")()] },
], syl("72941", " ציון: בחני אמצע 100%."));

export const hujiMicroscopyPlan = plan("huji-microscopy", [
  { titleHe: "אופטיקה, גלים ואור; חלקי המיקרוסקופ", items: [L("sh-microscopy")("optics"), L("sh-microscopy")("resolution"), L("sh-microscopy")("components")] },
  { titleHe: "מיקרוסקופיית אור ופלואורסצנציה: מינוח, מדידה וניתוח תמונה", items: [L("cell-methods")()] },
  { titleHe: "נושאים מתקדמים ומיקרוסקופיית אלקטרונים", items: [L("cell-methods")(), L("bi-protein-structure")()] },
], syl("72964", " ציון: בחינה בעל פה 100%."));

export const hujiPathogenCellPlan = plan("huji-pathogen-cell", [
  { titleHe: "פתוגנים שתוקפים מבחוץ ופתוגנים תוך-תאיים", items: [L("pg-intro")(), L("mv-clinical")()] },
  { titleHe: "קישור לתא המארח", items: [L("pg-adhesion")()] },
  { titleHe: "העברת אפקטורים למארח: מערכת הפרשה מסוג III", items: [L("pg-invasion")()] },
  { titleHe: "חטיפת תחבורת ממברנות ושלד התא", items: [L("pg-invasion")(), L("cell-cytoskeleton")()] },
  { titleHe: "רעלנים", items: [L("pg-toxins")()] },
  { titleHe: "תגובת התא המארח וחסינות מולדת; התחמקות", items: [L("im-innate")(), L("pg-evasion-regulation")()] },
], syl("86899"));

export const hujiNcrnaPlan = plan("huji-ncrna", [
  { titleHe: "מבוא, מבנה RNA וקומפלקסים של ריבונוקלאופרוטאין", items: [L("rn-rna-world")(), L("bi-rna-structure")()] },
  { titleHe: "טלומראז", items: [L("mol-replication-origins")("telomerase")] },
  { titleHe: "RNAi, miRNA ו-piRNA", items: [L("gx-ncrna")(), L("rn-pirna")()] },
  { titleHe: "RNA מבקר בחיידקים", items: [L("rn-bacterial-rna")()] },
  { titleHe: "שחבור ושחבור חלופי", items: [L("mol-rna-processing")(), L("gx-alternative-splicing")()] },
  { titleHe: "שינויים ב-RNA ועריכת RNA", items: [L("rn-m6a")(), L("rn-snorna")(), L("mol-rna-processing")("editing")] },
  { titleHe: "lncRNA ועולם ה-RNA", items: [L("rn-lncrna")(), L("rn-ribozymes")(), L("rn-rna-world")()] },
], syl("88805", " הקורס כולל גם קריאה ביקורתית של מאמרים והצגת הצעת מחקר."));

export const hujiRStatsPlan = plan("huji-r-stats", [
  { titleHe: "מבוא ל-R: קריאה, עיבוד וגרפים", items: [L("bi-r-basics")()] },
  { titleHe: "מבחנים פרמטריים וא-פרמטריים; מודלים ליניאריים", items: [L("bs-two-means")(), L("bs-nonparametric")(), L("bs-multiple-regression")()] },
  { titleHe: "שכיחויות גנוטיפים והפלוטיפים", items: [L("ev-population-structure")()] },
  { titleHe: "מבחנים מרובים, פרמוטציות וסימולציות", items: [L("bi-stats-exploration")()] },
  { titleHe: "ביטוי גנים וריצוף רחב היקף", items: [L("bi-rnaseq")()] },
  { titleHe: "קיבוץ, סיווג ורשתות ביטוי משותף", items: [L("sh-machine-learning")(), L("bi-networks")()] },
], syl("88895", " ציון: עבודה מסכמת 50%, תרגילים 40%, מבדקים 10%."));

export const hujiAnimalEvolutionPlan = plan("huji-animal-evolution", [
  { titleHe: "שיטות וכלים במחקר האבולוציוני", items: [L("ev-evidence")(), L("sh-phylogenetics")()] },
  { titleHe: "החיים בפרה-קמבריון והפיצוץ הקמברי", items: [L("ev-origins")(), L("ev-animals")()] },
  { titleHe: "מערכות הבילטריה והעולם הקמברי", items: [L("z-intro")(), L("ev-evo-devo")()] },
  { titleHe: "הדבון והמעבר ליבשה; הטטרפודה", items: [L("sh-fish-amphibians")("to-land")] },
  { titleHe: "הפרם והמזוזואיקון: התאמה לחיים ביבשה", items: [L("sh-amniotes")()] },
  { titleHe: "הקנוזואיקון והפלייסטוקן", items: [L("ev-animals")(), L("ev-human")()] },
], syl("90106", " ציון: בחינה 80%, תרגילים 20%."));

export const hujiEvoDevoPlan = plan("huji-evo-devo", [
  { titleHe: "מושגי יסוד באבו-דבו", items: [L("dv-evo-devo")(), L("ev-evo-devo")()] },
  { titleHe: "גני Hox ותוכניות גוף", items: [L("dv-hox")()] },
  { titleHe: "גפה ושינויים במבני גוף", items: [L("dv-limb")()] },
], syl("90708", " בחלק השני מציגים הסטודנטים סמינרים."));

export const hujiEnergyOrganellesPlan = plan("huji-energy-organelles", [
  { titleHe: "מבנה ותפקוד של כלורופלסטים ומיטוכונדריות; אבולוציה וביוגנזה", items: [L("ev-eukaryotes")(), L("sh-plastids")(), L("cell-nuclear-mito-import")()] },
  { titleHe: "שרשרת העברת אלקטרונים וסינתזת ATP", items: [L("met-oxphos")(), L("pp-light-reactions")()] },
  { titleHe: "ייצור פחמימות ומטבוליטים", items: [L("pp-calvin")()] },
  { titleHe: "ביטוי הגנום האברוני ודו-שיח עם הגרעין", items: [L("sh-plastids")("retrograde")] },
  { titleHe: "הנדסה של גנומים אברוניים ומחלות מיטוכונדריאליות", items: [L("hg-mitochondrial")()] },
], syl("93880", " ציון: הרצאה 80%, סמינר 20%."));

export const hujiPhageEngineeringPlan = plan("huji-phage-engineering", [
  { titleHe: "שיבוט גנים", items: [L("mol-pcr-sequencing")(), L("sh-mol-methods")()] },
  { titleHe: "יצירה ובידוד מוטנטים", items: [L("sh-bacterial-genetics-methods")()] },
  { titleHe: "אנליזה גנטית וביוכימית", items: [L("mv-gene-transfer")(), L("mv-phages")()] },
  { titleHe: "מניפולציה גנומית", items: [L("gx-crispr-tools")()] },
], syl("94679"));

export const hujiProteinDesignPlan = plan("huji-protein-design", [
  { titleHe: "מבוא ותכנון חלבונים הליקליים וחלבוני β-sheet", items: [L("sh-protein-design")(), L("protein-structure")()] },
  { titleHe: "תכנון בשיטות קומבינטוריות ואבולוציה מכוונת", items: [L("sh-protein-design")("rational-vs-evolution")] },
  { titleHe: "תכנון חלבונים פונקציונליים ובשיטות חישוביות", items: [L("sh-protein-design")("computational"), L("sh-protein-design")("ai-design")] },
], syl("92623", " פתוח לסטודנטים בשנה ג'."));

export const hujiIronPlan = plan("huji-iron", [
  { titleHe: "הברזל בכדור הארץ וביצורים חיים; תכונות כימיות", items: [L("hemoglobin")(), L("met-oxphos")()] },
  { titleHe: "הומאוסטזיס של ברזל: מחיידקים דרך צמחים לבעלי חיים", items: [L("sh-iron")()] },
  { titleHe: "מחלות הקשורות לברזל", items: [L("sh-heme")(), L("ph-blood-disorders")()] },
], syl("92848", " ציון: הרצאה 80%, השתתפות 20%."));
