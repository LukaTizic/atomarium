"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { type Lang, localPath } from "@/i18n/config";
import { ELEMENT_SLUGS } from "@/lib/slugs";

/** Opens a random element. A small orbiting electron shows while the page loads. */
export function RandomElementLink({
  lang,
  label,
  className,
}: {
  lang: Lang;
  label: string;
  className?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      className={className}
      aria-busy={pending}
      onClick={() => {
        if (pending) return;
        const slug = ELEMENT_SLUGS[Math.floor(Math.random() * ELEMENT_SLUGS.length)];
        // Inside a transition, `pending` stays true until the new page is on screen.
        startTransition(() => router.push(localPath(lang, `/element/${slug}`)));
      }}
    >
      {pending ? <span className="orbit-spinner mr-2" aria-hidden="true" /> : null}
      {label}
    </button>
  );
}
