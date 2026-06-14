import type { Metadata } from "next";
import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Posture restoration, pain management, flat feet correction, leg length discrepancy, and movement & stiffness relief.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 lg:px-10 lg:pt-28">
        <p className="text-sm uppercase tracking-[0.25em] text-sage">
          What we do
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Five ways we help your body move better.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-stone">
          Every plan is tailored to you. Below is where most people begin —
          message us if you&apos;re unsure which fits.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {services.map((service, i) => (
          <Reveal key={service.slug}>
            <section
              id={service.slug}
              className="scroll-mt-28 border-t border-ink/10 py-16 md:py-24"
            >
              <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-lg shadow-ink/5">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div>
                  <span className="font-serif text-5xl text-sage/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-sage">
                    {service.short}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-stone">
                    {service.description}
                  </p>
                  <ul className="mt-7 space-y-3">
                    {service.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-sm text-ink/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sage" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <section className="mt-12 bg-sand/60">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-20 text-center lg:px-10">
          <h2 className="font-serif text-4xl tracking-tight text-ink">
            Let&apos;s find your starting point.
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-stone">
            Tell us what you&apos;re feeling and we&apos;ll guide you to the
            right first session.
          </p>
          <WhatsAppButton label="Message us on WhatsApp" />
        </div>
      </section>
    </>
  );
}
