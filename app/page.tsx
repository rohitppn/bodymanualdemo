import Link from "next/link";
import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";
import InstagramFeed from "@/components/InstagramFeed";
import Reels from "@/components/Reels";
import { services } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sage/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full bg-clay/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-20 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div>
            <p className="rise text-sm uppercase tracking-[0.25em] text-sage">
              Movement Mechanics
            </p>
            <h1 className="rise-2 mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Restore how your body was{" "}
              <span className="italic text-sage">meant to move.</span>
            </h1>
            <p className="rise-3 mt-7 max-w-md text-lg leading-relaxed text-stone">
              Body Manual realigns your posture, resolves pain at its source,
              and frees up stiff, restricted movement — so your body works with
              you, not against you.
            </p>
            <div className="rise-3 mt-10 flex flex-wrap items-center gap-4">
              <WhatsAppButton label="Book a session" />
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-ink transition-colors hover:text-sage"
              >
                Explore services
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="rise-3 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-xl shadow-ink/10">
              <Image
                src="/images/la3.png"
                alt="A person standing with tall, aligned posture"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="border-y border-ink/5 bg-sand/50">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-10">
          <Reveal>
            <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              Pain and poor posture are rarely the real problem — they&apos;re
              signals. We trace them back to{" "}
              <span className="text-sage">how you move</span>, then rebuild it
              from the ground up.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-4xl tracking-tight text-ink">
              What we help with
            </h2>
            <Link
              href="/services"
              className="text-sm font-medium tracking-wide text-sage hover:text-ink"
            >
              View all services →
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 80}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex h-full flex-col bg-cream p-8 transition-colors hover:bg-sand/60"
              >
                <span className="font-serif text-3xl text-sage/40 transition-colors group-hover:text-sage">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-2xl text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {service.short}
                </p>
                <span className="mt-6 text-sm font-medium text-ink/40 transition-colors group-hover:text-sage">
                  Learn more →
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="hidden bg-sage p-8 lg:flex lg:flex-col lg:justify-between">
            <p className="font-serif text-2xl leading-snug text-cream">
              Not sure where to start?
            </p>
            <div className="mt-6">
              <WhatsAppButton
                variant="outline"
                label="Ask us"
                className="border-cream/40 text-cream hover:border-cream hover:text-cream"
                message="Hi Body Manual, I'm not sure which service I need — can you help?"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
          <Reveal>
            <h2 className="max-w-2xl font-serif text-4xl tracking-tight">
              A calm, methodical approach
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Assess",
                body: "We look at how you actually move — not just where it hurts — to find the true source.",
              },
              {
                step: "02",
                title: "Restore",
                body: "Hands-on work and targeted corrective movement to realign and relieve, step by step.",
              },
              {
                step: "03",
                title: "Sustain",
                body: "You leave with the habits and strength to hold the change long after the session ends.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 100}>
                <div className="border-t border-cream/15 pt-6">
                  <span className="font-serif text-2xl text-sage-soft">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reels */}
      <Reels />

      {/* Instagram */}
      <InstagramFeed />

      {/* Closing CTA */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center lg:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Your body remembers how to move well.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-stone">
            Let&apos;s help it remember. Reach out on WhatsApp and we&apos;ll
            find the right starting point together.
          </p>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton label="Book a session" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
