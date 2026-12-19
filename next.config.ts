import type { NextConfig } from "next";

// GitHub Pages 用の静的書き出し。
// basePath は GitHub Actions（.github/workflows/deploy.yml）が公開 URL から決めて渡す:
//   https://<user>.github.io/          → ""
//   https://<user>.github.io/<repo>/   → "/<repo>"
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // 静的書き出しでは画像最適化サーバーが使えない
  images: { unoptimized: true },
  // cacheComponents / partialPrefetching は静的書き出しと併用できないため外している
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
