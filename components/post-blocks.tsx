import Link from "next/link"
import { getDictionary, type Lang } from "@/lib/i18n"
import { categoryLabel, formatDayMonth, getCategoryCounts, groupByYear, type Post } from "@/lib/posts"

/** Big page title (same face as the name on the home page) with an optional intro in serif. */
export function PageIntro({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <section className="pb-8 pt-12 sm:pt-[72px]">
      <h1 className="-ml-[0.04em] font-display text-[clamp(80px,9.4vw,136px)] leading-[0.8] tracking-[-0.07em] text-balance">
        {title}
      </h1>
      {description && (
        <p className="mt-9 max-w-[560px] font-reading text-lg leading-[1.4] text-muted text-pretty sm:mt-16 sm:text-[21px]">
          {description}
        </p>
      )}
      {children}
    </section>
  )
}

/** Category filter as plain text links: the active one is underlined. */
export function CategoryNav({ lang, active }: { lang: Lang; active?: string }) {
  const t = getDictionary(lang)
  const counts = getCategoryCounts(lang)
  const total = counts.reduce((sum, entry) => sum + entry.count, 0)
  const items = [
    { href: `/${lang}/blog`, label: t.blog.all, count: total, current: !active },
    ...counts.map(({ category, label, count }) => ({
      href: `/${lang}/blog/${category}`,
      label,
      count,
      current: active === category,
    })),
  ]

  return (
    <nav aria-label={t.blog.categories} className="mt-8 sm:mt-12">
      <ul className="flex flex-wrap gap-x-6 text-sm sm:text-[15px]">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={`flex min-h-11 items-center gap-1.5 underline-offset-[5px] transition-colors ${
                item.current ? "text-fg underline" : "text-muted hover:text-fg"
              }`}
            >
              {item.label}
              <span className="text-xs tabular-nums text-muted">{item.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** One row: serif title, then category and day/month (beside it on desktop, under it on phones). */
function PostRow({ post }: { post: Post }) {
  return (
    <li className="border-t border-line">
      <Link
        href={post.url}
        className="group flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-5"
      >
        <span className="font-reading text-[19px] leading-[1.3] tracking-[-0.01em] text-balance transition-colors group-hover:text-muted sm:text-[22px]">
          {post.title}
        </span>
        <span className="shrink-0 text-sm tabular-nums text-muted">
          {categoryLabel(post.category)} · {formatDayMonth(post.date, post.lang)}
        </span>
      </Link>
    </li>
  )
}

/** Posts grouped by year: year on the left on desktop, as a small heading on phones. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="flex flex-col pb-24">
      {groupByYear(posts).map(({ year, posts: items }) => (
        <section key={year} aria-labelledby={`year-${year}`} className="md:grid md:grid-cols-[160px_minmax(0,1fr)] md:gap-x-10">
          <h2 id={`year-${year}`} className="mb-1 mt-7 text-sm font-medium tabular-nums text-muted md:mb-0 md:mt-0 md:pt-[22px]">
            {year}
          </h2>
          <ul>
            {items.map((post) => (
              <PostRow key={post.url} post={post} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Plain rows without year grouping (related posts). */
export function PostRows({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <PostRow key={post.url} post={post} />
      ))}
    </ul>
  )
}
