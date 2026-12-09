export type GameEntry = {
  /** public/games/<slug>/thumb.jpg 폴더 이름. URL 경로로는 쓰지 않는다. */
  slug: string;
  name: string;
  summary: string;
  genre: string;
  /** 바로 플레이할 수 있는 주소 */
  playUrl: string;
  /** 게임이 올라가 있는 곳. 카드에 "<host>에서 플레이"로 보인다. */
  host: string;
  /** 다른 작품을 바탕으로 만들었을 때 카드에 보이는 원작 표기 */
  credit?: string;
  /** 썸네일이 없을 때 카드 윗부분에 쓰는 색 */
  accent: string;
  /** true면 사이트에 보이지 않는다. 공모전 심사 중처럼 잠시 내려 둘 때 쓴다. */
  hidden?: boolean;
};

// 게임을 추가할 때: 여기에 항목을 넣고, 있으면 public/games/<slug>/thumb.jpg(1.91:1)를 둔다.
export const games: GameEntry[] = [
  {
    slug: "escape-island",
    name: "섬 탈출",
    summary: "매일 아침 갈매기가 떨어트린 물건을 두 개씩 섞어, 폭풍이 오기 전에 무인도를 탈출합니다.",
    genre: "퍼즐 · 생존 · 조합",
    playUrl: "https://game.saaskr.com/games/%EA%B0%88%EB%A7%A4%EA%B8%B0-%EC%84%AC",
    host: "게임사스",
    accent: "#2a8fb0",
    // 2026 saaskr 게임 어워드 출품작. 공모전이 끝나면 hidden을 지운다.
    hidden: true,
  },
  {
    slug: "cantstop",
    name: "CantStop",
    summary: "주사위를 굴려 말을 올리는 보드게임입니다. 한 기기에서 함께 하거나 방을 만들어 온라인으로 즐깁니다.",
    genre: "보드게임 · 멀티플레이",
    playUrl: "https://cubematerial.github.io/CantStopWeb/",
    host: "GitHub Pages",
    credit: "Sid Sackson의 보드게임 〈Can't Stop〉 규칙을 바탕으로 만든 팬 제작 게임입니다.",
    accent: "#c0473a",
  },
];

export const visibleGames = games.filter((game) => !game.hidden);
