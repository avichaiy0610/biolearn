// Narrated explainer videos (real motion + Hebrew voice-over), produced in the
// sibling project ../biolearn-video (Remotion) and served as static files.
// Keyed by process slug: played by the process page's "הפעל סרטון" button, on
// their own page (/[lang]/videos/<slug>), and via [[video:<slug>]] in lesson bodies.
export type ExplainerVideo = {
  slug: string;
  src: string;
  poster: string;
  seconds: number;
  titleHe: string;
  summaryHe: string;
  topic: string;        // topic slug of the process page
  lesson?: string;      // study unit that embeds it
  // ElevenLabs free plan requires crediting it next to the audio
  voiceCreditHe: string;
};

export const EXPLAINER_VIDEOS: Record<string, ExplainerVideo> = {
  pcr: {
    slug: "pcr",
    src: "/videos/explainers/pcr-he.mp4",
    poster: "/videos/explainers/pcr-he.jpg",
    seconds: 128,
    titleHe: "איך PCR משכפל רק את הקטע שבחרנו",
    summaryHe: "הפרדת גדילים, הצמדת פריימרים והארכה — ולמה מהמחזור השלישי מופיעות מולקולות באורך המטרה בדיוק, שמוכפלות עד כמיליארד עותקים.",
    topic: "molecular-biology",
    lesson: "mol-replication-fork",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
  meiosis: {
    slug: "meiosis",
    src: "/videos/explainers/meiosis-he.mp4",
    poster: "/videos/explainers/meiosis-he.jpg",
    seconds: 161,
    titleHe: "מיוזה: איך תא מין מקבל עותק אחד מכל זוג",
    summaryHe: "מיוזה I מפרידה הומולוגים ומיוזה II מפרידה כרומטידות אחיות. בדרך: ביוולנט, שחלוף וכיאזמה, סידור עצמאי במטאפאזה I — ומה קורה כשיש nondisjunction.",
    topic: "genetics",
    lesson: "b1-cell-division",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
  translation: {
    slug: "translation",
    src: "/videos/explainers/translation-he.mp4",
    poster: "/videos/explainers/translation-he.jpg",
    seconds: 184,
    titleHe: "תרגום: איך הריבוזום בונה חלבון לפי ה-mRNA",
    summaryHe: "tRNA טעון מתאים בין קודון לחומצת אמינו. הריבוזום מתחיל ב-AUG, עובר מחזור של כניסה לאתר A, קשר פפטידי וטרנסלוקציה — עד שקודון סיום מביא release factor שמשחרר את השרשרת.",
    topic: "molecular-biology",
    lesson: "b1-gene-expression",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
  "action-potential": {
    slug: "action-potential",
    src: "/videos/explainers/action-potential-he.mp4",
    poster: "/videos/explainers/action-potential-he.jpg",
    seconds: 191,
    titleHe: "פוטנציאל פעולה: איך נוירון שולח אות חשמלי",
    summaryHe: "פוטנציאל מנוחה, סף ומשוב חיובי של תעלות הנתרן, אינאקטיבציה ויציאת אשלגן, היפרפולריזציה והתקופה הרפרקטורית — ואיך האות מתקדם לאורך האקסון, ומהר יותר במיאלין.",
    topic: "physiology",
    lesson: "ph-action-potential",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
  "dna-replication": {
    slug: "dna-replication",
    src: "/videos/explainers/dna-replication-he.mp4",
    poster: "/videos/explainers/dna-replication-he.jpg",
    seconds: 206,
    titleHe: "שכפול DNA: איך תא מעתיק את הגנום שלו",
    summaryHe: "בועת השכפול והמזלג, הליקאז, SSB וטופואיזומראז, פריימר ו-DNA פולימראז III שבונה רק 5′→3′ — ולכן הגדיל המוביל נבנה ברצף והגדיל המאחר במקטעי אוקזאקי — ואיך פולימראז I, ליגאז וההגהה משלימים את העבודה.",
    topic: "molecular-biology",
    lesson: "mol-replication-fork",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
  "transcription": {
    slug: "transcription",
    src: "/videos/explainers/transcription-he.mp4",
    poster: "/videos/explainers/transcription-he.jpg",
    seconds: 194,
    titleHe: "שעתוק: מ-DNA ל-mRNA בוגר",
    summaryHe: "RNA פולימראז קורא את גדיל התבנית ובונה RNA בכיוון 5′→3′ בלי פריימר; פרומוטור, σ בחיידקים ופקטורי שעתוק ו-TATA box באאוקריוטים; הארכה וסיום — ואחר כך כובע, זנב poly-A ושחבור שהופכים pre-mRNA ל-mRNA בוגר שיוצא מהגרעין.",
    topic: "molecular-biology",
    lesson: "mol-transcription-euk",
    voiceCreditHe: "הקריינות נוצרה ב-ElevenLabs",
  },
};

export const videoPageHref = (lang: string, slug: string) => `/${lang}/videos/${slug}`;
