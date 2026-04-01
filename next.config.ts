import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",      // Tauri용 정적 빌드
  trailingSlash: true,
  images: {
    unoptimized: true,   // Next.js Image 최적화는 서버 필요, 정적 빌드에서 비활성화
  },
};

export default nextConfig;
