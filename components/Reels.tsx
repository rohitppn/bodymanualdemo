"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import InstagramIcon from "./InstagramIcon";
import { asset, reels, site, type Reel } from "@/lib/site";

type Mode = "loading" | "poster" | "video" | "embed";

function PlayBadge() {
  return (
    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream/90 text-ink shadow-lg shadow-ink/20 transition-transform duration-300 group-hover:scale-110">
      <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

function ReelCard({ reel }: { reel: Reel }) {
  const [mode, setMode] = useState<Mode>(reel.poster ? "loading" : "embed");
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterSrc = reel.poster ? asset(reel.poster) : undefined;
  const videoSrc = reel.video ? asset(reel.video) : undefined;

  // Probe the local poster; if it's missing, go straight to the Instagram
  // embed (which carries its own cover) so a broken image never shows.
  useEffect(() => {
    if (!posterSrc) return;
    const img = new window.Image();
    img.onload = () => setMode("poster");
    img.onerror = () => setMode("embed");
    img.src = posterSrc;
  }, [posterSrc]);

  useEffect(() => {
    if (mode === "video") videoRef.current?.play().catch(() => {});
  }, [mode]);

  const embedUrl = `https://www.instagram.com/reel/${reel.shortcode}/embed/`;
  const play = () => setMode(reel.video ? "video" : "embed");

  return (
    <div className="group relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-ink shadow-lg shadow-ink/10">
      {mode === "video" && videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          controls
          playsInline
          onError={() => setMode("embed")}
          className="h-full w-full object-cover"
        />
      ) : mode === "embed" ? (
        <iframe
          src={embedUrl}
          title={reel.caption}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0 bg-cream"
        />
      ) : (
        <button
          type="button"
          onClick={play}
          disabled={mode === "loading"}
          aria-label={`Play reel: ${reel.caption}`}
          className="absolute inset-0 h-full w-full"
        >
          {posterSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={posterSrc}
              alt={reel.caption}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayBadge />
          </span>
          <span className="absolute bottom-4 left-5 right-5 text-left font-serif text-lg leading-tight text-cream">
            {reel.caption}
          </span>
        </button>
      )}
    </div>
  );
}

export default function Reels() {
  return (
    <section className="border-t border-ink/5 bg-sand/40">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-sage">
                Watch
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink">
                Movement, in motion
              </h2>
            </div>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-sage transition-colors hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              More on Instagram →
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {reels.map((reel, i) => (
            <Reveal key={reel.shortcode} delay={(i % 4) * 80}>
              <ReelCard reel={reel} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
