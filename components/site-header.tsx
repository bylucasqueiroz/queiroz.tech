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
    <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-1 px-3 py-6 min-[24rem]:gap-3 min-[24rem]:px-6">
      <Link href={`/${lang}`} className="site-wordmark">
        {site.name}
      </Link>
      <div className="flex items-center gap-0 min-[24rem]:gap-2 sm:gap-7">
        <NavLinks
          label={t.nav.main}
          links={[
            { href: `/${lang}/blog`, label: t.nav.blog },
            { href: `/${lang}/about`, label: t.nav.about },
          ]}
        />
        <GlobalSearch lang={lang} posts={searchPosts} labels={t.search} />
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
