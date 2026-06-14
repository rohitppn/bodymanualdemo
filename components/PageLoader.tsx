"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

// Branded splash shown on first load; fades out once the page is ready.
// Rendered server-side too, so it covers content with no flash of unstyled page.
export default function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const finish = () => setHidden(true);
    if (document.readyState === "complete") {
      const t = setTimeout(finish, 350);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", finish);
    const safety = setTimeout(finish, 2500);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (!hidden) return;
    const t = setTimeout(() => setRemoved(true), 700);
    return () => clearTimeout(t);
  }, [hidden]);

  if (removed) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-700 ease-out ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="loader-float text-amber">
        <Logo className="h-16 w-16" />
      </div>
      <div className="mt-8 h-px w-44 overflow-hidden bg-cream/15">
        <div className="loader-bar h-full w-1/3 bg-amber" />
      </div>
      <p className="mt-6 font-serif text-lg tracking-[0.2em] text-cream/80">
        BODY MANUAL
      </p>
    </div>
  );
}
