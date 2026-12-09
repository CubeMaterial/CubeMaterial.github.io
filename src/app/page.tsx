import Link from "next/link";
import type { CSSProperties } from "react";
import { apps, type AppStatus } from "@/apps";
import { AppIcon } from "@/components/AppIcon";
import { visibleGames } from "@/games";
import { gameThumbUrl } from "@/lib/assets";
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
        <h1>{site.developerName}</h1>
        <p className="hero-intro">{site.intro}</p>
        <div className="hero-actions">
          <Link href="/#apps" className="button">
            앱 둘러보기
          </Link>
          <Link href="/#contact" className="button button-ghost">
            문의하기
          </Link>
          {site.githubUrl && (
            <a href={site.githubUrl} className="button button-ghost">
              GitHub
            </a>
          )}
        </div>
      </section>

      <section id="apps" className="section">
        <h2>앱</h2>
        <ul className="app-grid">
          {apps.map((app) => (
            <li key={app.slug}>
              <Link
                href={`/apps/${app.slug}/`}
                className="app-card"
                style={{ "--app-accent": app.accent } as CSSProperties}
              >
                <span className="app-card-head">
                  <AppIcon app={app} size={56} />
                  <span className={`badge badge-${app.status}`}>{STATUS_LABEL[app.status]}</span>
                </span>
                <strong>{app.name}</strong>
                <span className="muted">{app.summary}</span>
                <span className="platforms">{app.platforms.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {visibleGames.length > 0 && (
        <section id="games" className="section">
          <h2>웹게임</h2>
          <ul className="app-grid">
            {visibleGames.map((game) => {
              const thumb = gameThumbUrl(game.slug);
              return (
                <li key={game.slug}>
                  <a
                    href={game.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="app-card game-card"
                    style={{ "--app-accent": game.accent } as CSSProperties}
                  >
                    {thumb ? (
                      // 정적 export라 next/image 최적화를 쓰지 않는다.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt="" className="game-thumb" loading="lazy" />
                    ) : (
                      <span className="game-thumb game-thumb-fallback" aria-hidden="true">
                        {game.name}
                      </span>
                    )}
                    <span className="game-card-body">
                      <strong>{game.name}</strong>
                      <span className="muted">{game.summary}</span>
                      {game.credit && <span className="game-credit">{game.credit}</span>}
                      <span className="platforms">{game.genre}</span>
                      <span className="game-play">
                        {game.host}에서 플레이 →<span className="sr-only"> (새 탭에서 열림)</span>
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section id="contact" className="section">
        <h2>문의</h2>
        <div className="contact-card">
          <p>앱 사용 중 문제, 개인정보 관련 요청, 제휴 문의는 이메일로 보내 주세요.</p>
          <p>
            이메일: <ContactLine email={site.contactEmail} />
          </p>
          {site.githubUrl && (
            <p>
              GitHub: <a href={site.githubUrl}>{site.githubUrl}</a>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
