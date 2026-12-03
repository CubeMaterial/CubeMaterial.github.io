export const site = {
  developerName: "G0dZer0",
  url: "https://cubematerial.github.io",
  tagline: "혼자 만들고, 오래 고치는 1인 앱 개발자",
  intro:
    "Flutter로 모바일 앱을, Unity로 게임을 만듭니다. 이 사이트에서 출시한 앱의 소개와 개인정보처리방침, 문의처를 안내합니다.",
  // 빌드 시 환경 변수로 넣는다. 비어 있으면 "등록 예정"으로 표시된다.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
};
