import { ArrowRight, Star, Shield, Wifi, Tv, Coffee, Utensils, Waves, Car, HelpCircle, LucideIcon } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  Tv,
  Car,
  Coffee,
  Utensils,
  Waves,
  Shield,
  Star,
}

export default function Hero({ amenities = [], settings }: { amenities?: any[], settings?: any }) {
  const siteTitle = settings?.siteTitle || "NL Josephine's"
  const siteDescription = settings?.siteDescription || "Fully equipped urban living in the heart of Seguku. Experience a peaceful, healthy environment designed to nurture your body, mind, and spirit."
  const overlayOpacity = typeof settings?.heroBackgroundOverlayOpacity === 'number' ? settings.heroBackgroundOverlayOpacity : 55
  const overlayAlpha = Math.max(0, Math.min(1, overlayOpacity / 100))
  const overlayAlphaBottom = Math.max(0, Math.min(1, overlayAlpha + 0.1))
  const heroMedia = settings?.heroBackgroundImage
  const heroUrl = heroMedia?.sizes?.hero?.url || heroMedia?.url
  const heroAlt = heroMedia?.alt || `${siteTitle} resort view`

  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 overflow-hidden">
      {heroUrl ? (
        <Image
          src={heroUrl}
          alt={heroAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900" />
      )}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(13, 18, 15, ${overlayAlpha}) 0%, rgba(13, 18, 15, ${overlayAlpha}) 40%, rgba(13, 18, 15, ${overlayAlphaBottom}) 100%)`,
        }}
      />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-emerald-500/25 blur-[120px]" />
      <div className="absolute -bottom-52 -right-40 h-[620px] w-[620px] rounded-full bg-emerald-500/15 blur-[140px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-white/15 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Star className="w-4 h-4 fill-current" />
            <span>Luxury Meets Natural Living</span>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.55)] px-6 py-10 md:px-12 md:py-14">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Welcome to <span className="text-primary">{siteTitle}</span> Apartments
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-10 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000">
              {siteDescription}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000">
              <Link
                href="/apartments"
                className="group bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all flex items-center space-x-2 shadow-xl shadow-primary/30"
              >
                <span>Explore Apartments</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/#contact"
                className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/15 transition-all backdrop-blur-xl"
              >
                Book Your Stay
              </Link>
            </div>
          </div>
        </div>
        
        {/* Simple visual indicator for amenities */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-20 duration-1000">
          {amenities.length > 0 ? amenities.slice(0, 4).map((item, i) => {
            const IconComponent = iconMap[item.icon] || HelpCircle;
            return (
              <div key={i} className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.35)] border border-white/15 backdrop-blur-xl">
                <div className="w-12 h-12 bg-primary/15 text-primary rounded-xl flex items-center justify-center border border-primary/20">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-white/90">{item.name}</span>
              </div>
            );
          }) : (
            [
              { icon: Wifi, label: "Fast WiFi (100Mbps)" },
              { icon: Shield, label: "24/7 Security" },
              { icon: Car, label: "Ample Parking" },
              { icon: Utensils, label: "Fully Stocked Kitchen" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center space-y-3 p-6 rounded-2xl bg-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.35)] border border-white/15 backdrop-blur-xl">
                <div className="w-12 h-12 bg-primary/15 text-primary rounded-xl flex items-center justify-center border border-primary/20">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-white/90">{item.label}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
