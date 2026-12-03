import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apps, contactEmailFor, findApp } from "@/apps";
import { appIconUrl } from "@/lib/assets";
import { listDocs } from "@/lib/docs";
import { site } from "@/site";
import { AppIcon } from "@/components/AppIcon";
import { ContactLine } from "../../ContactLine";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const app = findApp((await params).slug);
  if (!app) return {};
  const icon = appIconUrl(app.slug);
  return {
    title: app.name,
    description: app.summary,
    openGraph: { title: app.name, description: app.summary, images: icon ? [icon] : undefined },
  };
}

export default async function AppPage({ params }: { params: Promise<Params> }) {
  const app = findApp((await params).slug);
  if (!app) notFound();
  const docs = listDocs(app.slug);

  return (
    <article className="section">
      <p className="eyebrow">
        <Link href="/#apps">← 앱 목록</Link>
      </p>
      <div className="app-hero">
        <AppIcon app={app} size={88} />
        <div>
          <h1>{app.name}</h1>
          <p className="lead">{app.summary}</p>
        </div>
      </div>

      <dl className="facts">
        <dt>플랫폼</dt>
        <dd>{app.platforms.join(", ")}</dd>
        {app.androidPackage && (
          <>
            <dt>Android 패키지</dt>
            <dd><code>{app.androidPackage}</code></dd>
          </>
        )}
        {app.iosBundleId && (
          <>
            <dt>iOS 번들 ID</dt>
            <dd><code>{app.iosBundleId}</code></dd>
          </>
        )}
      </dl>

      {(app.playStoreUrl || app.appStoreUrl) && (
        <p className="store-links">
          {app.playStoreUrl && <a className="button" href={app.playStoreUrl}>Google Play</a>}
          {app.appStoreUrl && <a className="button" href={app.appStoreUrl}>App Store</a>}
        </p>
      )}

      <h2>정책 및 안내</h2>
      {docs.length > 0 ? (
        <ul className="doc-list">
          {docs.map((doc) => (
            <li key={doc.key}>
              <Link href={`/apps/${app.slug}/${doc.key}/`}>{doc.label}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">출시 전에 등록됩니다.</p>
      )}

      <h2>고객 지원</h2>
      <p>
        문의 이메일: <ContactLine email={contactEmailFor(app, site.contactEmail)} />
      </p>
    </article>
  );
}
