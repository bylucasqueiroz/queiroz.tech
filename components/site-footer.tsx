import { getDictionary, type Lang } from "@/lib/i18n"
import { site } from "@/lib/site"

export default function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDictionary(lang)
  const linkClass = "flex min-h-11 items-center transition-colors hover:text-fg"

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 pb-8 pt-4 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <nav aria-label={t.nav.footer}>
          <ul className="flex gap-x-5">
            <li><a href={`/${lang}/feed.xml`} className={linkClass}>RSS</a></li>
            <li><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a></li>
            <li><a href={site.social.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
