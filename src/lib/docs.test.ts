import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { apps, contactEmailFor, type AppEntry } from "../apps.ts";
import { CONTENT_ROOT, fillPlaceholders, listDocs } from "./docs.ts";

test("앱 slug는 겹치지 않고 URL에 쓸 수 있는 형태다", () => {
  const slugs = apps.map((app) => app.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test("출시된 앱은 개인정보처리방침이 있다", () => {
  for (const app of apps.filter((entry) => entry.status === "released")) {
    const keys = listDocs(app.slug, CONTENT_ROOT).map((doc) => doc.key);
    assert.ok(keys.includes("privacy"), `${app.slug}에 privacy.md가 없습니다`);
  }
});

test("listDocs는 정해진 순서로 돌려주고 모르는 문서는 거부한다", () => {
  const root = mkdtempSync(path.join(tmpdir(), "docs-"));
  mkdirSync(path.join(root, "demo"));
  writeFileSync(path.join(root, "demo", "terms.md"), "# t");
  writeFileSync(path.join(root, "demo", "privacy.md"), "# p");
  assert.deepEqual(
    listDocs("demo", root).map((doc) => doc.key),
    ["privacy", "terms"],
  );
  assert.deepEqual(listDocs("missing", root), []);
  writeFileSync(path.join(root, "demo", "faq.md"), "# f");
  assert.throws(() => listDocs("demo", root), /faq/);
});

test("fillPlaceholders는 값을 채우고 모르는 이름이면 실패한다", () => {
  assert.equal(fillPlaceholders("문의: {{ email }}", { email: "a@b.c" }), "문의: a@b.c");
  assert.throws(() => fillPlaceholders("{{nope}}", {}), /nope/);
});

test("앱 문의 이메일은 앱 값이 있으면 그것을, 없으면 기본값을 쓴다", () => {
  const base: AppEntry = {
    slug: "demo",
    name: "데모",
    summary: "",
    status: "coming-soon",
    platforms: ["Android"],
    accent: "#000000",
  };
  assert.equal(contactEmailFor(base, "default@example.com"), "default@example.com");
  assert.equal(
    contactEmailFor({ ...base, contactEmail: "app@example.com" }, "default@example.com"),
    "app@example.com",
  );
});

test("앱 색은 #rrggbb 형식이다", () => {
  for (const app of apps) assert.match(app.accent, /^#[0-9a-f]{6}$/i, app.slug);
});
