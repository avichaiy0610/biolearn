import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { hasLocale } from "@/lib/dictionaries";
import { practiceForCourse, practiceItem, totalPoints } from "@/content/practice";
import { lessonBySlug } from "@/content/lessons";
import LessonFigure from "@/components/lesson/LessonFigure";
import { GFM, md } from "@/components/lesson/markdown";
import { isolatePrimes } from "@/lib/text";

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[course]/practice/[item]">): Promise<Metadata> {
  const { course, item } = await params;
  const it = practiceItem(course, item);
  return it ? { title: it.titleHe, robots: { index: false } } : {};
}

// Practice tables are short (lanes, genotypes): fit them to a 390px screen instead of the lessons' 28rem minimum.
const mdPractice: typeof md = {
  ...md,
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-[15px] leading-7">{children}</table>
    </div>
  ),
};

// Markdown with optional [[figure:id]] lines, as in lesson bodies.
function Rich({ text }: { text: string }) {
  const chunks = text.split(/^\[\[figure:([a-z0-9-]+)\]\]$/m);
  return (
    <>
      {chunks.map((c, i) =>
        i % 2 === 1 ? <LessonFigure key={i} id={c} /> : c.trim() ? <ReactMarkdown key={i} remarkPlugins={GFM} components={mdPractice}>{c}</ReactMarkdown> : null,
      )}
    </>
  );
}

export default async function PracticeItemPage({ params }: PageProps<"/[lang]/courses/[course]/practice/[item]">) {
  const { lang, course, item: itemId } = await params;
  if (!hasLocale(lang)) notFound();
  const set = practiceForCourse(course);
  const item = practiceItem(course, itemId);
  if (!set || !item) notFound();

  const idx = set.items.findIndex((i) => i.id === item.id);
  const next = set.items[idx + 1];
  const box = "rounded-[18px] border border-line bg-surface p-5 sm:p-6";

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-6" dir="rtl">
      <nav className="text-sm text-muted">
        <Link href={`/${lang}/courses/${course}`} className="text-brand hover:underline">חזרה לקורס</Link>
        <span className="mx-2">·</span>
        <span>תרגול בפורמט ההערכה</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-bold text-brand">
          {item.kind === "paper" ? "קריאה והצגה של מאמר" : "תרחיש מחקרי"} · <bdi>{item.topicHe}</bdi> · כ-{item.minutes} דקות · {totalPoints(item)} נקודות
        </p>
        <h1 className="mt-2 text-[clamp(26px,3.6vw,38px)] font-black leading-tight tracking-tight">{isolatePrimes(item.titleHe)}</h1>
        <p className="mt-2 text-sm text-muted">כתבו תשובה לכל סעיף לפני שאתם פותחים את התשובה לדוגמה — כך בדיוק נבדק הקורס.</p>
      </header>

      {item.kind === "paper" ? (
        <section className={`mt-6 ${box}`}>
          <p className="text-sm font-bold text-ink" dir="ltr">{item.citation}</p>
          <Rich text={item.introHe} />
          <h2 className="mt-6 text-xl font-black">המאמר בקצרה</h2>
          <Rich text={item.summaryHe} />
        </section>
      ) : (
        <section className={`mt-6 ${box}`}>
          <h2 className="text-xl font-black">התרחיש</h2>
          <Rich text={item.contextHe} />
        </section>
      )}

      <ol className="mt-6 space-y-4">
        {item.parts.map((p, i) => (
          <li key={p.id} id={`part-${p.id}`} className={`scroll-mt-24 ${box}`}>
            <p className="text-xs font-bold text-brand">
              סעיף {String.fromCharCode(0x5d0 + i)} · {p.points} {p.points === 1 ? "נקודה" : "נקודות"}
              {p.lines ? ` · עד ${p.lines} שורות` : ""}
            </p>
            <Rich text={p.promptHe} />
            <details className="group mt-2 rounded-xl border border-line bg-surface-2 px-4 py-3">
              <summary className="cursor-pointer text-sm font-bold text-brand">הצגת התשובה לדוגמה</summary>
              <Rich text={p.answerHe} />
              {p.gradingHe && (
                <div className="mt-3 rounded-lg border border-amber/40 bg-amber-tint px-3 py-2">
                  <p className="text-xs font-bold text-amber">מה נותן ניקוד מלא</p>
                  <Rich text={p.gradingHe} />
                </div>
              )}
            </details>
          </li>
        ))}
      </ol>

      {item.lessons.length > 0 && (
        <section className={`mt-6 ${box}`}>
          <h2 className="text-lg font-black">הרקע ביחידות</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {item.lessons.map((l) => {
              const lesson = lessonBySlug(l.slug);
              if (!lesson) return null;
              return (
                <li key={`${l.slug}#${l.section ?? ""}`}>
                  <Link
                    href={`/${lang}/learn/${l.slug}${l.section ? `#${l.section}` : ""}`}
                    className="inline-block rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm text-ink hover:border-brand"
                  >
                    {l.labelHe}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="mt-8 flex items-center justify-between text-sm">
        <Link href={`/${lang}/courses/${course}#practice`} className="text-brand hover:underline">כל תרגילי הקורס</Link>
        {next && (
          <Link href={`/${lang}/courses/${course}/practice/${next.id}`} className="font-bold text-brand hover:underline">
            הבא: {next.titleHe} ←
          </Link>
        )}
      </div>
    </div>
  );
}
