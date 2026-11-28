import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryNav, PageIntro, PostList } from "@/components/post-blocks"
import { getDictionary, isLang, locales } from "@/lib/i18n"
import { categories, getPostsByCategory, isCategory, type Category } from "@/lib/posts"
import { pageMetadata } from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    (Object.keys(categories) as Category[])
      .filter((category) => getPostsByCategory(lang, category).length > 0)
      .map((category) => ({ lang, category }))
  )
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[category]">): Promise<Metadata> {
  const { lang, category } = await params
  if (!isLang(lang) || !isCategory(category)) return {}
  const label = categories[category].label
  return pageMetadata({
    lang,
    path: `/blog/${category}`,
    title: label,
    description: getDictionary(lang).blog.categoryDescription(label),
    available: locales.filter((entry) => getPostsByCategory(entry, category).length > 0),
  })
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/blog/[category]">) {
  const { lang, category } = await params
  if (!isLang(lang) || !isCategory(category)) notFound()

  const t = getDictionary(lang)

  return (
    <>
      <PageIntro title={categories[category].label} description={t.blog.categoryDescription(categories[category].label)}>
        <CategoryNav lang={lang} active={category} />
      </PageIntro>
      <PostList posts={getPostsByCategory(lang, category)} />
    </>
  )
}
