import { getPayload } from 'payload'
import config from '@/payload.config'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { User, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Blog | NL Josephine's Apartments",
  description: "Stay updated with the latest news, travel tips, and stories from NL Josephine's Apartments.",
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs: posts } = await payload.find({
    collection: 'posts',
    sort: '-publishedDate',
  })
  
  // const settings = await payload.findGlobal({ slug: 'settings' })

  const displayPosts = posts.length > 0 ? posts : [
    {
      id: 'welcome',
      title: 'Welcome to NL Josephine\'s Apartments',
      slug: 'welcome',
      publishedDate: new Date().toISOString(),
      excerpt: 'We are thrilled to open our doors to you. Experience luxury living in the heart of Seguku.',
      author: { name: 'Admin' }
    },
    {
      id: 'top-things',
      title: 'Top 5 Things to Do in Entebbe',
      slug: 'top-things',
      publishedDate: new Date().toISOString(),
      excerpt: 'Discover the best attractions and hidden gems just a short drive from our apartments.',
      author: { name: 'Guest Writer' }
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6 uppercase tracking-wider">
            News & Stories
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Blog</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Stay updated with the latest news, travel tips, and stories from NL Josephine&apos;s Apartments.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {displayPosts.map((post: any) => (
                <article key={post.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-video relative bg-slate-100 overflow-hidden">
                    {post.featuredImage?.url ? (
                      <Image
                        src={post.featuredImage.url}
                        alt={post.featuredImage.alt || post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 group-hover:scale-105 transition-transform duration-500">
                        <span className="text-sm font-medium">No Image</span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                      {new Date(post.publishedDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center space-x-2 text-xs font-bold text-primary mb-4 uppercase tracking-wider">
                      <span>{post.category?.name || 'News'}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-auto">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                                <User className="w-4 h-4 text-slate-500" />
                            </div>
                            <span className="text-xs font-bold text-slate-700">{post.author?.name || post.author?.email || 'Admin'}</span>
                        </div>
                        <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary font-bold text-sm flex items-center space-x-2 hover:underline"
                        >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                  </div>
                </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
