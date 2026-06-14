import type { Metadata } from "next";
import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Body Manual's philosophy: treat the cause, not the symptom, and give your body lasting, sustainable change.",
};

const beliefs = [
  {
    title: "The body is one system",
    body: "Flat feet can strain a knee; a tight hip can ache in the lower back. We treat you as a whole, connected system — never as an isolated symptom.",
  },
  {
    title: "Cause over symptom",
    body: "Masking pain brings it back. We find why it started — in how you stand, load, and move — and address that root.",
  },
  {
    title: "Change should last",
    body: "The goal isn't to need us forever. We hand you the strength and habits to hold your progress on your own.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 lg:px-10 lg:pt-28">
        <p className="text-sm uppercase tracking-[0.25em] text-sage">
          Our approach
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl">
          We don&apos;t chase pain. We rebuild the way you move.
        </h1>

        <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-[2rem] bg-sand shadow-xl shadow-ink/10 sm:aspect-[16/8]">
          <Image
            src="/images/la1.png"
            alt="Jay, founder of Body Manual"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-y border-ink/5 bg-sand/40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="md:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream shadow-lg shadow-ink/5">
                <Image
                  src="/images/la5.png"
                  alt="Jay, founder of Body Manual"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-serif text-3xl tracking-tight text-ink">
                Why Body Manual exists
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-stone">
                <p>
                  Most people are told their pain or posture is just something
                  to live with — to stretch occasionally, take a pill, and hope
                  it settles. It rarely does, because the real cause is left
                  untouched.
                </p>
                <p>
                  Body Manual takes a different path. We read the body like a
                  manual: every restriction, every imbalance, every ache is a
                  page that tells us something about how you move. Once we can
                  read it, we can rewrite it.
                </p>
                <p>
                  The result is a body that stands taller, moves freely, and
                  carries you through your day without bracing against it.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl tracking-tight text-ink">
            What we believe
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
          {beliefs.map((belief, i) => (
            <Reveal key={belief.title} delay={i * 90}>
              <div className="h-full bg-cream p-8">
                <span className="font-serif text-3xl text-sage/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-2xl text-ink">
                  {belief.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {belief.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-24 text-center lg:px-10">
          <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Ready to read your body&apos;s manual?
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-cream/70">
            A short conversation is the best place to begin. Reach us on
            WhatsApp.
          </p>
          <WhatsAppButton
            variant="outline"
            label="Start a conversation"
            className="border-cream/40 text-cream hover:border-cream hover:text-cream"
          />
        </div>
      </section>
    </>
  );
}
