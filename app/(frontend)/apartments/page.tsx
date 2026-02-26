import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Star, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "All Apartments | NL Josephine's Apartments",
  description: "Browse our full range of fully furnished and serviced apartments in Seguku, Entebbe Road.",
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ApartmentsPage() {
  const payload = await getPayload({ config })
  const { docs: apartments } = await payload.find({
    collection: 'apartments',
    sort: 'price',
  })
  
  // Use settings or fallback data if needed
  // const settings = await payload.findGlobal({ slug: 'settings' })

  // Fallback data if no apartments in DB
  const displayApartments = apartments.length > 0 ? apartments : [
    { 
        id: 'exec',
        title: "Executive Apartment", 
        price: "100", 
        bedrooms: 1, 
        bathrooms: 1, 
        sqft: 800, 
        desc: "Fully furnished with a kitchenette, living area, and dining, a King-size Extra Large bed, a private washroom, and a balcony.",
        isFeatured: true
    },
    { 
        id: 'deluxe',
        title: "Deluxe Apartment", 
        price: "80", 
        bedrooms: 1, 
        bathrooms: 1, 
        sqft: 650, 
        desc: "Fully Furnished kitchenette, living area, dining, executive beddings, private washroom, and more.",
        isFeatured: false
    },
    { 
        id: 'std',
        title: "Standard Room", 
        price: "50", 
        bedrooms: 1, 
        bathrooms: 1, 
        sqft: 400, 
        desc: "Double Bed room and Single room options, with cooking area, Couch and private shower.",
        isFeatured: false
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6 uppercase tracking-wider">
            Accommodation
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">All Our Units</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover our full range of fully furnished and serviced apartments,
            designed to provide you with the ultimate comfort and a peaceful stay.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {displayApartments.map((unit: any) => (
                <div key={unit.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                    {unit.images?.[0]?.image?.url ? (
                      <Image
                        src={unit.images[0].image.url}
                        alt={unit.images[0].image.alt || unit.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${unit.id === 'exec' ? 'from-blue-50 to-slate-100' : unit.id === 'deluxe' ? 'from-amber-50 to-slate-100' : 'from-green-50 to-slate-100'} group-hover:scale-110 transition-transform duration-700 flex items-center justify-center text-slate-400`}>
                        {!unit.images && <span className="text-sm font-medium text-slate-500">Image Coming Soon</span>}
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4 bg-primary text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                      ${unit.price}/night
                    </div>
                    {unit.isFeatured && (
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm border border-primary/10">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center space-x-1 mb-3 text-amber-500">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{unit.title}</h3>
                    <div className="text-slate-500 text-sm mb-6 leading-relaxed flex-grow">
                      {unit.desc || unit.description || `${unit.title} offers a blend of luxury and comfort with modern amenities.`}
                    </div>

                    <div className="grid grid-cols-2 gap-y-3 mb-8 pt-6 border-t border-slate-100">
                      <div className="flex items-center space-x-2 text-slate-600 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>{unit.bedrooms} {unit.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-600 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>{unit.bathrooms} {unit.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
                      </div>
                      {unit.sqft && (
                        <div className="flex items-center space-x-2 text-slate-600 text-sm col-span-2">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>{unit.sqft} sqft living space</span>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/apartments/${unit.slug || '#'}`} // Fallback for hardcoded
                      className="w-full bg-slate-900 text-white text-center py-4 rounded-xl font-bold hover:bg-primary transition-all duration-300 block"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
