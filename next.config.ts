import type { NextConfig } from "next";

/**
 * Deployed as a static export to GitHub Pages (zeeshanayaz.github.io/portfolio-me).
 * The deploy workflow sets PAGES_BASE_PATH=/portfolio-me; locally it is empty so
 * `npm run dev` serves from the root.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // GitHub Pages serves /about/ from about/index.html without any rewrites.
  trailingSlash: true,
  // There is no image optimization server on a static host.
  images: { unoptimized: true },
  // Exposed so components can prefix plain asset paths (next/image and <a download> don't add basePath).
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: {
    agentFeedback: true,
  },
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
