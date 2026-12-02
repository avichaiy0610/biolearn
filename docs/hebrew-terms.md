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

Correct Hebrew that looks similar — keep it:
- **הצלבת הראייה** (optic chiasm), **הצלבה** of collagen/polymers (cross-linking), **תגובה צולבת** (cross-reactivity).
- **סליל-על** of nucleosomal DNA (superhelix) — not a coiled coil.
- **דלוק / כבוי** for operons and genes (colloquial, used in class).
- **פעימה** of the heart, pulsatile hormone release; **מושהית** (delayed hypersensitivity).

Open (Avichai to decide): the course material writes **רצפטור** ~13× more than **קולטן**, and **nondisjunction**
rather than **אי-היפרדות**; both Hebrew forms are standard textbook Hebrew, so they were left as they are.
