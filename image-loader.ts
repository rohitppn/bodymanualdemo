// Custom next/image loader for static export on GitHub Pages.
// next/image skips basePath for unoptimized images, so we prepend it here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function imageLoader({ src }: { src: string }) {
  return `${basePath}${src}`;
}
