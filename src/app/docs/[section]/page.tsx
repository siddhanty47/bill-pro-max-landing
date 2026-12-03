import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocsShell from "@/components/Docs/DocsShell";
import { getSection, getSections, renderSectionIntro } from "@/lib/docs/content";
import styles from "@/components/Docs/Docs.module.css";

type Params = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getSections().map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getSection((await params).section);
  if (!s) return {};
  return {
    title: `${s.title} | Bill Pro Max guides`,
    description: s.description,
    alternates: { canonical: s.href },
  };
}

export default async function SectionPage({ params }: Params) {
  const section = getSection((await params).section);
  if (!section) notFound();
  const intro = await renderSectionIntro(section);
  return (
    <DocsShell
      sections={getSections()}
      current={section.href}
      crumbs={[
        { href: "/docs/", text: "Guides" },
        { href: section.href, text: section.title },
      ]}
    >
      <h1 className={styles.title}>{section.title}</h1>
      <p className={styles.lede}>{section.description}</p>
      {intro ? <div className={styles.prose} dangerouslySetInnerHTML={{ __html: intro }} /> : null}
      <ul className={styles.topicList}>
        {section.docs.map((d) => (
          <li key={d.slug}>
            <a href={d.href} className={styles.card}>
              <span className={styles.cardTitle}>{d.title}</span>
              <span className={styles.cardBody}>{d.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </DocsShell>
  );
}
