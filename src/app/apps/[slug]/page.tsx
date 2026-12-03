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
      <p className="back-link">
        <Link href="/#apps">← 앱 목록</Link>
      </p>
      <div className="app-hero">
        <AppIcon app={app} size={88} />
        <div>
          <h1>{app.name}</h1>
          <p className="lead">{app.summary}</p>
        </div>
      </div>

      <p className="store-links">
        {app.platforms.includes("iOS") && (
          <StoreLink label="App Store" href={app.appStoreUrl} />
        )}
        {app.platforms.includes("Android") && (
          <StoreLink label="Google Play" href={app.playStoreUrl} />
        )}
      </p>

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

      {(app.androidPackage || app.iosBundleId) && (
        <details className="app-ids">
          <summary>앱 식별 정보 보기</summary>
          <dl className="facts">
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
        </details>
      )}
    </article>
  );
}

/** 링크가 있으면 스토어 버튼, 없으면 버튼이 아닌 "출시 준비 중" 안내 */
function StoreLink({ label, href }: { label: string; href?: string }) {
  if (!href) {
    return <span className="store-pending">{label} 출시 준비 중</span>;
  }
  return (
    <a className="button" href={href} target="_blank" rel="noopener noreferrer">
      {label}에서 받기
      <span className="sr-only"> (새 탭에서 열림)</span>
    </a>
  );
}
