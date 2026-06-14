/** @type {import('next').NextConfig} */

// On GitHub Pages a project site is served from /<repo-name>, so every asset
// path needs that prefix. The deploy workflow sets NEXT_PUBLIC_BASE_PATH to
// "/<repo-name>"; locally it's empty so `npm run dev` works at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export", // static HTML/CSS/JS into ./out — no server needed
  trailingSlash: true, // /about -> /about/index.html, which Pages serves cleanly
  images: { unoptimized: true }, // no image-optimization server on Pages
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
