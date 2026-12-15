import type { Metadata } from "next"
import { cmsGet, truncate } from "@/lib/seo"
import { resolveMediaUrl } from "@/lib/resolveMediaUrl"

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const canonical = `/blog/${params.id}`
  const post = await cmsGet(`/api/posts/${encodeURIComponent(params.id)}?depth=1`)
  if (!post?.title) return { title: "Blog", alternates: { canonical } }

  const description = truncate(post.excerpt || post.title)
  const image = resolveMediaUrl(post.image?.url || post.heroImage?.url)
  return {
    title: String(post.title),
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: String(post.title),
      description,
      url: canonical,
      ...(image ? { images: [{ url: image }] } : {}),
      ...(post.createdAt ? { publishedTime: post.createdAt } : {}),
    },
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
