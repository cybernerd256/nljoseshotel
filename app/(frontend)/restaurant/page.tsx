import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Leaf } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Restaurant | NL Josephine's Apartments",
  description: "Experience organic, locally sourced dining at NL Josephine's restaurant in Seguku.",
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function RestaurantPage() {
  const payload = await getPayload({ config })
  const { docs: menuItems } = await payload.find({
    collection: 'menu-items',
  })
  const settings = await payload.findGlobal({ slug: 'settings' })

  const categories = ['breakfast', 'lunch', 'dinner', 'drinks', 'desserts']

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <header className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Leaf className="w-4 h-4 fill-current" />
            <span>Organic & Healthy Living</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">Our Restaurant</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the perfect blend of taste and health with our organic, locally sourced ingredients.
          </p>
        </div>
      </header>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-24">
            {categories.map((cat) => {
              const items = menuItems.filter((item: any) => item.category === cat)
              if (items.length === 0) return null

              return (
                <div key={cat}>
                  <div className="flex items-center space-x-6 mb-12 border-b pb-4 border-slate-200">
                    <h2 className="text-3xl font-bold text-slate-900 capitalize tracking-tight">{cat}</h2>
                    <div className="h-px bg-slate-200 flex-grow" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {items.map((item: any) => (
                      <div key={item.id} className="flex group items-start space-x-6 hover:translate-x-2 transition-transform duration-300">
                        <div className="w-24 h-24 bg-slate-200 rounded-2xl overflow-hidden shadow-md flex-shrink-0 relative">
                          {item.image?.url && (
                            <Image
                              src={item.image.url}
                              alt={item.image.alt || item.name}
                              fill
                              className="object-cover transition-transform group-hover:scale-110"
                            />
                          )}
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                              {item.name}
                            </h3>
                            <span className="text-primary font-bold text-lg">${item.price}</span>
                          </div>
                          <p className="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2 italic">
                            {item.description}
                          </p>
                          {item.isOrganic && (
                            <div className="inline-flex items-center space-x-1 px-2 py-0.5 bg-primary/10 text-primary rounded text-xs font-bold uppercase tracking-wide">
                              <Leaf className="w-3 h-3 fill-current" />
                              <span>Organic</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-8">Special Dietary Requirements?</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our chefs are happy to accommodate any special dietary needs.
            From vegan and gluten-free to low-sodium meals, just let us know.
          </p>
          <a
            href="/#contact"
            className="inline-flex bg-primary text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
          >
            Inquire About Dining
          </a>
        </div>
      </section>
      <Footer settings={settings} />
    </main>
  )
}
