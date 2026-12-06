import type { CoursePlan, PlanGroup } from "./types";
import { L, sessionsFromTopics } from "./helpers";

// The statistics courses of the other universities' mandatory biology lists, created 2026-12-06
// (scripts/courses-phase-a-2026-12.ts). They reuse the Technion biostatistics units (134154).
//  - HUJI 72301: official syllabus (HUJI API, תשפ"ז) — topic list in order; grading exam 80%, exercises 20%.
//  - BGU 205.1.1131: catalog entry with no abstract; BGU 205.1.4971, TAU 0455.1806, Haifa: no public syllabus found.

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
const NO_SYL = "לא נמצא סילבוס פומבי (6.12.2026). הנושאים הם התוכן המקובל של קורס מבוא בסטטיסטיקה לתלמידי ביולוגיה, בסדר לימוד שלנו.";

const DESCRIBE = { titleHe: "סטטיסטיקה תיאורית", items: [L("bs-describing-data")(), L("bs-center-spread")()] };
const PROB = { titleHe: "יסודות ההסתברות", items: [L("bs-probability")()] };
const RV = { titleHe: "משתנים מקריים והתפלגויות: בינומית, פואסונית", items: [L("bs-random-variables")()] };
const NORMAL = { titleHe: "ההתפלגות הנורמלית ומשפט הגבול המרכזי", items: [L("bs-normal-clt")()] };
const CI = { titleHe: "אמידה ורווחי סמך", items: [L("bs-confidence-intervals")()] };
const TESTS = { titleHe: "מבחני השערות; השוואת שתי תוחלות", items: [L("bs-hypothesis-testing")(), L("bs-two-means")()] };
const CAT = { titleHe: "משתנים קטגוריים ומבחן χ²", items: [L("bs-categorical")()] };
const CORR = { titleHe: "מתאם ורגרסיה ליניארית", items: [L("bs-correlation")(), L("bs-regression")()] };

const HUJI: PlanGroup[] = [
  DESCRIBE, PROB, RV,
  { titleHe: "התפלגות גיאומטרית ואחידה", items: [L("sh-stats-more")("geometric"), L("sh-stats-more")("uniform")] },
  NORMAL, CI, TESTS,
  { titleHe: "רגרסיה ליניארית, רגרסיה log-log ומתאם", items: [L("bs-regression")(), L("sh-stats-more")("log-transform"), L("sh-stats-more")("loglog"), L("sh-stats-more")("power-laws"), L("bs-correlation")()] },
];
const INTRO: PlanGroup[] = [DESCRIBE, PROB, RV, NORMAL, CI, TESTS, CAT, CORR];
const PROBABILITY: PlanGroup[] = [PROB, RV, NORMAL];
const RESEARCH: PlanGroup[] = [
  { titleHe: "תכנון ניסוי ותיאור נתונים", items: [L("sh-field-research")(), L("bs-describing-data")()] },
  TESTS,
  { titleHe: "ניתוח שונות חד-כיווני ודו-כיווני", items: [L("bs-anova")(), L("sh-two-way-anova")()] },
  { titleHe: "מבחנים אפרמטריים", items: [L("bs-nonparametric")()] },
  { titleHe: "רגרסיה פשוטה ומרובה", items: [L("bs-regression")(), L("bs-multiple-regression")()] },
  CAT,
];

export const hujiStatisticsPlan = plan("huji-statistics", HUJI, {
  confidence: "syllabus",
  noteHe: "לפי רשימת הנושאים בסילבוס הרשמי של תשפ\"ז (72301, פרופ' לירן כרמל). הרכב הציון: בחינה 80%, תרגילים 20%.",
  links: [{ labelHe: "הסילבוס הרשמי (שנתון העברית)", url: "https://shnaton.huji.ac.il/course/72301/syllabus/year/2027" }],
}, "לפי סדר הנושאים בסילבוס הרשמי; אין לוח הרצאות פומבי.");
export const tauStatisticsPlan = plan("tau-statistics", INTRO, { confidence: "suggested", noteHe: NO_SYL }, "סדר מוצע: אין סילבוס פומבי.");
export const haifaStatisticsPlan = plan("haifa-statistics", INTRO, { confidence: "suggested", noteHe: NO_SYL }, "סדר מוצע: אין סילבוס פומבי.");
export const bguProbabilityPlan = plan("bgu-probability", PROBABILITY, { confidence: "suggested", noteHe: "הקורס רשום בשנתון בלי תקציר. הנושאים הם התוכן המקובל של מבוא להסתברות לתלמידי מדעי החיים." }, "סדר מוצע: אין סילבוס פומבי.");
export const bguStatisticsPlan = plan("bgu-statistics", RESEARCH, { confidence: "suggested", noteHe: "לא נמצא סילבוס פומבי. הנושאים לפי שם הקורס — עקרונות סטטיסטיים בניתוח נתוני מחקר — בסדר לימוד שלנו." }, "סדר מוצע: אין סילבוס פומבי.");
