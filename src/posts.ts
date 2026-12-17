import { marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  series?: string;
  html: string;
  minutes: number;
};

// Every Markdown file in src/posts (except ones starting with "_" or README) becomes a post.
const files = import.meta.glob("./posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parse(path: string, raw: string): Post | null {
  const name = path.split("/").pop()!.replace(/\.md$/, "");
  if (name.startsWith("_") || name === "README") return null;
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  const body = m ? m[2] : raw;
  if (m)
    for (const line of m[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    }
  if (meta.draft === "true") return null;
  return {
    slug: meta.slug || name,
    title: meta.title || name,
    date: meta.date || "",
    summary: meta.summary || "",
    tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    series: meta.series,
    html: marked.parse(body, { async: false }) as string,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
  };
}

export const posts: Post[] = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(d: string) {
  const t = new Date(d + "T12:00:00");
  return isNaN(+t) ? d : t.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
