import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.developerName, template: `%s | ${site.developerName}` },
  description: site.intro,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">
              {site.developerName}
            </Link>
            <nav aria-label="주요 메뉴" className="nav">
              <Link href="/#apps">앱</Link>
              <Link href="/#contact">문의</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">© {new Date().getFullYear()} {site.developerName}</div>
        </footer>
      </body>
    </html>
  );
}
