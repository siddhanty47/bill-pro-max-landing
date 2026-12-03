import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown, type Heading } from "./markdown";

/**
 * Docs live in content/docs/ — the single source of truth.
 *
 *   content/docs/<section>/index.md   section title, description, order (+ optional intro text)
 *   content/docs/<section>/<topic>.md one guide: title, description, order, updated, shots
 *   content/docs/<section>/img/*      screenshots used by that section's guides
 *
 * URLs: /docs/, /docs/<section>/, /docs/<section>/<topic>/. See content/docs/README.md.
 */
export const DOCS_DIR = path.join(process.cwd(), "content", "docs");

export type Shot = {
  /** File name under the section's img/ folder. */
  file: string;
  /** App path to open, e.g. /challans */
  path: string;
  /** Optional CSS selector to screenshot instead of the whole page. */
  selector?: string;
  /** Optional selectors clicked in order before the screenshot (open a form, a row…). */
  click?: string | string[];
};

export type DocMeta = {
  section: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  updated?: string;
  shots: Shot[];
  href: string;
};

export type Section = {
  slug: string;
  title: string;
  description: string;
  order: number;
  href: string;
  intro: string;
  docs: DocMeta[];
};

export type Doc = DocMeta & { html: string; headings: Heading[] };

function str(data: Record<string, unknown>, key: string, file: string): string {
  const v = data[key];
  if (typeof v !== "string" || !v.trim()) throw new Error(`${file}: frontmatter "${key}" is required`);
  return v.trim();
}

function num(data: Record<string, unknown>, file: string): number {
  const v = data.order;
  if (typeof v !== "number") throw new Error(`${file}: frontmatter "order" must be a number`);
  return v;
}

function read(file: string) {
  return matter(fs.readFileSync(file, "utf8"));
}

let cache: Section[] | null = null;

/** Every section with its guides, both sorted by `order`. */
export function getSections(): Section[] {
  if (cache) return cache;
  const sections = fs
    .readdirSync(DOCS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const dir = path.join(DOCS_DIR, d.name);
      const indexFile = path.join(dir, "index.md");
      if (!fs.existsSync(indexFile)) throw new Error(`${dir}: missing index.md`);
      const index = read(indexFile);
      const docs = fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".md") && f !== "index.md")
        .map((f): DocMeta => {
          const file = path.join(dir, f);
          const { data } = read(file);
          const slug = f.replace(/\.md$/, "");
          return {
            section: d.name,
            slug,
            title: str(data, "title", file),
            description: str(data, "description", file),
            order: num(data, file),
            updated: data.updated ? String(data.updated) : undefined,
            shots: Array.isArray(data.shots) ? (data.shots as Shot[]) : [],
            href: `/docs/${d.name}/${slug}/`,
          };
        })
        .sort((a, b) => a.order - b.order);
      return {
        slug: d.name,
        title: str(index.data, "title", indexFile),
        description: str(index.data, "description", indexFile),
        order: num(index.data, indexFile),
        href: `/docs/${d.name}/`,
        intro: index.content.trim(),
        docs,
      };
    })
    .sort((a, b) => a.order - b.order);
  cache = sections;
  return sections;
}

export function getSection(slug: string): Section | undefined {
  return getSections().find((s) => s.slug === slug);
}

/** Every docs URL, used for link checking and the sitemap. */
export function allDocHrefs(): Set<string> {
  const hrefs = new Set<string>(["/docs/"]);
  for (const s of getSections()) {
    hrefs.add(s.href);
    s.docs.forEach((d) => hrefs.add(d.href));
  }
  return hrefs;
}

/** All guides in reading order, for previous / next links. */
export function flatDocs(): DocMeta[] {
  return getSections().flatMap((s) => s.docs);
}

export async function getDoc(section: string, slug: string): Promise<Doc | undefined> {
  const meta = getSection(section)?.docs.find((d) => d.slug === slug);
  if (!meta) return undefined;
  const file = path.join(DOCS_DIR, section, `${slug}.md`);
  const { content } = read(file);
  const { html, headings } = await renderMarkdown(content, { section, file, known: allDocHrefs() });
  return { ...meta, html, headings };
}

export async function renderSectionIntro(section: Section): Promise<string> {
  if (!section.intro) return "";
  const file = path.join(DOCS_DIR, section.slug, "index.md");
  return (await renderMarkdown(section.intro, { section: section.slug, file, known: allDocHrefs() })).html;
}
