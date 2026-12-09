import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { apps } from "@/apps";
import { LogoMark } from "@/components/LogoMark";
import { listDocs } from "@/lib/docs";
import { site } from "@/site";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.developerName, template: `%s | ${site.developerName}` },
  description: site.intro,
  openGraph: { siteName: site.developerName, type: "website", locale: "ko_KR" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">
              <LogoMark size={28} />
              {site.developerName}
            </Link>
            <nav aria-label="주요 메뉴" className="nav">
              <Link href="/#apps">앱</Link>
              <Link href="/#games">웹게임</Link>
              <Link href="/#contact">문의</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav aria-label="앱별 정책" className="footer-grid">
          {apps.map((app) => (
            <div key={app.slug}>
              <h3>
                <Link href={`/apps/${app.slug}/`}>{app.name}</Link>
              </h3>
              <ul>
                {listDocs(app.slug).map((doc) => (
                  <li key={doc.key}>
                    <Link href={`/apps/${app.slug}/${doc.key}/`}>{doc.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div>© {new Date().getFullYear()} {site.developerName}</div>
      </div>
    </footer>
  );
}
