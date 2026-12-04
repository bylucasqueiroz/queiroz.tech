import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageIntro } from "@/components/post-blocks"
import { getDictionary, isLang } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getDictionary(lang)
  return pageMetadata({
    lang,
    path: "/projects",
    title: t.projects.title,
    description: t.projects.description,
  })
}

interface Row {
  key: string
  label: string
  name: string
  description: string
  detail?: string
  href: string
  cta: string
  external: boolean
}

/** One row in the same grid as the blog list: a 160px margin on the left, then name, text and link. */
function ProjectRow({ row, small }: { row: Row; small?: boolean }) {
  const linkProps = row.external ? { target: "_blank", rel: "noopener noreferrer" } : {}
  return (
    <li className="flex flex-col gap-2 border-t border-line py-5 md:grid md:grid-cols-[160px_minmax(0,1fr)_minmax(0,26rem)_10rem] md:items-baseline md:gap-x-10 md:py-7">
      <span className="text-sm text-muted">{row.label}</span>
      <h3
        className={`font-reading leading-[1.1] tracking-[-0.01em] text-balance ${
          small ? "text-[22px] sm:text-[26px]" : "text-[30px] sm:text-[44px]"
        }`}
      >
        {row.name}
      </h3>
      <div className="text-[15px] leading-relaxed text-pretty sm:text-base">
        <p>{row.description}</p>
        {row.detail && <p className="mt-2 text-muted">{row.detail}</p>}
      </div>
      {row.external ? (
        <a href={row.href} {...linkProps} className="action-link self-start text-[15px] md:justify-self-end">
          {row.cta}
        </a>
      ) : (
        <Link href={row.href} className="action-link self-start text-[15px] md:justify-self-end">
          {row.cta}
        </Link>
      )}
    </li>
  )
}

function Group({ id, title, rows, small }: { id: string; title: string; rows: Row[]; small?: boolean }) {
  return (
    <section aria-labelledby={id} className="pt-14 first:pt-6 sm:pt-20">
      <h2 id={id} className="mb-3 text-sm text-muted sm:mb-5">
        {title}
      </h2>
      <ul>
        {rows.map((row) => (
          <ProjectRow key={row.key} row={row} small={small} />
        ))}
      </ul>
    </section>
  )
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDictionary(lang).projects

  const channelHref: Record<string, string> = { youtube: site.social.youtube, blog: `/${lang}/blog` }

  const products: Row[] = t.items.map((item) => ({
    key: item.name,
    label: item.status,
    name: item.name,
    description: item.description,
    detail: item.detail,
    href: item.href,
    cta: item.cta,
    external: true,
  }))

  const channels: Row[] = t.channels.map((channel) => ({
    key: channel.name,
    label: channel.status,
    name: channel.name,
    description: channel.description,
    href: channelHref[channel.target],
    cta: channel.cta,
    external: !channelHref[channel.target].startsWith("/"),
  }))

  const books: Row[] = t.bookList.map((book) => ({
    key: book.title,
    label: book.author,
    name: book.title,
    description: book.why,
    href: book.href,
    cta: t.bookCta,
    external: true,
  }))

  return (
    <>
      <PageIntro title={t.title} description={t.description} />
      <div className="pb-24">
        <Group id="products" title={t.products} rows={products} />
        <Group id="content" title={t.content} rows={channels} />
        <Group id="books" title={t.books} rows={books} small />
      </div>
    </>
  )
}
