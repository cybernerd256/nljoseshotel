import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GalleryGrid from '@/components/GalleryGrid'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Gallery | NL Josephine's Apartments",
  description: "Take a visual tour of our apartments, facilities, and the serene environment in Seguku.",
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function GalleryPage() {
  const payload = await getPayload({ config })
  const { docs: galleryItems } = await payload.find({
    collection: 'gallery',
    limit: 50,
  })
  const { docs: categories } = await payload.find({
    collection: 'categories',
  })
  const settings = await payload.findGlobal({ slug: 'settings' })

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <header className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Gallery</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Take a visual tour of our apartments, facilities, and the serene environment in Seguku.
          </p>
        </div>
      </header>

      <GalleryGrid items={galleryItems} categories={categories} />

      <Footer settings={settings} />
    </main>
  )
}
