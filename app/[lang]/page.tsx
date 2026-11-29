import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import LanguageSwitch from "@/components/language-switch"
import { getDictionary, htmlLang, isLang } from "@/lib/i18n"
import { pageMetadata, personJsonLd } from "@/lib/seo"
import { site } from "@/lib/site"
import { getYouTubeVideos } from "@/lib/youtube"
import portrait from "@/public/portrait.png"

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getDictionary(lang)
  return {
    ...pageMetadata({ lang, path: "", description: t.home.bio, openGraph: { type: "profile" } }),
    title: { absolute: `${site.name} | ${t.home.title.replace(/\.$/, "")}` },
  }
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const t = getDictionary(lang)
  const [latestVideo] = await getYouTubeVideos()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      personJsonLd,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: t.home.bio,
        inLanguage: htmlLang[lang],
        author: { "@id": personJsonLd["@id"] },
      },
    ],
  }

  const socials = [
    { label: "LinkedIn", href: site.social.linkedin, icon: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75V21h-4v-5.1c0-1.22-.02-2.78-1.8-2.78-1.8 0-2.07 1.33-2.07 2.7V21h-4V9.75Z" },
    { label: "GitHub", href: site.social.github, icon: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" },
    { label: "YouTube", href: site.social.youtube, icon: "M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77c.4-1.56.4-4.8.4-4.8s0-3.24-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
    { label: "X", href: site.social.x, icon: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" },
  ]

  const linkClass =
    "inline-flex min-h-11 items-center gap-1.5 text-[15px] underline underline-offset-[5px] decoration-1 transition-colors hover:text-muted"
  const introLinkClass = `${linkClass} lg:text-[length:max(13px,calc(var(--u)*15))]`

  // Desktop: the whole composition is one frame designed at 1152×808 (the area under the top bar at
  // 1440×900). Every position and size below is a multiple of --u (app/globals.css), so the frame
  // scales as a whole and the portrait keeps the same place relative to the name on any monitor.
  // Phones keep the stacked flow: text first, portrait at the bottom.
  return (
    <section className="home relative flex min-h-svh flex-1 flex-col overflow-hidden lg:mx-[calc(50%-50vw)] lg:w-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="relative z-10 flex items-center justify-between gap-6 py-6 lg:mx-auto lg:w-[var(--frame-w)]">
        <Link href={`/${lang}`} aria-current="page" className="flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.12em]">
          {site.name}
        </Link>
        {/* Same order and spacing as the site header: language switch always last, on the right. */}
        <div className="flex items-center gap-3 sm:gap-7">
          <Link href={`/${lang}/blog`} className={linkClass}>
            {t.home.readBlog}
            <Arrow />
          </Link>
          <LanguageSwitch short={t.language.short} label={t.language.otherLabel} unavailableLabel={t.language.unavailable} fallbacks={{}} />
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[calc(var(--u)*808)] lg:w-[var(--frame-w)] lg:-translate-x-1/2">
      <div className="relative z-10 grid flex-1 content-center gap-y-10 pb-10 pt-6 lg:contents">
        <p className="flex flex-col lg:absolute lg:left-0 lg:top-[calc(var(--u)*128)] lg:z-10">
          <span className="text-[52px] leading-none tracking-[-0.05em] tabular-nums lg:text-[length:calc(var(--u)*52)]">
            <sup className="mr-0.5 align-[0.9em] text-2xl lg:text-[length:calc(var(--u)*24)]">+</sup>
            {t.home.years.value}
          </span>
          <span className="mt-2.5 text-sm text-muted lg:mt-[calc(var(--u)*10)] lg:text-[length:max(12px,calc(var(--u)*14))]">{t.home.years.label}</span>
        </p>

        <div className="lg:absolute lg:left-0 lg:top-[calc(var(--u)*308)] lg:z-10">
          <h1 className="-ml-[0.05em] font-display text-[clamp(72px,9.4vw,136px)] leading-[0.8] tracking-[-0.07em] lg:text-[length:calc(var(--u)*135.36)]">
            {site.name.split(" ").map((word) => (
              <span key={word} className="block">{word}</span>
            ))}
          </h1>
          <nav aria-label={t.home.social} className="mt-10 lg:mt-[calc(var(--u)*40)]">
            <ul className="-ml-3 flex">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex size-11 items-center justify-center text-fg transition-colors hover:text-muted"
                  >
                    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d={s.icon} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="max-w-[300px] home-intro lg:absolute lg:top-[calc(var(--u)*308)] lg:z-10 lg:max-w-none lg:pt-[calc(var(--u)*24)]">
          <p className="font-reading text-xl leading-[1.35] tracking-[-0.01em] lg:text-[length:max(16px,calc(var(--u)*20))]">{t.home.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 whitespace-nowrap lg:mt-[calc(var(--u)*24)] lg:gap-x-[calc(var(--u)*20)]">
            <li>
              <Link href={`/${lang}/about`} className={introLinkClass}>
                {t.home.aboutMe}
                <Arrow />
              </Link>
            </li>
            <li>
              <a href={latestVideo?.url ?? site.social.youtube} target="_blank" rel="noopener noreferrer" className={introLinkClass}>
                {latestVideo ? t.home.watchLatest : t.home.youtubeChannel}
                <Arrow />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Portrait without background, standing on the bottom edge */}
      <Image
        src={portrait}
        alt={site.name}
        priority
        sizes="(min-width: 1024px) 1100px, 100vw"
        className="relative -mx-6 mt-auto h-auto w-[calc(100%+48px)] max-w-none self-center grayscale-[85%] brightness-[1.03] contrast-[.96] sm:mx-auto sm:w-[560px] lg:absolute lg:bottom-0 lg:left-[calc(var(--u)*123)] lg:mx-0 lg:mt-0 lg:h-[calc(var(--u)*756)] lg:w-auto"
      />
      </div>
    </section>
  )
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
  )
}
