import type { Metadata } from "next";
import Link from "next/link";
import { Atom } from "@/components/Atom";
import { ChannelJsonLd, ChannelSection, contactLink } from "@/components/ChannelSection";
import { count, type Lang, localPath, NOUN } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { CATEGORY_BY_KEY, ELEMENTS, getElement } from "@/lib/elements";
import { SITE } from "@/lib/site";

/** The element from the first episode, shown in the hero for good. */
const FEATURED = "barium";

export function landingMetadata(lang: Lang): Metadata {
  return {
    alternates: {
      canonical: localPath(lang, "/"),
      languages: { en: "/", sr: "/sr", "x-default": "/" },
    },
  };
}

/** The front page: what Atomarium is, the way into the table, the videos, and working together. */
export function LandingView({ lang }: { lang: Lang }) {
  const t = ui(lang).landing;
  const contact = contactLink(lang);
  const featured = getElement(FEATURED)!;
  const featuredName = featured.text[lang].name;
  const featuredCounts = [
    count(lang, featured.protons, NOUN.proton),
    count(lang, featured.neutrons, NOUN.neutron),
    count(lang, featured.electrons, NOUN.electron),
  ].join(", ");
  const tablePath = localPath(lang, "/table");

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
      {/* Hero: who we are, and the atom from the first episode. */}
      <section className="grid grid-cols-1 items-center gap-8 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h1 className="stretch-wide max-w-[13ch] text-[clamp(2.6rem,5.8vw,5.2rem)] leading-[0.95] font-[800] tracking-[-0.025em] text-balance">
            {t.h1}
          </h1>
          <p className="mt-6 max-w-[46ch] font-serif text-[1.15rem] leading-relaxed text-muted">{t.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={tablePath}
              className="rounded-full bg-paper px-6 py-3 font-semibold text-ground transition-colors hover:bg-electron"
            >
              {t.ctaExplore}
            </Link>
            <a
              href="#videos"
              className="rounded-full px-6 py-3 font-medium text-paper ring-1 ring-line-strong transition-shadow hover:ring-paper"
            >
              {t.ctaWatch}
            </a>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-[540px]">
          <Atom
            protons={featured.protons}
            neutrons={featured.neutrons}
            shells={featured.shells}
            title={`${featuredName}: ${featuredCounts}`}
          />
          <figcaption className="mt-2 text-center text-sm leading-relaxed text-faint">
            {t.featured(featuredName, featuredCounts)}{" "}
            <Link
              href={localPath(lang, `/element/${featured.slug}`)}
              className="text-muted underline decoration-line-strong underline-offset-4 hover:text-paper"
            >
              {t.featuredLink}
            </Link>
          </figcaption>
        </figure>
      </section>

      {/* The way into the periodic table. */}
      <section
        aria-labelledby="explore-title"
        className="mt-20 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-16"
      >
        <Link
          href={tablePath}
          aria-label={t.mosaicAria}
          className="block rounded-2xl bg-ground-deep p-3 ring-1 ring-line transition-shadow hover:ring-line-strong sm:p-5"
        >
          <Mosaic />
        </Link>
        <div>
          <h2
            id="explore-title"
            className="stretch-semi text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight font-[760] tracking-tight text-balance"
          >
            {t.tableTitle}
          </h2>
          <p className="mt-4 max-w-[48ch] font-serif text-[1.08rem] leading-relaxed text-muted">{t.tableBody}</p>
          <Link
            href={tablePath}
            className="mt-7 inline-block rounded-full bg-paper px-6 py-3 font-semibold text-ground transition-colors hover:bg-electron"
          >
            {t.tableCta}
          </Link>
        </div>
      </section>

      <ChannelSection lang={lang} />

      {/* For brands, schools and museums. */}
      <section id="work" aria-labelledby="work-title" className="mt-28 scroll-mt-6 border-t border-line pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <h2
              id="work-title"
              className="stretch-semi text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight font-[760] tracking-tight text-balance"
            >
              {t.workTitle}
            </h2>
            <p className="mt-4 max-w-[46ch] font-serif text-[1.08rem] leading-relaxed text-muted">{t.workIntro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={contact.href}
                className="inline-block rounded-full bg-paper px-6 py-3 font-semibold text-ground transition-colors hover:bg-electron"
              >
                {contact.label}
              </a>
              {SITE.channel.contactEmail ? (
                <a
                  href={SITE.channel.instagramDm}
                  className="text-muted underline decoration-line-strong underline-offset-4 hover:text-paper"
                >
                  {ui(lang).channel.workDmAlt}
                </a>
              ) : null}
            </div>
            {SITE.channel.contactEmail ? (
              <p className="mt-3 text-sm text-faint">{SITE.channel.contactEmail}</p>
            ) : null}
          </div>
          <dl className="grid content-start gap-y-7">
            {t.offers.map((offer) => (
              <div key={offer.term} className="grid gap-1.5 border-t border-line pt-5 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:gap-8">
                <dt className="text-lg font-semibold">{offer.term}</dt>
                <dd className="max-w-[52ch] font-serif leading-relaxed text-muted">{offer.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ChannelJsonLd />
    </div>
  );
}

/**
 * The whole periodic table in miniature: one tile per element in its category colour.
 * Decorative; the link around it carries the label.
 */
function Mosaic() {
  const rows = Math.max(...ELEMENTS.map((e) => e.y));
  return (
    <div
      aria-hidden="true"
      className="grid gap-[2px] sm:gap-[3px]"
      style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))", gridTemplateRows: `repeat(${rows}, auto)` }}
    >
      {ELEMENTS.map((e) => {
        const color = CATEGORY_BY_KEY[e.category].color;
        return (
          <span
            key={e.number}
            className="flex aspect-square items-center justify-center rounded-[3px] text-[clamp(0.45rem,1.05vw,0.8rem)] font-semibold"
            style={{
              gridColumn: e.x,
              gridRow: e.y,
              color,
              background: `color-mix(in oklab, ${color} 16%, transparent)`,
              boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${color} 34%, transparent)`,
            }}
          >
            <span className="hidden sm:inline">{e.symbol}</span>
          </span>
        );
      })}
    </div>
  );
}
