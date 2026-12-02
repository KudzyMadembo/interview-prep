import { useMemo } from "react";
import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Level-2 headings of a markdown text, for a lesson's section menu. */
export function headingsOf(text: string): { id: string; title: string }[] {
  const out: { id: string; title: string }[] = [];
  let inFence = false;
  for (const line of (text ?? "").split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    const m = !inFence && /^## +(.+?)\s*#*\s*$/.exec(line);
    if (m) out.push({ id: slugify(m[1]), title: m[1].replace(/[*_`]/g, "") });
  }
  return out;
}

/** Renders trusted (our own content) markdown. With `anchors`, level-2 headings get ids for in-page links. */
export default function Markdown({ text, className = "", anchors = false }: { text: string; className?: string; anchors?: boolean }) {
  const html = useMemo(() => {
    const raw = marked.parse(text ?? "") as string;
    return anchors ? raw.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => `<h2 id="${slugify(inner)}">${inner}</h2>`) : raw;
  }, [text, anchors]);
  return <div className={`md ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
