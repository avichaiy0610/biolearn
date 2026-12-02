import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { isolatePrimes } from "@/lib/text";

// Shared markdown setup for lesson pages and practice pages (moved here from app/[lang]/learn/[lesson]/page.tsx).
// Inline code = symbols, genotypes and formulas: isolated, so Hebrew prose keeps its order.
// Direction follows the first letter (Latin/Greek → LTR, Hebrew → RTL): "P(Aa | סגול) = …" and
// "χ² = Σ …" read LTR, "מרחק = ½ × …" reads RTL.
// GFM for tables; single "~" stays literal (the text writes "~90%" for "about 90%").
// Ions, primes and charges ("Na⁺", "5'→3'") are isolated in every text node so RTL prose keeps their order.
export type MdNode = { type: string; value?: string; children?: MdNode[] };
const remarkIsolate = () => (tree: MdNode) => {
  const walk = (n: MdNode) => {
    if (n.type === "text" && n.value) n.value = isolatePrimes(n.value);
    n.children?.forEach(walk);
  };
  walk(tree);
};
export const GFM = [[remarkGfm, { singleTilde: false }], remarkIsolate] as NonNullable<Parameters<typeof ReactMarkdown>[0]["remarkPlugins"]>;
export const md: Components = {
  h2: () => null, // headings are rendered by the section wrapper
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[28rem] border-collapse text-[15px] leading-7">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-2">{children}</thead>,
  th: ({ children }) => <th className="border-b border-line px-3 py-2 text-start font-bold text-ink">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-3 py-2 align-top text-ink">{children}</td>,
  p: ({ children }) => <p className="my-4 text-[16.5px] leading-8 text-ink">{children}</p>,
  ul: ({ children }) => <ul className="my-4 list-disc space-y-2 ps-6 text-[16.5px] leading-8">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 list-decimal space-y-2 ps-6 text-[16.5px] leading-8">{children}</ol>,
  strong: ({ children }) => <strong className="font-bold text-ink">{children}</strong>,
  // fenced code (R snippets): a left-to-right block that scrolls instead of wrapping
  pre: ({ children }) => (
    <pre dir="ltr" className="my-4 overflow-x-auto rounded-xl border border-line bg-surface-2 p-4 text-start font-mono text-[14px] leading-6 text-ink">{children}</pre>
  ),
  code: ({ children, className }) => {
    const text = String(children);
    if (className?.startsWith("language-") || text.includes("\n")) return <code className="font-mono">{children}</code>;
    return (
      <bdi dir={/^[^A-Za-zͰ-Ͽ֐-׿]*[֐-׿]/.test(text) ? "rtl" : "ltr"} className={`rounded bg-surface-2 px-1.5 py-0.5 text-[0.93em] font-semibold text-brand whitespace-nowrap ${text.length > 18 ? "inline-block max-w-full overflow-x-auto align-middle" : ""}`}>
        {text}
      </bdi>
    );
  },
};
