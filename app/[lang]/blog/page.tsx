import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryNav, PageIntro, PostList } from "@/components/post-blocks"
import { getDictionary, isLang } from "@/lib/i18n"
import { getPosts } from "@/lib/posts"
import { pageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = getDictionary(lang)
  return pageMetadata({ lang, path: "/blog", title: t.blog.title, description: t.blog.description })
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDictionary(lang)

  return (
    <>
      <PageIntro title={t.blog.title} description={t.blog.description}>
        <CategoryNav lang={lang} />
      </PageIntro>
      <PostList posts={getPosts(lang)} />
    </>
  )
}
