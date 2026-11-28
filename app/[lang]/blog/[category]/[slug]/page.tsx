import "katex/dist/katex.min.css"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Mdx } from "@/components/mdx-components"
import { PostRows } from "@/components/post-blocks"
import ShareLinks from "@/components/share-links"
import { getDictionary, htmlLang, isLang, type Lang } from "@/lib/i18n"
import {
  categoryLabel,
  formatDate,
  getPost,
  getRelated,
  getTranslation,
  posts,
} from "@/lib/posts"
import { personJsonLd, pageMetadata } from "@/lib/seo"
import { absoluteUrl, site } from "@/lib/site"

type Params = PageProps<"/[lang]/blog/[category]/[slug]">["params"]

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((post) => ({ lang: post.lang, category: post.category, slug: post.slug }))
}

async function loadPost(params: Params) {
  const { lang, category, slug } = await params
  if (!isLang(lang)) notFound()
  const post = getPost(lang, category, slug)
  if (!post) notFound()
  return post
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = await loadPost(params)
  const translation = getTranslation(post)
  return pageMetadata({
    lang: post.lang,
    path: `/blog/${post.category}/${post.slug}`,
    title: post.title,
    description: post.description,
    available: translation ? [post.lang, translation.lang] : [post.lang],
    openGraph: { type: "article", publishedTime: post.date, authors: [site.name], tags: post.tags },
    image: { url: `${post.url}/opengraph-image`, alt: post.title },
  })
}

export default async function PostPage({ params }: { params: Params }) {
  const post = await loadPost(params)
  const lang: Lang = post.lang
  const t = getDictionary(lang)
  const translation = getTranslation(post)
  const related = getRelated(post)
  const toc = post.toc

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: htmlLang[lang],
    url: absoluteUrl(post.url),
    image: absoluteUrl(`${post.url}/opengraph-image`),
    keywords: post.tags.join(", "),
    mainEntityOfPage: absoluteUrl(post.url),
    author: personJsonLd,
    publisher: { "@id": personJsonLd["@id"] },
  }

  const shareLabels = { share: t.post.share, copyLink: t.post.copyLink, copied: t.post.copied }
  const translationLink = translation && (
    <Link href={translation.url} hrefLang={translation.lang} className={linkClass}>
      {t.language.otherLabel} <Arrow />
    </Link>
  )

  // Same grid as the blog list: a 160px margin column (where the list shows the year) and the content.
  const grid = "md:grid md:grid-cols-[160px_minmax(0,1fr)] md:gap-x-10"

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={`pb-12 pt-12 sm:pb-16 sm:pt-[72px] ${grid}`}>
        <p className="flex flex-col items-start text-sm leading-relaxed text-muted md:pt-3">
          <Link
            href={`/${lang}/blog/${post.category}`}
            className="flex min-h-11 items-center text-fg underline underline-offset-4 transition-colors hover:text-muted md:min-h-0"
          >
            {categoryLabel(post.category)}
          </Link>
          <time dateTime={post.date}>{formatDate(post.date, lang, "long")}</time>
          <span>{t.post.readingTime(post.metadata.readingTime)}</span>
        </p>
        <div className="min-w-0">
          <h1 className="mt-6 max-w-[900px] font-reading text-[clamp(38px,5vw,64px)] leading-[1.04] tracking-[-0.02em] text-balance md:mt-0">
            {post.title}
          </h1>
          <p className="mt-6 max-w-[640px] font-reading text-lg leading-[1.45] text-muted text-pretty sm:mt-7 sm:text-[21px]">
            {post.description}
          </p>
        </div>
      </header>

      <div className={`border-t border-line pb-24 pt-10 md:pt-12 ${grid}`}>
        <aside className="hidden md:block">
          <div className="sticky top-8 flex flex-col gap-7 text-[13px]">
            {toc.length > 0 && (
              <nav aria-labelledby="toc-title">
                <h2 id="toc-title" className="mb-1.5 font-medium text-muted">
                  {t.post.onThisPage}
                </h2>
                <TocList items={toc} />
              </nav>
            )}
            <ShareLinks url={absoluteUrl(post.url)} title={post.title} labels={shareLabels} layout="column" />
            {translationLink}
          </div>
        </aside>

        <div className="min-w-0 max-w-[700px]">
          {toc.length > 0 && (
            <details className="mb-8 border-b border-line md:hidden">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted">
                {t.post.onThisPage}
              </summary>
              <div className="pb-3 text-sm">
                <TocList items={toc} />
              </div>
            </details>
          )}

          <div className="prose prose-lg prose-site max-w-none">
            <Mdx content={post.content} lang={lang} />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 text-sm md:hidden">
            <ShareLinks url={absoluteUrl(post.url)} title={post.title} labels={shareLabels} />
            {translationLink}
          </div>

          <section aria-labelledby="author" className="mt-10 border-t border-line pt-8 md:mt-14">
            <p className="text-sm text-muted">{t.post.writtenBy}</p>
            <h2 id="author" className="mt-1 text-lg font-medium">{site.name}</h2>
            <p className="mt-3 max-w-[48ch] font-reading text-lg leading-[1.4] text-muted">{t.home.intro}</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 text-[15px]">
              <li><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn <Arrow /></a></li>
              <li><a href={site.social.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub <Arrow /></a></li>
              <li><Link href={`/${lang}/about`} className={linkClass}>{t.home.aboutMe}</Link></li>
            </ul>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className={`pb-24 ${grid}`}>
          <h2 id="related" className="mb-3 text-sm font-medium text-muted md:mb-0 md:pt-[22px]">{t.post.related}</h2>
          <PostRows posts={related} />
        </section>
      )}
    </article>
  )
}

function TocList({ items }: { items: { title: string; url: string }[] }) {
  return (
    <ol className="mt-2 flex flex-col">
      {items.map((item) => (
        <li key={item.url}>
          <a href={item.url} className="flex py-1.5 leading-snug text-muted transition-colors hover:text-fg">
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  )
}

const linkClass = "inline-flex min-h-11 items-center gap-1.5 underline underline-offset-[5px] transition-colors hover:text-muted"

function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}
