import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BookingForm from '@/components/BookingForm'
import RichTextRenderer from '@/components/RichTextRenderer'
import { Star, CheckCircle2, ChevronLeft, Bed, Bath, Maximize2, ArrowRight } from 'lucide-react'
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
        collection: 'apartments',
        where: { slug: { equals: slug } },
        limit: 1,
    })
    const apt = docs[0]
    if (!apt) return { title: 'Apartment Not Found' }
    return {
        title: `${apt.title} | NL Josephine's Apartments`,
        description: `${apt.title} — ${(apt as any).bedrooms} bedrooms, ${(apt as any).bathrooms} bathrooms. Book your stay at NL Josephine's.`,
    }
}

export default async function ApartmentDetailPage({ params }: Props) {
    const { slug } = await params
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
        collection: 'apartments',
        where: {
            slug: { equals: slug },
        },
    })

    if (!docs || docs.length === 0) notFound()

    const apt = docs[0] as any
    const settings = await payload.findGlobal({ slug: 'settings' })

    const { docs: allApartments } = await payload.find({
        collection: 'apartments',
        limit: 100,
    })

    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Header */}
            <header className="pt-32 pb-8 bg-white border-b">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Link
                        href="/apartments"
                        className="text-primary font-bold text-sm flex items-center space-x-2 mb-6 hover:underline"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        <span>All Apartments</span>
                    </Link>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            {apt.isFeatured && (
                                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
                                    Featured
                                </span>
                            )}
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">{apt.title}</h1>
                            <div className="flex items-center space-x-6 text-slate-600">
                                <div className="flex items-center space-x-2">
                                    <Bed className="w-5 h-5 text-primary" />
                                    <span className="font-medium">{apt.bedrooms} {apt.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Bath className="w-5 h-5 text-primary" />
                                    <span className="font-medium">{apt.bathrooms} {apt.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
                                </div>
                                {apt.sqft && (
                                    <div className="flex items-center space-x-2">
                                        <Maximize2 className="w-5 h-5 text-primary" />
                                        <span className="font-medium">{apt.sqft} sqft</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center space-x-1 mb-2 text-amber-500 justify-end">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                            </div>
                            <p className="text-4xl font-bold text-primary">${apt.price}<span className="text-lg text-slate-500 font-normal">/night</span></p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Image Gallery */}
            {apt.images && apt.images.length > 0 && (
                <section className="py-12 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className={`grid gap-4 ${apt.images.length === 1 ? 'grid-cols-1' : apt.images.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
                            {apt.images.map((img: any, i: number) => (
                                <div
                                    key={i}
                                    className={`relative rounded-2xl overflow-hidden shadow-sm ${i === 0 && apt.images.length > 2 ? 'col-span-2 row-span-2 aspect-[4/3]' : 'aspect-square'
                                        }`}
                                >
                                    {img.image?.url && (
                                        <Image
                                            src={img.image.url}
                                            alt={img.image.alt || `${apt.title} photo ${i + 1}`}
                                            fill
                                            className="object-cover hover:scale-105 transition-transform duration-500"
                                            priority={i === 0}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Content + Sidebar */}
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 mb-8">
                                <h2 className="text-2xl font-bold text-slate-900 mb-6">About This Apartment</h2>
                                <RichTextRenderer content={apt.description} />
                            </div>

                            {/* Amenities */}
                            {apt.amenities && apt.amenities.length > 0 && (
                                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Amenities</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {apt.amenities.map((amenity: any, i: number) => (
                                            <div key={i} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                                <span className="text-slate-700 font-medium text-sm">
                                                    {typeof amenity === 'object' ? amenity.name : amenity}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar — Booking */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24">
                                <div className="bg-primary rounded-3xl p-1">
                                    <BookingForm apartments={allApartments} />
                                </div>

                                {/* Quick Contact */}
                                <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
                                    <p className="text-slate-600 text-sm mb-4">Need help choosing? Give us a call.</p>
                                    <a
                                        href={`tel:+${settings?.phone?.replace(/\s+/g, '') || '256772560696'}`}
                                        className="inline-flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary transition-colors text-sm"
                                    >
                                        <span>Call Us</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer settings={settings} />
        </main>
    )
}
