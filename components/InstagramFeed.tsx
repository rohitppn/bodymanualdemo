import Reveal from "./Reveal";
import InstagramIcon from "./InstagramIcon";
import BeholdWidget from "./BeholdWidget";
import { site } from "@/lib/site";

// Topic tiles shown until a live Behold feed is configured
// (set `instagramWidgetId` in lib/site.ts).
const posts = [
  { tone: "bg-sage/15", label: "Anterior pelvic tilt" },
  { tone: "bg-clay/20", label: "Rounded shoulders" },
  { tone: "bg-sage-soft/25", label: "Fixing weak feet" },
  { tone: "bg-sand", label: "One leg longer?" },
];

export default function InstagramFeed() {
  return (
    <section className="border-t border-ink/5 bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-sage">
                Follow along
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink">
                @{site.instagram}
              </h2>
            </div>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-sage transition-colors hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow on Instagram →
            </a>
          </div>
        </Reveal>

        {site.instagramWidgetId ? (
          <div className="mt-12">
            <BeholdWidget feedId={site.instagramWidgetId} />
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {posts.map((post, i) => (
              <Reveal key={post.label} delay={(i % 4) * 70}>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex aspect-square items-end overflow-hidden rounded-2xl ${post.tone} p-5 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <InstagramIcon className="absolute right-4 top-4 h-5 w-5 text-ink/30 transition-colors group-hover:text-sage" />
                  <span className="font-serif text-xl text-ink/70">
                    {post.label}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
