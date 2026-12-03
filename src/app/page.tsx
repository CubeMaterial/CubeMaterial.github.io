import Link from "next/link";
import { apps, type AppStatus } from "@/apps";
import { site } from "@/site";
import { ContactLine } from "./ContactLine";

const STATUS_LABEL: Record<AppStatus, string> = {
  released: "출시",
  "coming-soon": "출시 준비 중",
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Indie Developer</p>
        <h1>{site.developerName}</h1>
        <p className="lead">{site.tagline}</p>
        <p>{site.intro}</p>
      </section>

      <section id="apps" className="section">
        <h2>앱</h2>
        <ul className="app-grid">
          {apps.map((app) => (
            <li key={app.slug}>
              <Link href={`/apps/${app.slug}/`} className="app-card">
                <span className={`badge badge-${app.status}`}>{STATUS_LABEL[app.status]}</span>
                <strong>{app.name}</strong>
                <span className="muted">{app.summary}</span>
                <span className="platforms">{app.platforms.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section">
        <h2>문의</h2>
        <p>
          앱 사용 중 문제, 개인정보 관련 요청, 제휴 문의는 이메일로 보내 주세요.
        </p>
        <p>
          이메일: <ContactLine email={site.contactEmail} />
        </p>
        {site.githubUrl && (
          <p>
            GitHub: <a href={site.githubUrl}>{site.githubUrl}</a>
          </p>
        )}
      </section>
    </>
  );
}
