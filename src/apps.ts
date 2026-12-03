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
  /** 이 앱만 다른 문의 이메일을 쓸 때 넣는다. 비우면 사이트 기본 이메일(CONTACT_EMAIL)을 쓴다. */
  contactEmail?: string;
};

// 앱을 추가할 때: 여기에 항목을 넣고 content/apps/<slug>/privacy.md 를 만든다.
export const apps: AppEntry[] = [
  {
    slug: "hff",
    name: "건강기능식품 원료 정보",
    summary: "건강기능식품 원료와 제품 정보를 오프라인에서도 빠르게 검색합니다.",
    status: "coming-soon",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.hff",
    contactEmail: "changgml23@gmail.com",
  },
  {
    slug: "behealthy",
    name: "건강해지자!",
    summary: "수면·걸음 수·생활 습관을 기기 안에서 기록하고 건강 위험도를 참고용으로 확인합니다.",
    status: "coming-soon",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.behealthy",
    iosBundleId: "com.zzer0.behealthy",
  },
  {
    slug: "eatdiary",
    name: "먹일기",
    summary: "먹은 것을 기록하면 내 입맛에 맞춰 오늘 메뉴와 주변 식당을 추천합니다.",
    status: "coming-soon",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.eatdiary",
    iosBundleId: "com.zzer0.eatdiary",
  },
];

export function findApp(slug: string): AppEntry | undefined {
  return apps.find((app) => app.slug === slug);
}

export function contactEmailFor(app: AppEntry, defaultEmail: string): string {
  return app.contactEmail || defaultEmail;
}
