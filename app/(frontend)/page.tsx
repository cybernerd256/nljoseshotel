import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { CheckCircle2, Shield, Heart, Zap, Wifi, Tv, Car, Utensils, Waves, Coffee, ArrowRight, Star, User, Phone, LucideIcon, HelpCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getPayload } from "payload";
import config from "@/payload.config";

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  Tv,
  Car,
  Utensils,
  Waves,
  Coffee,
  Shield,
  Zap,
  Heart,
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const payload = await getPayload({ config });

  const { docs: apartments } = await payload.find({
    collection: "apartments",
    limit: 3,
    where: {
      isFeatured: {
        equals: true,
      },
    },
  });

  const { docs: amenities } = await payload.find({
    collection: "amenities",
    limit: 8,
  });

  const { docs: testimonials } = await payload.find({
    collection: "testimonials",
    limit: 3,
  });

  const settings = await payload.findGlobal({
    slug: "settings",
    depth: 2,
  });

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero amenities={amenities} settings={settings} />

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-8 rounded-2xl shadow-xl border border-white/50">
                <p className="text-primary font-bold mb-2 uppercase tracking-wider text-xs">Natural Living</p>
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  &quot;Experience the perfect blend of comfort, faith, and natural harmony in our warm, Christian-based community.&quot;
                </p>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                Our Story
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Your Peaceful Sanctuary <br />
                Along <span className="text-primary">Entebbe Road</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Welcome to NL Josephine&apos;s Apartments — your home away from home in Seguku.
                We embrace the values of natural living, offering you and your family a
                peaceful, healthy environment designed to nurture body, mind, and spirit.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Fully furnished units",
                  "24/7 Security",
                  "Organic dining options",
                  "Christian-based community"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apartment Views Section */}
      <section id="apartment-views" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
              Experience the Comfort
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Stunning Apartment Views</h2>
            <p className="text-lg text-slate-600">
              Immerse yourself in the elegance of our meticulously designed spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Balcony View",
                subtitle: "Serene & Scenic",
                desc: "Start your day with a breath of fresh air and a stunning view of the neighborhood. Perfect for morning coffee or evening relaxation.",
                features: ["Panoramic View", "Outdoor Seating", "Fresh Breeze"],
                gradient: "from-blue-500/20 to-cyan-500/20"
              },
              {
                title: "Dining & Living Area",
                subtitle: "Spacious & Elegant",
                desc: "A harmonious blend of comfort and style. Our open-plan living and dining areas are designed for relaxation and memorable meals.",
                features: ["Open Plan Design", "Comfortable Seating", "Smart TV Setup"],
                gradient: "from-amber-500/20 to-orange-500/20"
              },
              {
                title: "Kitchen & Kitchenette",
                subtitle: "Modern & Equipped",
                desc: "Unleash your inner chef in our fully equipped kitchens. Featuring modern appliances and ample counter space for your culinary creations.",
                features: ["Modern Appliances", "Ample Storage", "Cookware Included"],
                gradient: "from-emerald-500/20 to-teal-500/20"
              }
            ].map((view, i) => (
              <div key={i} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Background Placeholder (Replace with actual Image when available) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${view.gradient} bg-slate-100 group-hover:scale-110 transition-transform duration-700`} />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-primary-foreground/80 text-sm font-bold uppercase tracking-wider mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {view.subtitle}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-2">{view.title}</h3>
                    
                    {/* Foldable Details */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                      <div className="overflow-hidden">
                        <p className="text-white/90 text-sm leading-relaxed mb-4 pt-2">
                          {view.desc}
                        </p>
                        <ul className="space-y-2">
                          {view.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-white/80 text-xs font-medium">
                              <CheckCircle2 className="w-3 h-3 text-primary" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apartments Section */}
      <section id="apartments" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                Featured Units
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Explore Our Apartments</h2>
              <p className="text-lg text-slate-600">
                Choose from our selection of meticulously designed spaces, each
                crafted to provide the ultimate comfort and serenity.
              </p>
            </div>
            <Link href="/apartments" className="group mt-8 md:mt-0 text-primary font-bold flex items-center space-x-2 hover:underline">
              <span>View All Units</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {apartments.length > 0 ? apartments.map((unit: any, i: number) => (
              <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
                <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                  {unit.images?.[0]?.image?.url ? (
                    <Image
                      src={unit.images[0].image.url}
                      alt={unit.images[0].image.alt || unit.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      No Image Available
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    Featured
                  </div>
                  <div className="absolute bottom-4 right-4 bg-primary text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                    ${unit.price}/night
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center space-x-1 mb-3 text-amber-500">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{unit.title}</h3>
                  
                  {/* Foldable Details Effect */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                    <div className="overflow-hidden">
                      <div className="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-3 pt-2">
                        {/* Note: This assumes title/description are set. Fallback text should be handled via default values in CMS or initial data. */}
                        {unit.description ? (typeof unit.description === 'string' ? unit.description : "Experience luxury and comfort in this featured unit.") : "Experience luxury and comfort in this featured unit."}
                      </div>
                      
                      {/* Common Amenities Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">TV</span>
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">Fast Internet</span>
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">Room Service</span>
                      </div>
                    </div>
                  </div>

                  {/* Always visible base info */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-auto">
                    <div className="flex space-x-4 text-slate-600 text-xs font-semibold">
                      <span>{unit.bedrooms} Beds</span>
                      <span>•</span>
                      <span>{unit.bathrooms} Baths</span>
                      {unit.sqft && (
                        <>
                          <span>•</span>
                          <span>{unit.sqft} sqft</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )) : (
              [
                { 
                    title: "Executive Apartment", 
                    price: "100", 
                    bedrooms: 1, 
                    bathrooms: 1, 
                    sqft: 800, 
                    desc: "Fully furnished with a kitchenette, living area, and dining, a King-size Extra Large bed, a private washroom, and a balcony." 
                },
                { 
                    title: "Deluxe Apartment", 
                    price: "80", 
                    bedrooms: 1, 
                    bathrooms: 1, 
                    sqft: 650, 
                    desc: "Fully Furnished kitchenette, living area, dining, executive beddings, private washroom, and more." 
                },
                { 
                    title: "Standard Room", 
                    price: "50", 
                    bedrooms: 1, 
                    bathrooms: 1, 
                    sqft: 400, 
                    desc: "Double Bed room and Single room options, with cooking area, Couch and private shower." 
                },
              ].map((unit, i) => (
                <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
                  <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                    {/* Placeholder gradient/color for now since no image */}
                    <div className={`w-full h-full bg-gradient-to-br ${i === 0 ? 'from-blue-50 to-slate-100' : i === 1 ? 'from-amber-50 to-slate-100' : 'from-green-50 to-slate-100'} group-hover:scale-110 transition-transform duration-700`} />
                    
                    <div className="absolute bottom-4 right-4 bg-primary text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                      ${unit.price}/night
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center space-x-1 mb-3 text-amber-500">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{unit.title}</h3>
                    
                    {/* Foldable Details Effect */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                        <div className="overflow-hidden">
                            <p className="text-slate-500 text-sm mb-4 leading-relaxed min-h-[60px] pt-2">{unit.desc}</p>
                            
                            {/* Common Amenities Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">TV</span>
                                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">Fast Internet</span>
                                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">Room Service</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-auto">
                      <div className="flex space-x-4 text-slate-600 text-xs font-semibold">
                        <span>{unit.bedrooms} Bed{unit.bedrooms > 1 ? 's' : ''}</span>
                        <span>•</span>
                        <span>{unit.bathrooms} Bath{unit.bathrooms > 1 ? 's' : ''}</span>
                        <span>•</span>
                        <span>{unit.sqft} sqft</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Amenities Section - REMOVED AS REQUESTED (Redundant with Everything You Need) */}
      {/* 
      <section id="amenities" className="py-24 bg-white">
        ...
      </section> 
      */}

      {/* Everything You Need Section (Consolidated Amenities) */}
      <section id="everything-you-need" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
              Comfort & Convenience
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Everything You Need</h2>
            <p className="text-lg text-slate-600">
              We provide a comprehensive range of amenities to ensure your stay
              is as seamless and enjoyable as possible.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {amenities.length > 0 ? (
              amenities.map((item: any, i: number) => {
                const IconComponent = iconMap[item.icon] || HelpCircle;
                return (
                  <div key={i} className="group flex flex-col items-center p-8 rounded-3xl bg-slate-50 border border-slate-100 text-center hover:shadow-lg hover:bg-white transition-all hover:-translate-y-1 overflow-hidden relative">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.name}</h3>
                    {item.description && (
                        <div className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden">
                            <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                        </div>
                    )}
                  </div>
                );
              })
            ) : (
              [
                { icon: Wifi, label: "100Mbps WiFi", desc: "High-speed fiber internet, perfect for streaming and remote work." },
                { icon: Tv, label: "Smart TV", desc: "4K Entertainment with Netflix, Football, YouTube, and international channels." },
                { icon: Shield, label: "CCTV Security", desc: "24/7 Surveillance, manned gate, and secure perimeter wall." },
                { icon: Car, label: "Ample Parking", desc: "Secure spaces for residents and guests within the compound." },
                { icon: Utensils, label: "Modern Kitchen", desc: "Fully equipped with gas cooker, microwave, fridge, and cookware." },
                { icon: Zap, label: "Backup Power", desc: "Stand-by generator and solar lighting ensuring 24/7 power." },
                { icon: Coffee, label: "Organic Cafe", desc: "Natural dining with fresh juices, healthy meals, and room service." },
                { icon: Heart, label: "Wellness Space", desc: "Nurturing environment with gardens and walking paths." },
              ].map((item, i) => (
                <div key={i} className="group flex flex-col items-center p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center hover:shadow-lg hover:bg-white transition-all hover:-translate-y-1 overflow-hidden relative">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.label}</h3>
                    <div className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden">
                        <p className="text-xs text-slate-500 leading-relaxed px-2">{item.desc}</p>
                    </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                Guest Experiences
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">What Our Guests Say</h2>
              <p className="text-lg text-slate-600">
                Don&apos;t just take our word for it. Here&apos;s what some of our
                wonderful guests have to say about their stay.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t: any, i: number) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full">
                  <div className="flex items-center space-x-1 mb-6 text-amber-500">
                    {[...Array(t.rating || 5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-slate-600 italic mb-8 flex-grow">&quot;{t.content}&quot;</p>
                  <div className="flex items-center space-x-4 pt-6 border-t border-slate-50">
                    <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden flex-shrink-0 relative">
                      {t.image?.url ? (
                        <Image
                          src={t.image.url}
                          alt={t.image.alt || t.author}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <User className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.author}</h4>
                      <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-20" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-white/5 -skew-x-12 -translate-x-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Book Your Stay?</h2>
              <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Personalized experiences await. Send us an inquiry and we&apos;ll help you
                plan your perfect getaway at NL Josephine&apos;s.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                <a
                  href={`tel:+${settings?.phone?.replace(/\s+/g, '') || '256772560696'}`}
                  className="group bg-white text-primary px-10 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center space-x-3 shadow-xl"
                >
                  <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Call Us Now</span>
                </a>
              </div>
            </div>
            <div className="max-w-xl mx-auto w-full">
              <BookingForm apartments={apartments} />
            </div>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
