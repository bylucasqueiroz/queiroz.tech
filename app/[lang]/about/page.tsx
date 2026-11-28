import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageIntro } from "@/components/post-blocks"
import { getDictionary, isLang } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/lib/site"

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getDictionary(lang)
  return pageMetadata({
    lang,
    path: "/about",
    title: t.about.title,
    description: t.about.paragraphs[0],
    openGraph: { type: "profile" },
  })
}

const links = [
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "GitHub", href: site.social.github },
  { label: "X", href: site.social.x },
  { label: "YouTube", href: site.social.youtube },
  { label: "Credly", href: site.social.credly },
]

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDictionary(lang)

  return (
    <>
      <PageIntro title={t.about.title} />
      <section className="max-w-[600px] pb-24 pt-4 sm:pt-8">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-pretty sm:text-[19px]">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <nav aria-label={t.home.social} className="mt-10">
          <ul className="flex flex-wrap gap-x-6 text-[15px]">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-[5px] transition-colors hover:text-muted"
                >
                  {link.label}
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </>
  )
}
