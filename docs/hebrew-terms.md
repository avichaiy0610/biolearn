# Hebrew terminology — write like the course, not like a translation

Avichai (2026-12-02): texts, figures and animations must not read as machine translation. Use the terms that
Technion lecturers and students actually write. **Evidence source:** `Project One/biology drive/_text/`
(exams, official answer keys, homework solutions, student summaries). When unsure, count both forms there:
`grep -roh "<term>" "biology drive/_text" | wc -l`. A term with ~0 uses in the course material is a calque.

Rules:
- Where students write the English term, write it in Latin (with a hyphen after a Hebrew prefix: `ב-microarray`).
- Established Hebrew terms stay Hebrew (קולטן, תחום, שלפוחית, הכלאה, שחלוף, מדכא, פרומוטור).
- Molecule, protein, gene and drug names are always Latin (see the site rules).

| Don't write (calque) | Write | Course usage |
|---|---|---|
| טיפוס בר / טיפוס הבר | זן בר / זן הבר (or WT) | זן הבר 468, WT 1075; טיפוס בר 0 |
| גשש | גלאי (or פרוב) | גלאי 364, פרוב 190; גשש 1 |
| הצלבה / הצלבת מבחן (genetic cross) | הכלאה / הכלאת מבחן | הכלאה 2416; הצלבת 0 |
| חצי-ממותל | המי-ממותל | 11 vs 0 |
| חצי-שמרני | סמי-קונסרבטיבי | 20 vs 0 |
| טרום-מוטציה | פרה-מוטציה | 11 vs 0 |
| קו-מדכא | קו-רפרסור | 12 vs 0 |
| שלילית-דומיננטית | דומיננטית-שלילית | — |
| תאוחזת X | (תורשה) בתאחיזה ל-X | 180 vs 0 |
| גנים תאוחזים / לא תאוחזים | גנים בתאחיזה / לא בתאחיזה (or linked) | בתאחיזה 1065, linked 2389; תאוחזים 0 |
| השבתה / מושבתת (תעלות Na⁺) | אינאקטיבציה / עוברת אינאקטיבציה / באינאקטיבציה | אינאקטיבציה 325, inactivation 464; השבתה 5, מושבתות 0 |
| ריפרקטורית / ריפרקטוריות | (תקופה) רפרקטורית | רפרקטורית 19, refractory 95; ריפרקטורית 0 |
| השבתת X / X מושבת | אינאקטיבציה של (כרומוזום) X / X שעבר אינאקטיבציה | אינאקטיבציה של כרומוזום/X 25, X inactivation 38; השבתת X 0 |
| הגדיל המפגר / גדיל מפגר | הגדיל המאחר (lagging strand) | lagging strand 181, הגדיל המאחר 8; "מפגר" בחומרי הקורס רק במובן הפוגעני ("עיוור ומפגר"), אף פעם לא לגדיל |
| קטעי אוקזאקי | מקטעי אוקזאקי (Okazaki fragments) | מקטעי אוקזאקי 28, Okazaki 188; "קטעי אוקזאקי" בלי מ- 0 |
| גורם / גורמי שעתוק | פקטור / פקטורי שעתוק | פקטור שעתוק 279, פקטורי השעתוק 136; גורם שעתוק 10, גורמי השעתוק 10 (ציטוטי סילבוס רשמי עם "תעתוק" — לא נוגעים) |
| תעתוק | שעתוק | שעתוק 2779, תעתוק 139 (רק בסילבוסים הרשמיים) |
| הגדיל המקודד / גדיל מקודד | coding strand | coding strand 27; הגדיל המקודד 1, גדיל מקודד 0 |
| מתזווגים | מזדווגים | 16 vs 0 |
| תיקוף / תיקוף צולב | ולידציה / cross-validation | 52 vs 0 |
| פיתול-על | supercoiling | 404 vs 0 |
| צמתי פער | gap junctions | 119 vs 0 |
| מחגר (בראוני / מילר) | Brownian ratchet / Muller's ratchet | 60 vs 0 |
| דגרון / פוספודגרון | degron / phosphodegron | — |
| זוג-כלל | pair-rule | 101 vs 0 |
| מיקרו-מערך | microarray | 237 vs 0 |
| מנה-תגובה | dose-response | 66 vs 0 |
| דו-יציבות | bistability | 35 vs 0 |
| סליל-על (protein) | coiled coil | — |
| רישוי (origins, DCs) | licensing | 34 vs 0 |
| מסלול (lane in a gel) | באר | 796 vs 0 |
| תזוזת תכונות | character displacement | 5 vs 0 |
| אי-היפרדות | nondisjunction (masculine: "ה-nondisjunction התרחש") | 91 vs 0 |

Correct Hebrew that looks similar — keep it:
- **הצלבת הראייה** (optic chiasm), **הצלבה** of collagen/polymers (cross-linking), **תגובה צולבת** (cross-reactivity).
- **סליל-על** of nucleosomal DNA (superhelix) — not a coiled coil.
- **דלוק / כבוי** for operons and genes (colloquial, used in class).
- **פעימה** of the heart, pulsatile hormone release; **מושהית** (delayed hypersensitivity).
- **יורה / ירי / קצב ירי** of a neuron (action potentials) — students write it (יורה 16, ירי 18 in the Drive). Rule 3 below is about replication-origin firing, not neurons.

Decided by Avichai (2026-12-02): **רצפטור / קולטן** — either is fine, no change; **nondisjunction** replaces אי-היפרדות.

## Sentences, not only words (approved by Avichai, 2026-12-02)

A sentence can read as translated even when every word is right. Pilot: 21 sentences in `cell-vesicle-transport`,
`mol-replication-origins` and `ec-competition`, all approved. Rules drawn from them:

1. **No translated idioms.** Write what is meant. "תקפו את השאלה" (attacked) → "חקרו את השאלה"; "מי זה מי" (who's who)
   → say what is identified; "תיעדו את זה קורה" (documented it happening) → "תיעדו את התהליך בזמן אמת";
   "כדי שזה יעבוד" (for this to work) → "התהליך מעלה…"; "החיבור בין העולמות" → "המפגש בין הגישות".
2. **No English-style personification of molecules.** "המזלג יודע להתקדם — אבל מישהו צריך להחליט" → "המזלג מתקדם מעצמו,
   אבל צריך לקבוע…"; "לא יכול לסיים את העבודה" → "לא מצליח לשכפל עד הסוף". Light, common images that Hebrew uses
   too ("תעודת זהות", "משאיות של התא") are fine.
3. **No literal metaphors from English terms.** "fire" is not "ירי / יורה / נורה" → "הפעלה (firing)", "מופעל";
   "licensed" is not "מורשה" → "מוכן לשכפול (licensed)".
4. **Every sentence has a verb.** "אחרי ההתמזגות, כל ה-SNAREs באותה ממברנה" → "…נמצאים באותה ממברנה".
   Don't start a sentence with ו' the way English starts with "And".
5. **Verbs over noun chains and passive.** "הפירוק של המעטפת מתוזמן" → "נקבע מתי המעטפת מתפרקת";
   "לפי איך X מונחות" → "לפי המיקום של X".
6. **"Never/ever" are not "לעולם / אי פעם"** in plain statements → "אף פעם לא", "לא בא במגע".
7. **Headings say the content**, not a slogan: "לשמור כל דבר במקומו" → "החזרה ל-ER".
8. **Spoken course Hebrew is the target, not formal Hebrew.** "שכפול לוקח 40 דקות" is natural ("לוקח" 927× in the
   course material); "אפשר", "כדי" are fine — don't "upgrade" them to "ניתן", "על מנת".
9. **Named real scientists: no gendered verbs.** (Site-wide pass 2026-12-20: ~260 sentences in ~85 units rewritten —
   "X הראה" → "הניסויים של X הראו", "X קיבל פרס נובל" → "הוענק ל-X", "X קרא לו" → "קיבל את השם", story headings
   "מה עשה / מה מצא" → "מה נעשה / מה נמצא". Narrative sentences that continue with an implied subject and no name
   on the line can still hide one — the sentence-level read catches those.) "בלקבורן ידעה", "מקארתור צפה" → "המחקר של בלקבורן הראה…",
   "במעבדה של שקמן חיפשו…", "תצפיות (מקארתור) גילו…".
