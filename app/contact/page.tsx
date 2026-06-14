import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import InstagramIcon from "@/components/InstagramIcon";
import { services, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a session with Body Manual on WhatsApp at ${site.whatsappDisplay}.`,
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-sage/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-6 pb-28 pt-20 lg:px-10 lg:pt-28">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-sm uppercase tracking-[0.25em] text-sage">
              Get in touch
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Let&apos;s talk about your body.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-stone">
              The easiest way to reach us is WhatsApp. Tell us what
              you&apos;re feeling and we&apos;ll help you find the right first
              step.
            </p>

            <div className="mt-10">
              <WhatsAppButton label="Message us on WhatsApp" />
            </div>

            <div className="mt-12 space-y-5 border-t border-ink/10 pt-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone/70">
                  WhatsApp
                </h4>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-serif text-2xl text-ink transition-colors hover:text-sage"
                >
                  {site.whatsappDisplay}
                </a>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone/70">
                  Instagram
                </h4>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-base text-ink/90 transition-colors hover:text-sage"
                >
                  <InstagramIcon className="h-4 w-4" />@{site.instagram}
                </a>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone/70">
                  Hours
                </h4>
                <p className="mt-1 text-base text-ink/90">
                  Monday – Saturday · by appointment
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-2xl border border-ink/10 bg-sand/50 p-8 lg:p-10">
              <h2 className="font-serif text-2xl text-ink">
                Quick-start a chat
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Pick what brings you in and we&apos;ll open WhatsApp with a
                ready-made message.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                {services.map((service) => (
                  <a
                    key={service.slug}
                    href={whatsappLink(
                      `Hi Body Manual, I'm interested in ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-ink/10 bg-cream px-5 py-4 text-left transition-all hover:border-sage hover:shadow-sm"
                  >
                    <span className="text-sm font-medium text-ink">
                      {service.title}
                    </span>
                    <span className="text-stone transition-transform group-hover:translate-x-1 group-hover:text-sage">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
