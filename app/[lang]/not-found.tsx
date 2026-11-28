"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { getDictionary } from "@/lib/i18n"

// not-found.tsx receives no params, so the language comes from the URL.
export default function NotFound() {
  const pathname = usePathname()
  const lang = pathname.startsWith("/en") ? "en" : "pt"
  const copy = getDictionary(lang).notFound

  return (
    <section className="pb-24 pt-12 sm:pt-[72px]">
      <h1 className="-ml-[0.04em] font-display text-[clamp(80px,9.4vw,136px)] leading-[0.8] tracking-[-0.07em]">404</h1>
      <p className="mt-9 font-reading text-lg leading-[1.4] text-muted sm:mt-16 sm:text-[21px]">{copy.title}</p>
      <Link
        href={`/${lang}/blog`}
        className="mt-6 inline-flex min-h-11 items-center underline underline-offset-[5px] transition-colors hover:text-muted"
      >
        {copy.back}
      </Link>
    </section>
  )
}
