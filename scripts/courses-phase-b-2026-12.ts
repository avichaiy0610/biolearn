/**
 * Other universities, phase B (2026-12-06): elective courses (kind "elective"), starting with HUJI track 4010.
 * Plans live in content/course-plans (huji-electives.ts). Year 3 = "years 2–3" electives.
 *
 *   npx tsx scripts/courses-phase-b-2026-12.ts --dry-run
 *   npx tsx scripts/courses-phase-b-2026-12.ts
 *   npx tsx scripts/courses-phase-b-2026-12.ts --rollback .backups/courses-phase-b-<ts>.json
 */
import "dotenv/config";
import { createClient, type InStatement } from "@libsql/client";
import fs from "fs";
import path from "path";

const db = createClient({ url: process.env.DATABASE_URL ?? "", authToken: process.env.DATABASE_AUTH_TOKEN });
const NOW = new Date().toISOString();
type Sem = "A" | "B" | "Y";
type C = { slug: string; university: string; nameHe: string; nameEn: string; year: number; semester: Sem; descHe: string; descEn: string };

const huji = (slug: string, nameHe: string, nameEn: string, semester: Sem, descHe: string, descEn: string): C =>
  ({ slug, university: "huji", nameHe, nameEn, year: 3, semester, descHe, descEn });

export const NEW: C[] = [
  huji("huji-human-genetics", "תורשת האדם", "Human Heredity", "A", "גנום האדם, אברציות כרומוזומליות, מיפוי ואבחון של מחלות גנטיות, מוטציות דינמיות, החתמה, מחלות מיטוכונדריאליות וריפוי גנטי.", "The human genome, chromosomal aberrations, mapping and diagnosis of genetic disease, dynamic mutations, imprinting, mitochondrial disease and gene therapy."),
  huji("huji-microbial-ecology", "אקולוגיה מיקרוביאלית", "Microbial Ecology", "B", "איך חוקרים חברות חיידקים, תהליכים ומחזורי חומרים, סביבות מיקרוביאליות ואבולוציה מיקרוביאלית.", "Studying microbial communities, microbial processes and element cycles, microbial habitats and microbial evolution."),
  huji("huji-animal-behavior", "התנהגות בעלי-חיים", "Animal Behavior", "A", "גנים, עצבים והורמונים בהתנהגות, למידה, שעונים, ניווט, חיפוש מזון, רבייה, תקשורת והתנהגות חברתית.", "Genes, nerves and hormones in behavior; learning, clocks, navigation, foraging, reproduction, communication and social behavior."),
  huji("huji-neural-behavior", "מנגנונים עצביים בהתנהגות של בעלי חיים", "Neural Mechanisms of Animal Behavior", "A", "נוירואתולוגיה: רשתות מוטוריות, שמיעה, ריח, חוש חשמלי, ראייה, קידוד עצבי, התמצאות במרחב וחישוביות עצבית.", "Neuroethology: motor networks, hearing, olfaction, electroreception, vision, neural coding, spatial navigation and neural computation."),
  huji("huji-plant-development", "מבט חטוף לעולם מופלא: התפתחות צמחים", "Plant Development", "B", "התפתחות העלה, מריסטמות, השעון והמעבר לפריחה, ומוות תאי מכוון בצמחים.", "Leaf development, meristems, the clock and the transition to flowering, and programmed cell death in plants."),
  huji("huji-clocks", "שעונים ביולוגיים", "Biological Clocks", "B", "שעוני יממה ממולקולה ועד התנהגות — בחיידקים, בצמחים וביונקים — ומקצבים עונתיים.", "Circadian clocks from molecules to behavior — in bacteria, plants and mammals — and seasonal rhythms."),
  huji("huji-biostat-adv", "ביוסטטיסטיקה מתקדמת", "Advanced Biostatistics", "A", "אומדנים ו-bootstrap, ANOVA, מבחנים מדורגים, השוואות מרובות, פרמוטציות, PCA וסיווג.", "Estimators and bootstrap, ANOVA, rank tests, multiple comparisons, permutations, PCA and classification."),
  huji("huji-cancer", "ביולוגיה של הסרטן", "Cancer Biology", "A", "אונקוגנים ומדכאי גידול, מחזור התא ואפופטוזיס, איתות, סביבת הגידול, גרורות, חיסון, גנומיקה ואפיגנטיקה של סרטן.", "Oncogenes and tumor suppressors, the cell cycle and apoptosis, signaling, the tumor microenvironment, metastasis, immunity, cancer genomics and epigenetics."),
  huji("huji-microscopy", "מיקרוסקופיה למדעי החיים", "Microscopy for Life Sciences", "A", "עקרונות אופטיים, מיקרוסקופיית אור ופלואורסצנציה, ניתוח תמונה ומיקרוסקופיית אלקטרונים.", "Optical principles, light and fluorescence microscopy, image analysis and electron microscopy."),
  huji("huji-pathogen-cell", "ביולוגיה תאית של חיידקים גורמי מחלות", "Cell Biology of Bacterial Pathogens", "B", "הממשק בין חיידק לתא מארח: היצמדות, הפרשת אפקטורים, חטיפת ממברנות ושלד התא, רעלנים ותגובת המארח.", "The pathogen–host cell interface: adhesion, effector secretion, hijacking of membranes and the cytoskeleton, toxins and the host response."),
  huji("huji-ncrna", "הביולוגיה של רנ\"א לא-מקודד", "The Biology of Non-coding RNA", "A", "מבנה RNA, טלומראז, RNAi, miRNA, piRNA, RNA בחיידקים, שחבור, שינויים ועריכה, lncRNA ועולם ה-RNA.", "RNA structure, telomerase, RNAi, miRNA, piRNA, bacterial RNA, splicing, modifications and editing, lncRNA and the RNA world."),
  huji("huji-r-stats", "סטטיסטיקה מעשית באמצעות R", "Practical Statistics with R", "B", "עבודה ב-R: מבחנים, מודלים ליניאריים, מבחנים מרובים, סימולציות, ביטוי גנים, קיבוץ וסיווג.", "Working in R: tests, linear models, multiple testing, simulations, gene expression, clustering and classification."),
  huji("huji-animal-evolution", "אבולוציה של עולם החי", "Evolution of the Animal Kingdom", "B", "מהפרה-קמבריון ועד הפלייסטוקן: הפיצוץ הקמברי, המעבר ליבשה והקבוצות המודרניות — וכלי המחקר האבולוציוני.", "From the Precambrian to the Pleistocene: the Cambrian explosion, the move to land and the modern groups — and the tools of evolutionary research."),
  huji("huji-evo-devo", "אבולוציה והתפתחות (evo-devo)", "Evolution and Development (evo-devo)", "B", "איך שינויים בהתפתחות העוברית יוצרים מבני גוף חדשים.", "How changes in embryonic development create new body plans."),
  huji("huji-energy-organelles", "ביולוגיה של אברוני האנרגיה בתא", "Biology of the Energy Organelles", "B", "כלורופלסטים ומיטוכונדריות: אבולוציה, ביוגנזה, העברת אלקטרונים, ביטוי הגנום האברוני ודו-שיח עם הגרעין.", "Chloroplasts and mitochondria: evolution, biogenesis, electron transport, organellar gene expression and cross-talk with the nucleus."),
  huji("huji-phage-engineering", "הנדסה גנטית של חיידקים ובקטריופאג'ים", "Genetic Engineering of Bacteria and Phages", "B", "שיבוט, יצירת מוטנטים, אנליזה גנטית ומניפולציה גנומית בפרוקריוטים.", "Cloning, mutant generation, genetic analysis and genome manipulation in prokaryotes."),
  huji("huji-protein-design", "תכנון ואבולוציה של חלבונים", "Protein Design and Evolution", "B", "תכנון חלבונים חישובי וניסויי ואבולוציה מכוונת.", "Computational and experimental protein design and directed evolution."),
  huji("huji-iron", "הברזל כמתכת החיים בבריאות ובחולי", "Iron in Health and Disease", "A", "הכימיה והביולוגיה של הברזל, הומאוסטזיס של ברזל ומחלות הקשורות לברזל.", "The chemistry and biology of iron, iron homeostasis and iron-related disease."),
];

async function rollback(file: string) {
  const b = JSON.parse(fs.readFileSync(file, "utf8"));
  await db.batch(b.created.map((slug: string) => ({ sql: `DELETE FROM Course WHERE slug=?`, args: [slug] })), "write");
  console.log("rolled back", b.created.length);
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--rollback") return rollback(args[1]);
  const dry = args.includes("--dry-run");
  const existing = new Set((await db.execute(`SELECT slug FROM Course`)).rows.map((r) => String(r.slug)));
  const stmts: InStatement[] = [];
  const created: string[] = [];
  const nextPos = new Map<string, number>();
  for (const c of NEW) {
    if (existing.has(c.slug)) { console.log("exists:", c.slug); continue; }
    const key = `${c.university}|${c.year}|${c.semester}`;
    if (!nextPos.has(key)) nextPos.set(key, Number((await db.execute({ sql: `SELECT COALESCE(MAX(position),-1)+1 AS p FROM Course WHERE university=? AND year=? AND semester=?`, args: [c.university, c.year, c.semester] })).rows[0].p));
    const pos = nextPos.get(key)!; nextPos.set(key, pos + 1);
    stmts.push({
      sql: `INSERT INTO Course (slug, "nameHe", "nameEn", year, semester, "descHe", "descEn", units, position, university, kind, "updatedAt") VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      args: [c.slug, c.nameHe, c.nameEn, c.year, c.semester, c.descHe, c.descEn, "[]", pos, c.university, "elective", NOW],
    });
    created.push(c.slug);
    console.log(`create ${c.slug} (year ${c.year} ${c.semester}, position ${pos})`);
  }
  if (dry) { console.log("dry run —", stmts.length, "not sent"); return; }
  if (!stmts.length) { console.log("nothing to do"); return; }
  const file = path.join(".backups", `courses-phase-b-${NOW.replace(/[:.]/g, "-")}.json`);
  fs.mkdirSync(".backups", { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ created }, null, 1));
  await db.batch(stmts, "write");
  console.log("done; backup →", file);
}
main().catch((e) => { console.error(e); process.exit(1); });
