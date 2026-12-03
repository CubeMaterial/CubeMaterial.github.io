import type { AppEntry } from "@/apps";
import { appIconUrl } from "@/lib/assets";

/** 앱 아이콘. 아이콘 파일이 없으면 앱 색 바탕에 첫 글자를 보여 준다. */
export function AppIcon({ app, size }: { app: AppEntry; size: number }) {
  const src = appIconUrl(app.slug);
  const style = { width: size, height: size, borderRadius: size * 0.225 };
  if (src) {
    // 정적 export라 next/image 최적화를 쓰지 않는다.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" width={size} height={size} className="app-icon" style={style} />;
  }
  return (
    <span className="app-icon app-icon-fallback" style={{ ...style, background: app.accent }} aria-hidden="true">
      {app.name.slice(0, 1)}
    </span>
  );
}
