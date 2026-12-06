/**
 * Other universities, phase A (2026-12-06): the statistics courses of the mandatory biology lists that were never
 * created, and the two course descriptions still reading "being written". Plans live in content/course-plans.
 *
 *   npx tsx scripts/courses-phase-a-2026-12.ts --dry-run
 *   npx tsx scripts/courses-phase-a-2026-12.ts
 *   npx tsx scripts/courses-phase-a-2026-12.ts --rollback .backups/courses-phase-a-<ts>.json
 */
import "dotenv/config";
import { createClient, type InStatement } from "@libsql/client";
import fs from "fs";
import path from "path";

const db = createClient({ url: process.env.DATABASE_URL ?? "", authToken: process.env.DATABASE_AUTH_TOKEN });
const NOW = new Date().toISOString();

type Sem = "A" | "B" | "Y";
type NewCourse = { slug: string; university: string; nameHe: string; nameEn: string; year: number; semester: Sem; descHe: string; descEn: string };

const NEW: NewCourse[] = [
  { slug: "tau-statistics", university: "tau", nameHe: "סטטיסטיקה", nameEn: "Statistics", year: 1, semester: "B",
    descHe: "סטטיסטיקה תיאורית, הסתברות והתפלגויות, אמידה ומבחני השערות, מתאם ורגרסיה.", descEn: "Descriptive statistics, probability and distributions, estimation and hypothesis tests, correlation and regression." },
  { slug: "huji-statistics", university: "huji", nameHe: "מבוא להסתברות וסטטיסטיקה", nameEn: "Introduction to Probability and Statistics", year: 1, semester: "B",
    descHe: "הסתברות, משתנים מקריים והתפלגויות, אמידה, רווחי סמך ומבחני השערות.", descEn: "Probability, random variables and distributions, estimation, confidence intervals and hypothesis tests." },
  { slug: "bgu-probability", university: "bgu", nameHe: "מבוא להסתברות", nameEn: "Introduction to Probability", year: 1, semester: "B",
    descHe: "מושגי יסוד בהסתברות, משתנים מקריים והתפלגויות נפוצות, עם דוגמאות מביולוגיה.", descEn: "Basic probability, random variables and common distributions, with examples from biology." },
  { slug: "bgu-statistics", university: "bgu", nameHe: "עקרונות סטטיסטיים בניתוח נתוני מחקר", nameEn: "Statistical Principles in Research Data Analysis", year: 3, semester: "A",
    descHe: "תכנון ניסוי, מבחני השערות, ניתוח שונות, רגרסיה וניתוח נתוני מחקר ביולוגיים.", descEn: "Experimental design, hypothesis tests, analysis of variance, regression and the analysis of biological research data." },
  { slug: "haifa-statistics", university: "haifa", nameHe: "סטטיסטיקה", nameEn: "Statistics", year: 1, semester: "Y",
    descHe: "סטטיסטיקה תיאורית, הסתברות והתפלגויות, אמידה, מבחני השערות ומתאם.", descEn: "Descriptive statistics, probability and distributions, estimation, hypothesis tests and correlation." },
];

const DESC: { slug: string; descHe: string; descEn: string }[] = [
  { slug: "biu-biostatistics", descHe: "תיאור נתונים, התפלגות נורמלית, בדיקת השערות, מבחני Z ו-T, רווחי סמך, χ², מתאם ורגרסיה — עם קריאת פלטים.", descEn: "Describing data, the normal distribution, hypothesis testing, Z and t tests, confidence intervals, χ², correlation and regression — with reading software output." },
  { slug: "tau-zoology", descHe: "המגוון בעולם החי: טקסונומיה ופילוגנזה, הקבוצות העיקריות של חסרי החוליות והחולייתנים, ומערכות הגוף בהשוואה.", descEn: "Animal diversity: taxonomy and phylogeny, the main groups of invertebrates and vertebrates, and comparative body systems." },
];

async function rollback(file: string) {
  const b = JSON.parse(fs.readFileSync(file, "utf8"));
  const stmts: InStatement[] = [];
  for (const slug of b.created) stmts.push({ sql: `DELETE FROM Course WHERE slug=?`, args: [slug] });
  for (const r of b.descBefore) stmts.push({ sql: `UPDATE Course SET "descHe"=?, "descEn"=? WHERE slug=?`, args: [r.descHe, r.descEn, r.slug] });
  await db.batch(stmts, "write");
  console.log("rolled back", b.created.length, "created,", b.descBefore.length, "descriptions");
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--rollback") return rollback(args[1]);
  const dry = args.includes("--dry-run");
  const existing = new Set((await db.execute(`SELECT slug FROM Course`)).rows.map((r) => String(r.slug)));
  const stmts: InStatement[] = [];
  const created: string[] = [];
  for (const c of NEW) {
    if (existing.has(c.slug)) { console.log("exists:", c.slug); continue; }
    const pos = Number((await db.execute({ sql: `SELECT COALESCE(MAX(position),-1)+1 AS p FROM Course WHERE university=? AND year=? AND semester=?`, args: [c.university, c.year, c.semester] })).rows[0].p);
    stmts.push({
      sql: `INSERT INTO Course (slug, "nameHe", "nameEn", year, semester, "descHe", "descEn", units, position, university, kind, "updatedAt") VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      args: [c.slug, c.nameHe, c.nameEn, c.year, c.semester, c.descHe, c.descEn, "[]", pos, c.university, "required", NOW],
    });
    created.push(c.slug);
    console.log(`create ${c.slug} (${c.university}, year ${c.year} ${c.semester}, position ${pos})`);
  }
  const descBefore = (await db.execute({ sql: `SELECT slug, "descHe", "descEn" FROM Course WHERE slug IN (${DESC.map(() => "?").join(",")})`, args: DESC.map((d) => d.slug) })).rows.map((r) => ({ slug: String(r.slug), descHe: String(r.descHe), descEn: String(r.descEn) }));
  for (const d of DESC) {
    stmts.push({ sql: `UPDATE Course SET "descHe"=?, "descEn"=?, "updatedAt"=? WHERE slug=?`, args: [d.descHe, d.descEn, NOW, d.slug] });
    console.log("description:", d.slug);
  }
  if (dry) { console.log("dry run —", stmts.length, "statements not sent"); return; }
  const file = path.join(".backups", `courses-phase-a-${NOW.replace(/[:.]/g, "-")}.json`);
  fs.mkdirSync(".backups", { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ created, descBefore }, null, 1));
  await db.batch(stmts, "write");
  console.log("done; backup →", file);
}
main().catch((e) => { console.error(e); process.exit(1); });
