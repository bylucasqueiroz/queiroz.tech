import Link from "next/link"
import { getDictionary, type Lang } from "@/lib/i18n"
import { site } from "@/lib/site"
import NavLinks from "./nav-links"
import GlobalSearch, { type SearchPost } from "./global-search"
import LanguageSwitch from "./language-switch"

interface SiteHeaderProps {
  lang: Lang
  searchPosts: SearchPost[]
  languageFallbacks: Record<string, string>
}

export default function SiteHeader({ lang, searchPosts, languageFallbacks }: SiteHeaderProps) {
  const t = getDictionary(lang)

  return (
    <header className="site-frame site-header flex items-center justify-between gap-1 sm:gap-3">
      <Link href={`/${lang}`} className="site-wordmark">
        {site.name}
      </Link>
      <div className="flex items-center gap-0 min-[30rem]:gap-2 sm:gap-7">
        <GlobalSearch lang={lang} posts={searchPosts} labels={t.search} />
        <NavLinks
          label={t.nav.main}
          links={[
            { href: `/${lang}/blog`, label: t.nav.blog },
            { href: `/${lang}/projects`, label: t.nav.projects },
            { href: `/${lang}/about`, label: t.nav.about },
          ]}
        />
        <LanguageSwitch
          short={t.language.short}
          label={t.language.otherLabel}
          unavailableLabel={t.language.unavailable}
          fallbacks={languageFallbacks}
        />
      </div>
    </header>
  )
}
