import { existsSync } from "node:fs";
import path from "node:path";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** public/ 아래 파일의 URL. <img>는 basePath를 자동으로 붙이지 않아서 직접 붙인다. */
export function assetUrl(publicPath: string): string {
  return `${BASE_PATH}${publicPath}`;
}

/** public/apps/<slug>/icon.png 가 있으면 그 URL, 없으면 null */
export function appIconUrl(slug: string): string | null {
  const publicPath = `/apps/${slug}/icon.png`;
  return existsSync(path.join(process.cwd(), "public", publicPath)) ? assetUrl(publicPath) : null;
}

/** public/games/<slug>/thumb.jpg 가 있으면 그 URL, 없으면 null */
export function gameThumbUrl(slug: string): string | null {
  const publicPath = `/games/${slug}/thumb.jpg`;
  return existsSync(path.join(process.cwd(), "public", publicPath)) ? assetUrl(publicPath) : null;
}
