import type { NextConfig } from "next";

// GitHub Actions의 configure-pages가 알려주는 경로. <user>.github.io 저장소나
// 커스텀 도메인이면 빈 문자열이고, 일반 저장소면 "/<repo>"가 된다.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
