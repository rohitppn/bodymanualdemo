"use client";

import { useEffect } from "react";

// Renders a live Instagram feed via Behold (https://behold.so).
// Loads the Behold web-component script once, then mounts <behold-widget>.
export default function BeholdWidget({ feedId }: { feedId: string }) {
  useEffect(() => {
    const scriptId = "behold-widget-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "module";
      script.src = "https://w.behold.so/widget.js";
      document.body.appendChild(script);
    }
  }, []);

  return (
    // @ts-expect-error -- custom element provided by the Behold script
    <behold-widget feed-id={feedId} style={{ display: "block" }} />
  );
}
