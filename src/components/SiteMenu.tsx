"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { RandomElementLink } from "@/components/RandomElementLink";
import { type Lang, localPath } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** The same page in each language: /element/iron <-> /sr/element/iron. */
function pathsFor(pathname: string): Record<Lang, string> {
  const en = pathname.replace(/^\/sr(?=\/|$)/, "") || "/";
  return { en, sr: en === "/" ? "/sr" : `/sr${en}` };
}

const LANGUAGES: { lang: Lang; label: string }[] = [
  { lang: "en", label: "English" },
  { lang: "sr", label: "Srpski" },
];

/** Menu button in the header: every page, then the language at the bottom. */
export function SiteMenu({ lang }: { lang: Lang }) {
  const t = ui(lang).nav;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const pathname = usePathname() ?? "/";
  const paths = pathsFor(pathname);

  // The menu remembers the page it was opened on, so it closes by itself
  // when the page changes (including a random element).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const item = "block rounded-lg px-3 py-2.5 text-paper hover:bg-white/[0.06] aria-[current=page]:text-electron";
  const home = localPath(lang, "/");
  const table = localPath(lang, "/table");

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? t.closeMenu : t.menu}
        onClick={() => setOpen(!open)}
        className="grid size-9 place-items-center rounded-full text-paper ring-1 ring-line transition-shadow hover:ring-line-strong aria-expanded:ring-line-strong"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="menu-icon" data-open={open}>
          <path d="M2 5h14" />
          <path d="M2 9h14" />
          <path d="M2 13h14" />
        </svg>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="menu-panel absolute top-[calc(100%+0.6rem)] right-0 z-50 w-[min(19rem,calc(100vw-2rem))] rounded-2xl bg-panel p-2 text-[0.95rem] whitespace-normal shadow-[0_18px_50px_-12px_rgb(0_0_0/0.6)] ring-1 ring-line-strong"
      >
        <nav aria-label={t.menu}>
          <ul>
            <li>
              <Link href={home} onClick={close} className={item} aria-current={pathname === home ? "page" : undefined}>
                {t.homeShort}
              </Link>
            </li>
            <li>
              <Link href={table} onClick={close} className={item} aria-current={pathname === table ? "page" : undefined}>
                {t.table}
              </Link>
            </li>
            <li>
              <Link href={`${home}#videos`} onClick={close} className={item}>
                {t.videos}
              </Link>
            </li>
            <li>
              <Link href={`${home}#work`} onClick={close} className={item}>
                {t.work}
              </Link>
            </li>
            <li>
              <RandomElementLink lang={lang} label={t.random} className={`${item} w-full text-left`} />
            </li>
          </ul>
        </nav>

        <div className="mt-2 border-t border-line px-3 pt-3 pb-1.5">
          <p className="text-sm text-faint">{t.language}</p>
          <ul className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-ground-deep p-1 ring-1 ring-line">
            {LANGUAGES.map((l) => (
              <li key={l.lang}>
                <a
                  href={paths[l.lang]}
                  hrefLang={l.lang}
                  lang={l.lang}
                  aria-current={l.lang === lang ? "true" : undefined}
                  className="block rounded-full px-3 py-1.5 text-center text-muted hover:text-paper aria-[current=true]:bg-paper aria-[current=true]:font-semibold aria-[current=true]:text-ground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
