export type AppStatus = "released" | "coming-soon";

export type AppEntry = {
  /** URL 경로와 content/apps/<slug>/ 폴더 이름 */
  slug: string;
  name: string;
  summary: string;
  status: AppStatus;
  platforms: ("Android" | "iOS")[];
  androidPackage?: string;
  iosBundleId?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  /** 카드와 앱 페이지에 쓰는 앱 고유 색. 아이콘의 대표 색을 고른다. */
  accent: string;
  /** 이 앱만 다른 문의 이메일을 쓸 때 넣는다. 비우면 사이트 기본 이메일(CONTACT_EMAIL)을 쓴다. */
  contactEmail?: string;
};

// 앱을 추가할 때: 여기에 항목을 넣고 content/apps/<slug>/privacy.md 와
// public/apps/<slug>/icon.png(256px 정사각형)를 만든다.
export const apps: AppEntry[] = [
  {
    slug: "hff",
    name: "건강기능식품 원료 정보",
    summary: "건강기능식품 원료와 제품 정보를 오프라인에서도 빠르게 검색합니다.",
    status: "released",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.hff",
    iosBundleId: "com.zzer0.hff",
    appStoreUrl: "https://apps.apple.com/kr/app/id6832633722",
    accent: "#e0782f",
    contactEmail: "changgml23@gmail.com",
  },
  {
    slug: "behealthy",
    name: "건강해지자!",
    summary: "수면·걸음 수·생활 습관을 기기 안에서 기록하고 건강 위험도를 참고용으로 확인합니다.",
    status: "released",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.behealthy",
    iosBundleId: "com.zzer0.behealthy",
    appStoreUrl: "https://apps.apple.com/kr/app/id6832633252",
    accent: "#1c9bb5",
  },
  {
    slug: "eatdiary",
    name: "먹일기",
    summary: "먹은 것을 기록하면 내 입맛에 맞춰 오늘 메뉴와 주변 식당을 추천합니다.",
    status: "coming-soon",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.eatdiary",
    iosBundleId: "com.zzer0.eatdiary",
    accent: "#2f6b4f",
  },
];

export function findApp(slug: string): AppEntry | undefined {
  return apps.find((app) => app.slug === slug);
}

export function contactEmailFor(app: AppEntry, defaultEmail: string): string {
  return app.contactEmail || defaultEmail;
}
