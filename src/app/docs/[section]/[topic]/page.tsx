import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocsShell from "@/components/Docs/DocsShell";
import { flatDocs, getDoc, getSection, getSections } from "@/lib/docs/content";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";
import styles from "@/components/Docs/Docs.module.css";

type Params = { params: Promise<{ section: string; topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flatDocs().map((d) => ({ section: d.section, topic: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section, topic } = await params;
  const doc = getSection(section)?.docs.find((d) => d.slug === topic);
  if (!doc) return {};
  return {
    title: `${doc.title} | Bill Pro Max guides`,
    description: doc.description,
    alternates: { canonical: doc.href },
    openGraph: { title: doc.title, description: doc.description, url: doc.href, type: "article" },
  };
}

export default async function GuidePage({ params }: Params) {
  const { section: sectionSlug, topic } = await params;
  const section = getSection(sectionSlug);
  const doc = await getDoc(sectionSlug, topic);
  if (!section || !doc) notFound();

  const all = flatDocs();
  const i = all.findIndex((d) => d.href === doc.href);
  const prev = all[i - 1];
  const next = all[i + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Guides", item: `${SITE_URL}/docs/` },
      { "@type": "ListItem", position: 2, name: section.title, item: `${SITE_URL}${section.href}` },
      { "@type": "ListItem", position: 3, name: doc.title, item: `${SITE_URL}${doc.href}` },
    ],
  };

  return (
    <DocsShell
      sections={getSections()}
      current={doc.href}
      crumbs={[
        { href: "/docs/", text: "Guides" },
        { href: section.href, text: section.title },
        { href: doc.href, text: doc.title },
      ]}
      aside={
        doc.headings.length > 1 ? (
          <nav aria-label="On this page">
            <p className={styles.asideTitle}>On this page</p>
            <ul className={styles.toc}>
              {doc.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <h1 className={styles.title}>{doc.title}</h1>
        <p className={styles.lede}>{doc.description}</p>
        {doc.updated ? <p className={styles.meta}>Last updated {doc.updated}</p> : null}
        <div className={styles.prose} dangerouslySetInnerHTML={{ __html: doc.html }} />
      </article>
      <nav className={styles.pager} aria-label="More guides">
        {prev ? (
          <a href={prev.href}>
            <span className={styles.pagerLabel}>Previous</span>
            <span className={styles.pagerTitle}>{prev.title}</span>
          </a>
        ) : null}
        {next ? (
          <a href={next.href} className={styles.pagerNext}>
            <span className={styles.pagerLabel}>Next</span>
            <span className={styles.pagerTitle}>{next.title}</span>
          </a>
        ) : null}
      </nav>
      <p className={styles.help}>
        Stuck or found a mistake? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </DocsShell>
  );
}
