import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { visit, SKIP } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Element, Root, ElementContent } from "hast";

export type Heading = { id: string; text: string };

type Ctx = {
  /** Section folder, for resolving img/ paths. */
  section: string;
  /** Source file, for error messages. */
  file: string;
  /** Every valid /docs/ URL; links to anything else under /docs/ fail the build. */
  known: Set<string>;
};

/** Served URL of a section's image (copied there by scripts/sync-doc-media.mjs). */
export const mediaUrl = (section: string, file: string) => `/docs-media/${section}/${file}`;

/**
 * Markdown → HTML for docs:
 * - a paragraph holding only an image becomes <figure> with the title (or alt) as caption;
 *   `img/x.png` resolves to the section's img folder; a missing file is left out with a warning
 *   so a guide can ship before its screenshots are captured
 * - a blockquote starting with **Tip:**, **Note:** or **Important:** becomes a callout
 * - external links open in a new tab; /docs/ links are checked
 * - collects h2 headings for the "On this page" list
 */
export async function renderMarkdown(md: string, ctx: Ctx): Promise<{ html: string; headings: Heading[] }> {
  const headings: Heading[] = [];

  const docsPlugin = () => (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      // Figures
      if (node.tagName === "p" && parent && typeof index === "number") {
        const kids = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
        if (kids.length === 1 && kids[0].type === "element" && kids[0].tagName === "img") {
          const img = kids[0];
          const src = String(img.properties.src ?? "");
          const alt = String(img.properties.alt ?? "");
          const caption = String(img.properties.title ?? "") || alt;
          if (src.startsWith("img/")) {
            const name = src.slice(4);
            const onDisk = path.join(path.dirname(ctx.file), "img", name);
            if (!fs.existsSync(onDisk)) {
              console.warn(`[docs] ${path.relative(process.cwd(), ctx.file)}: screenshot not captured yet: img/${name}`);
              parent.children.splice(index, 1);
              return [SKIP, index];
            }
            img.properties.src = mediaUrl(ctx.section, name);
          }
          img.properties.loading = "lazy";
          img.properties.decoding = "async";
          delete img.properties.title;
          const figure: Element = {
            type: "element",
            tagName: "figure",
            properties: {},
            children: [
              img,
              { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }] },
            ],
          };
          parent.children[index] = figure;
          return SKIP;
        }
      }

      // Callouts
      if (node.tagName === "blockquote") {
        const first = node.children.find((c): c is Element => c.type === "element");
        const strong = first?.children.find((c): c is Element => c.type === "element" && c.tagName === "strong");
        const label = strong ? toString(strong).replace(/:$/, "").toLowerCase() : "";
        if (["tip", "note", "important"].includes(label)) {
          node.tagName = "aside";
          node.properties = { className: ["callout", `callout-${label}`] };
        }
      }

      // Links
      if (node.tagName === "a") {
        const href = String(node.properties.href ?? "");
        if (/^https?:\/\//.test(href)) {
          node.properties.target = "_blank";
          node.properties.rel = ["noopener", "noreferrer"];
        } else if (href.startsWith("/docs/")) {
          const bare = href.split("#")[0];
          if (!ctx.known.has(bare)) throw new Error(`${ctx.file}: broken docs link ${href}`);
        }
      }

      // Headings for "On this page"
      if (node.tagName === "h2" && node.properties.id) {
        headings.push({ id: String(node.properties.id), text: toString(node) });
      }
      // Tables scroll sideways on phones
      if (node.tagName === "table" && parent && typeof index === "number") {
        const wrap: Element = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"] },
          children: [node as ElementContent],
        };
        parent.children[index] = wrap;
        return SKIP;
      }
    });
  };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(docsPlugin)
    .use(rehypeStringify)
    .process(md);

  return { html: String(file), headings };
}
