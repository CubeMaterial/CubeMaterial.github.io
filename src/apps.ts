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
  },
  {
    slug: "behealthy",
    name: "건강해지자!",
    summary: "수면·걸음 수·생활 습관을 기기 안에서 기록하고 건강 위험 신호를 살펴봅니다.",
    status: "coming-soon",
    platforms: ["Android", "iOS"],
    androidPackage: "com.zzer0.behealthy",
  },
];

export function findApp(slug: string): AppEntry | undefined {
  return apps.find((app) => app.slug === slug);
}
