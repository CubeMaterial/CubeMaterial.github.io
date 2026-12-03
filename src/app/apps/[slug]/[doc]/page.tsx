import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { apps, contactEmailFor, findApp } from "@/apps";
import { DOC_LABELS, fillPlaceholders, listDocs, readDoc } from "@/lib/docs";
import { site } from "@/site";

type Params = { slug: string; doc: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return apps.flatMap((app) => listDocs(app.slug).map((doc) => ({ slug: app.slug, doc: doc.key })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, doc } = await params;
  return { title: `${DOC_LABELS[doc]} - ${findApp(slug)?.name ?? slug}` };
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug, doc } = await params;
  const app = findApp(slug);
  if (!app || !(doc in DOC_LABELS)) notFound();

  const markdown = fillPlaceholders(readDoc(slug, doc), {
    appName: app.name,
    developerName: site.developerName,
    contactEmail: contactEmailFor(app, site.contactEmail) || "등록 예정",
  });
  const html = marked.parse(markdown, { async: false });

  return (
    <article className="section">
      <p className="back-link">
        <Link href={`/apps/${slug}/`}>← {app.name}</Link>
      </p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
