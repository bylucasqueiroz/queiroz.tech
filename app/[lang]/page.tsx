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

  return (
    <section className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="home-header flex items-center justify-between">
        <Link href={`/${lang}`} aria-current="page" className="site-wordmark">
          {site.name}
        </Link>
        <LanguageSwitch short={t.language.short} label={t.language.otherLabel} unavailableLabel={t.language.unavailable} fallbacks={{}} />
      </header>

      <div className="home-stage">
        <h1 className="home-name font-display">
          {site.name.split(" ").map((word, index) => (
            <span key={word}>{index > 0 && " "}{word}</span>
          ))}
        </h1>
        <p className="home-years flex flex-col items-start gap-2 text-muted">
          <span className="home-years-value text-fg"><sup>+</sup>{t.home.years.value}</span>
          {t.home.years.label}
        </p>

        <Image
          src={portrait}
          alt={site.name}
          preload
          sizes="(max-width: 740px) min(65vw, 370px), min(69vw, 1035px)"
          className="home-portrait"
        />

        <div className="home-copy">
          <p className="home-intro font-reading">{t.home.intro}</p>
          <nav aria-label={t.nav.main} className="home-links">
            <Link href={`/${lang}/blog`} className="action-link">{t.home.readBlog}</Link>
            <Link href={`/${lang}/about`} className="action-link">{t.home.aboutMe}</Link>
            <a href={latestVideo?.url ?? site.social.youtube} target="_blank" rel="noopener noreferrer" className="action-link">
              {latestVideo ? t.home.watchLatest : t.home.youtubeChannel}
            </a>
          </nav>
          <nav aria-label={t.home.social} className="home-social">
            <ul className="flex flex-wrap gap-0.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center transition-colors hover:text-muted"
                  >
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d={social.icon} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <filter id="home-portrait-edge" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="erode" radius="0.75" result="trimmedAlpha" />
          <feComposite in="SourceGraphic" in2="trimmedAlpha" operator="in" />
        </filter>
      </svg>
    </section>
  )
}
