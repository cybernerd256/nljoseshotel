import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RichTextRenderer from '@/components/RichTextRenderer'
import { Calendar, User, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const post = docs[0]
  if (!post) return { title: 'Post Not Found' }
  return {
    title: `${post.title} | NL Josephine's Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  if (!posts || posts.length === 0) {
    notFound()
  }

  const post = posts[0] as any

  const settings = await payload.findGlobal({ slug: 'settings' })

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <header className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/blog"
            className="text-primary font-bold text-sm flex items-center space-x-2 mb-8 hover:underline"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>
          <div className="flex items-center space-x-4 text-xs text-slate-500 mb-6">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.publishedDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{post.author?.name || post.author?.email || 'Admin'}</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed italic">
            {post.excerpt}
          </p>
        </div>
      </header>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {post.featuredImage?.url && (
            <div className="aspect-video relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <Image
                src={post.featuredImage.url}
                alt={post.featuredImage.alt || post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
          <RichTextRenderer content={post.content} />
        </div>
      </section>
      <Footer settings={settings} />
    </main>
  )
}
