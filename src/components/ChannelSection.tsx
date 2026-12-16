import Link from "next/link";
import { type Lang, LOCALE, localPath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { SITE } from "@/lib/site";

/** Where the "Work with us" buttons send people: email when set, otherwise an Instagram DM. */
export function contactLink(lang: Lang): { href: string; label: string } {
  const t = ui(lang).channel;
  const { contactEmail, instagramDm } = SITE.channel;
  return contactEmail
    ? { href: `mailto:${contactEmail}`, label: t.workEmail }
    : { href: instagramDm, label: t.workDm };
}

/** Home page block for the Atomarium video channel: where to watch. */
export function ChannelSection({ lang }: { lang: Lang }) {
  const t = ui(lang).channel;
  const { handle, links } = SITE.channel;

  return (
    <section id="videos" aria-labelledby="videos-title" className="mt-28 scroll-mt-6 border-t border-line pt-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <h2
            id="videos-title"
            className="stretch-semi text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight font-[760] tracking-tight text-balance"
          >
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
                className="flex items-baseline justify-between gap-4 rounded-xl bg-panel px-5 py-4 ring-1 ring-line transition-shadow hover:ring-line-strong"
              >
                <span className="text-lg font-semibold">{link.label}</span>
                <span className="text-sm text-faint">{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One-line pointer to the channel, shown under the periodic table intro. */
export function ChannelStrip({ lang }: { lang: Lang }) {
  const t = ui(lang).channel;
  return (
    <p className="mt-4 flex items-center gap-2.5 text-sm text-muted">
      <span className="size-2 shrink-0 rounded-full bg-decay" aria-hidden="true" />
      <span>
        {t.strip(SITE.channel.handle)}{" "}
        <Link
          href={`${localPath(lang, "/")}#videos`}
          className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-paper"
        >
          {t.stripCta}
        </Link>
      </span>
    </p>
  );
}

/** "Instagram, YouTube and TikTok" as links, joined the way the language joins lists. */
export function SocialList({ lang, className }: { lang: Lang; className?: string }) {
  const { links } = SITE.channel;
  const parts = new Intl.ListFormat(LOCALE[lang], { type: "conjunction" }).formatToParts(links.map((l) => l.label));
  let i = 0;
  return (
    <>
      {parts.map((part, k) => {
        if (part.type === "literal") return <span key={k}>{part.value}</span>;
        const link = links[i++];
        return (
          <a key={k} className={className} href={link.url} rel="me">
            {link.label}
          </a>
        );
      })}
    </>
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
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
