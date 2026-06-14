/** @type {import('next').NextConfig} */

// On GitHub Pages a project site is served from /<repo-name>, so every asset
// path needs that prefix. The deploy workflow sets NEXT_PUBLIC_BASE_PATH to
// "/<repo-name>"; locally it's empty so `npm run dev` works at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // static HTML/CSS/JS into ./out — no server needed
  trailingSlash: true, // /about -> /about/index.html, which Pages serves cleanly
  // Custom loader prepends basePath to image URLs (next/image otherwise drops
  // it for unoptimized/static-export images, breaking them on Pages).
  images: { loader: "custom", loaderFile: "./image-loader.ts" },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
