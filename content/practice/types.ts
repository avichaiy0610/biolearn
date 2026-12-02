// Practice in the course's real assessment format (Drive-audit item 3, pilot 2026-12-02).
// Exam-style courses get research scenarios: a context, data (table or figure) and multi-part open questions with
// points, a model answer and grading notes — the format of the course's own exams. Courses assessed by home
// assignments or paper presentations also get guided paper reading. Every scenario is original (written for the
// site, in the style of the course, never copied from an exam).
// Level (Avichai, 2026-12-02): match the course's real exercises — short parts of 1–4 points with 1–5-line answers,
// recall mixed with reasoning, grading notes in the course's style ("טעות נפוצה", "התקבל גם"); more than 3 items.

export type PracticePart = {
  id: string;
  promptHe: string; // markdown
  points: number;
  answerHe: string; // markdown — the model answer
  gradingHe?: string; // what earns full / partial credit, common mistakes
  lines?: number; // answer-length limit, as the course states it ("עד 4 שורות")
};

export type LessonLink = { slug: string; section?: string; labelHe: string };

export type ScenarioItem = {
  kind: "scenario";
  id: string;
  titleHe: string;
  topicHe: string; // short tag, e.g. "בקרת שעתוק"
  minutes: number; // suggested time, as in the real exam
  contextHe: string; // markdown; may contain [[figure:id]] lines
  parts: PracticePart[];
  lessons: LessonLink[]; // where the background is taught on the site
};

export type PaperItem = {
  kind: "paper";
  id: string;
  titleHe: string;
  topicHe: string;
  minutes: number;
  citation: string; // full reference of the real paper
  introHe: string; // markdown — why this paper, what to read first
  summaryHe: string; // markdown — the question, approach and key results, in our own words
  parts: PracticePart[]; // reading and presentation questions with model answers
  lessons: LessonLink[];
};

export type PracticeItem = ScenarioItem | PaperItem;

export type PracticeSet = {
  courseSlug: string;
  assessmentHe: string; // markdown — how the course is actually assessed, and how this practice mirrors it
  sourceHe: string; // where the format comes from (syllabus year, exams read)
  items: PracticeItem[];
};
