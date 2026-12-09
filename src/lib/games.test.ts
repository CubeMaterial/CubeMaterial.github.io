import assert from "node:assert/strict";
import { test } from "node:test";
import { games } from "../games.ts";

test("게임 slug는 겹치지 않고 폴더 이름으로 쓸 수 있다", () => {
  const slugs = games.map((game) => game.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test("게임 주소는 https이고 색은 #rrggbb 형식이다", () => {
  for (const game of games) {
    assert.equal(new URL(game.playUrl).protocol, "https:", game.slug);
    assert.match(game.accent, /^#[0-9a-f]{6}$/i, game.slug);
  }
});
