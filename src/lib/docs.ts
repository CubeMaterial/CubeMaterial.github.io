import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export const CONTENT_ROOT = path.join(process.cwd(), "content", "apps");

/** 파일 이름(확장자 제외) → 화면에 보일 이름. 순서가 앱 페이지의 링크 순서다. */
export const DOC_LABELS: Record<string, string> = {
  privacy: "개인정보처리방침",
  terms: "이용약관",
  "account-deletion": "계정 및 데이터 삭제",
};

export type AppDoc = { key: string; label: string };

export function listDocs(slug: string, root = CONTENT_ROOT): AppDoc[] {
  const dir = path.join(root, slug);
  if (!existsSync(dir)) return [];
  const keys = readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -".md".length));
  const unknown = keys.filter((key) => !(key in DOC_LABELS));
  if (unknown.length > 0) {
    throw new Error(
      `content/apps/${slug}: 알 수 없는 문서 ${unknown.join(", ")} (DOC_LABELS에 추가하세요)`,
    );
  }
  return Object.keys(DOC_LABELS)
    .filter((key) => keys.includes(key))
    .map((key) => ({ key, label: DOC_LABELS[key] }));
}

export function readDoc(slug: string, key: string, root = CONTENT_ROOT): string {
  return readFileSync(path.join(root, slug, `${key}.md`), "utf8");
}

/** 문서 안의 {{name}} 자리표시자를 값으로 바꾼다. 모르는 이름은 빌드를 멈춘다. */
export function fillPlaceholders(text: string, values: Record<string, string>): string {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) => {
    if (!(name in values)) throw new Error(`알 수 없는 자리표시자: {{${name}}}`);
    return values[name];
  });
}
