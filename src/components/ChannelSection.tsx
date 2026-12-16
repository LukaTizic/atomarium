import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { SITE } from "@/lib/site";

/** Home page block for the Atomarium video channel: where to watch, and how to work with us. */
export function ChannelSection({ lang }: { lang: Lang }) {
  const t = ui(lang).channel;
  const { handle, links, contactEmail, instagramDm } = SITE.channel;
  const contactHref = contactEmail ? `mailto:${contactEmail}` : instagramDm;

  return (
    <section id="videos" className="mt-28 scroll-mt-6 border-t border-line pt-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-electron uppercase">{t.eyebrow}</p>
          <h2 className="stretch-semi mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight font-[760] tracking-tight text-balance">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[52ch] font-serif text-[1.08rem] leading-relaxed text-muted">{t.intro}</p>
        </div>
        <ul className="grid gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                rel="me"
                aria-label={t.watchOn(link.label)}
                className="group flex items-center justify-between gap-4 rounded-xl bg-panel px-5 py-4 ring-1 ring-line transition-shadow hover:ring-line-strong"
              >
                <span>
                  <span className="block text-lg font-semibold">{link.label}</span>
                  <span className="block text-sm text-faint">{handle}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-paper"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 grid gap-5 rounded-2xl bg-ground-deep p-6 ring-1 ring-line sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
        <div>
          <h3 className="text-lg font-semibold">{t.workTitle}</h3>
          <p className="mt-2 max-w-[62ch] font-serif leading-relaxed text-muted">{t.workBody}</p>
        </div>
        <a
          href={contactHref}
          className="justify-self-start rounded-full bg-paper px-5 py-2.5 font-semibold whitespace-nowrap text-ground transition-colors hover:bg-electron"
        >
          {contactEmail ? t.workEmail : t.workDm}
        </a>
      </div>
    </section>
  );
}

/** One-line pointer to the channel, shown under the home page intro. */
export function ChannelStrip({ lang }: { lang: Lang }) {
  const t = ui(lang).channel;
  return (
    <p className="mt-4 flex items-center gap-2.5 text-sm text-muted">
      <span className="size-2 shrink-0 rounded-full bg-decay" aria-hidden="true" />
      <span>
        {t.strip(SITE.channel.handle)}{" "}
        <a href="#videos" className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-paper">
          {t.stripCta}
        </a>
      </span>
    </p>
  );
}

/** Structured data that ties the site to its social profiles. */
export function ChannelJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    sameAs: SITE.channel.links.map((l) => l.url),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
