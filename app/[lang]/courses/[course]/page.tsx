export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { hasLocale } from "@/lib/dictionaries";
import { SEMESTER_LABEL, YEAR_LABEL } from "@/content/courses";
import { getCourse, courseTopics } from "@/lib/courses-db";
import { resolveCourseUnits } from "@/lib/course-data";
import { prisma } from "@/lib/prisma";
import { planForCourse } from "@/content/course-plans";
import { practiceForCourse, totalPoints } from "@/content/practice";
import { resolvePlan } from "@/lib/course-plan";
import CoursePlanView, { type PlanView } from "@/components/CoursePlanView";
import SyllabusPanel from "@/components/SyllabusPanel";
import CourseOrderReport from "@/components/CourseOrderReport";
import PastExamUpload from "@/components/PastExamUpload";
import { getUser } from "@/lib/supabase/server";
import { auth } from "@/auth";
import { SYLLABI } from "@/content/syllabi/data.generated";
import { COURSE_KIND_LABEL, GENERAL_UNIVERSITY, universityBySlug } from "@/content/universities";

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[course]">): Promise<Metadata> {
  const { lang, course: slug } = await params;
  const c = await getCourse(slug);
  if (!c) return {};
  return { title: lang === "he" ? c.nameHe : c.nameEn, description: lang === "he" ? c.descHe : c.descEn };
}

export default async function CoursePage({ params, searchParams }: PageProps<"/[lang]/courses/[course]">) {
  const { lang, course: slug } = await params;
  const viewParam = (await searchParams).view;
  if (!hasLocale(lang)) notFound();
  const course = await getCourse(slug);
  if (!course) notFound();
  const he = lang === "he";
  const L = he ? "he" : "en";
  const uni = universityBySlug(course.university);
  const plan = planForCourse(course.slug);
  const practice = practiceForCourse(course.slug);
  const view: PlanView = viewParam === "lectures" || (viewParam === "tutorials" && (plan?.tutorials.length ?? 0) > 0) ? viewParam : "topics";
  const email = plan ? (await auth().catch(() => null))?.user?.email : null;
  const [resolved, readRows] = await Promise.all([
    plan ? resolvePlan(plan, lang) : Promise.resolve(null),
    email ? prisma.lessonProgress.findMany({ where: { user: { email }, readAt: { not: null } }, select: { lessonSlug: true } }).catch(() => []) : Promise.resolve([]),
  ]);
  // Read marks: a unit the student read through, and the sections of it the plan links to.
  const readSlugs = new Set(readRows.map((r) => r.lessonSlug));
  const planGroups = resolved
    ? resolved[view].map((g) => ({ ...g, entries: g.entries.map((e) => ((e.kind === "lesson" || e.kind === "section") && readSlugs.has(e.key.split("#")[0]) ? { ...e, read: true } : e)) }))
    : null;

  const [units, topics, exams, user] = await Promise.all([
    resolveCourseUnits(course, lang),
    prisma.topic.findMany({ where: { slug: { in: courseTopics(course) } }, select: { slug: true, nameHe: true, nameEn: true, icon: true } }),
    prisma.pastExam
      .findMany({
        where: { courseSlug: course.slug, status: "approved" },
        select: { id: true, year: true, moed: true, university: true, notes: true, fileName: true, url: true, solutionUrl: true },
        orderBy: [{ year: "desc" }, { moed: "asc" }],
      })
      .catch(() => []),
    getUser().catch(() => null),
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-6">
        <Link href={`/${lang}/courses`} className="hover:text-emerald-600">{he ? "קורסים" : "Courses"}</Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-50 font-medium">{he ? course.nameHe : course.nameEn}</span>
      </nav>

      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mb-1">
        {uni && course.university !== GENERAL_UNIVERSITY && <>{he ? uni.nameHe : uni.nameEn} · </>}
        {YEAR_LABEL[L][course.year]} · {SEMESTER_LABEL[L][course.semester]}
        {course.kind !== "required" && <> · {COURSE_KIND_LABEL[L][course.kind]}</>}
      </p>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">{he ? course.nameHe : course.nameEn}</h1>
      <p className="text-zinc-500 dark:text-zinc-400 mb-8">{he ? course.descHe : course.descEn}</p>

      {SYLLABI[course.slug] && (
        <SyllabusPanel s={SYLLABI[course.slug]}>
          {course.units[0] && <CourseOrderReport courseSlug={course.slug} topicSlug={course.units[0].topic} />}
        </SyllabusPanel>
      )}

      {plan && planGroups ? (
        <CoursePlanView lang={lang} courseSlug={course.slug} view={view} groups={planGroups} scheduleNoteHe={plan.scheduleNoteHe} suggested={plan.schedule === "suggested"} lectureOrder={plan.lectureOrder} tutorialOrder={plan.tutorialOrder} hasTutorials={plan.tutorials.length > 0} />
      ) : (
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-4">{he ? "יחידות הלימוד לפי הסדר" : "Units in order"}</h2>
        {units.length === 0 && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-600 p-4">
            {he
              ? "החומר לקורס הזה עוד בכתיבה. בינתיים אפשר לעבור על הנושאים הקרובים בדף הנושאים."
              : "Material for this course is still being written. Meanwhile, browse the related topics."}
          </p>
        )}
        <ol className="space-y-2">
          {units.map((u, i) => (
            <li key={u.key}>
              <Link
                href={u.href}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="flex-1 text-zinc-900 dark:text-zinc-50">{he ? u.nameHe : u.nameEn}</span>
                <span className="text-xs text-zinc-400 shrink-0">
                  {u.kind === "process" ? (he ? "🎬 אנימציה" : "🎬 Animation") : (he ? "📖 קריאה" : "📖 Reading")}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      )}

      {practice && (
        <section id="practice" className="mb-10 scroll-mt-24" aria-labelledby="practice-title">
          <h2 id="practice-title" className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-2">✍️ {he ? "תרגול בפורמט ההערכה" : "Practice in the assessment format"}</h2>
          {he && <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 leading-7">{practice.assessmentHe.replace(/\*\*/g, "")}</p>}
          <ul className="space-y-2">
            {practice.items.map((it) => (
              <li key={it.id}>
                <Link
                  href={`/${lang}/courses/${course.slug}/practice/${it.id}`}
                  className="flex items-center gap-3 flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 hover:border-emerald-400 dark:hover:border-emerald-500"
                >
                  <span className="text-xs font-semibold rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 px-2 py-0.5">
                    {it.kind === "paper" ? (he ? "מאמר" : "Paper") : he ? "תרחיש" : "Scenario"}
                  </span>
                  <span className="flex-1 text-zinc-900 dark:text-zinc-50">{it.titleHe}</span>
                  <span className="basis-full sm:basis-auto text-xs text-zinc-400"><bdi>{it.topicHe}</bdi> · {totalPoints(it)} {he ? "נק'" : "pts"} · ~{it.minutes} {he ? "דק'" : "min"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mb-10" aria-labelledby="exams-title">
        <h2 id="exams-title" className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mb-3">📄 {he ? "מבחני עבר" : "Past exams"}</h2>
        {exams.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-600 p-4">
            {he
              ? "עדיין אין מבחני עבר לקורס הזה. בינתיים אפשר לתרגל ממאגר השאלות בדפי הנושאים."
              : "No past exams for this course yet. Meanwhile, practice with the question bank on the topic pages."}
          </p>
        ) : (
          <ul className="space-y-2">
            {exams.map((x) => (
              <li key={x.id} className="flex items-center gap-3 flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-sm">
                <span className="font-semibold">{x.year}</span>
                <span>{x.moed === "מיוחד" ? (he ? "מועד מיוחד" : "Special") : he ? `מועד ${x.moed}'` : `Moed ${x.moed}`}</span>
                {x.university && <span className="text-zinc-500">{x.university}</span>}
                {x.notes && <span className="text-xs text-zinc-400">{x.notes}</span>}
                <span className="ms-auto flex gap-3">
                  {x.fileName && <a href={`/api/past-exams/${x.id}`} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 hover:underline">{he ? "מבחן (PDF)" : "Exam (PDF)"}</a>}
                  {x.url && <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 hover:underline">{he ? "מבחן" : "Exam"} ↗</a>}
                  {x.solutionUrl && <a href={x.solutionUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 hover:underline">{he ? "פתרון" : "Solution"} ↗</a>}
                </span>
              </li>
            ))}
          </ul>
        )}
        <PastExamUpload courseSlug={course.slug} lang={lang} loggedIn={!!user} />
      </section>

      {uni?.sourceUrl && (
        <p className="mb-8 text-xs text-zinc-400">
          {he ? "מבנה הקורס לפי" : "Course placement per"} {he ? uni.programHe : uni.programEn} ·{" "}
          <a href={uni.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 hover:underline">{he ? "המקור הרשמי" : "official source"} ↗</a>
        </p>
      )}

      {topics.length > 0 && <section className="mb-10">
        <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-3">{he ? "נושאים בקורס" : "Topics in this course"}</h2>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <Link key={t.slug} href={`/${lang}/topics/${t.slug}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-sm hover:border-emerald-400">
              <span aria-hidden>{t.icon}</span>{he ? t.nameHe : t.nameEn}
            </Link>
          ))}
        </div>
      </section>}
    </div>
  );
}
