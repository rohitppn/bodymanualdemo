import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";
import InstagramIcon from "./InstagramIcon";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-ink/10 bg-sand">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-amber">
                <Logo className="h-5 w-5" />
              </span>
              <span className="font-serif text-2xl text-ink">{site.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              {site.tagline}
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-stone/70">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/80 transition-colors hover:text-sage"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-stone/70">
                Contact
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink/80 transition-colors hover:text-sage"
                  >
                    {site.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ink/80 transition-colors hover:text-sage"
                  >
                    <InstagramIcon className="h-4 w-4" />@{site.instagram}
                  </a>
                </li>
                <li className="text-sm text-ink/80">WhatsApp · Mon–Sat</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-ink/10 pt-6 text-xs text-stone/70">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
