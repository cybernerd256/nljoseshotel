import { getPayload } from 'payload'
import config from '@/payload.config'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ShieldCheck, Scale, FileText, CheckCircle2 } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Terms & Conditions | NL Josephine's Apartments",
  description: "Read our terms and conditions for booking and staying at NL Josephine's Apartments.",
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function TermsPage() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'settings' })

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <header className="pt-32 pb-16 bg-white border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4 fill-current" />
            <span>Updated: February 2026</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">Terms & Conditions</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Please read these terms and conditions carefully before using our services.
          </p>
        </div>
      </header>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-slate prose-lg max-w-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary/20 transition-all">
                <div className="w-12 h-12 bg-white text-primary rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Booking Policy</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  All bookings are subject to availability and confirmation. A deposit may be required to secure your reservation.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary/20 transition-all">
                <div className="w-12 h-12 bg-white text-primary rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Cancellation Policy</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Cancellations made less than 48 hours before arrival may be subject to a cancellation fee equivalent to one night&apos;s stay.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-8 border-b pb-4">General Terms</h2>
            <div className="space-y-8">
              {[
                { title: "Check-in & Check-out", content: "Standard check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-in or late check-out is subject to availability." },
                { title: "Guest Conduct", content: "Guests are expected to behave in a manner that is respectful to other residents and staff. We maintain a family-friendly, Christian-based environment." },
                { title: "Property Damage", content: "Guests are liable for any damage caused to the apartment or property during their stay." },
                { title: "Liability", content: "NL Josephine's Apartments is not responsible for any loss, theft, or damage to personal belongings during your stay." },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6 group">
                  <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-primary group-hover:text-white transition-all">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed italic">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer settings={settings} />
    </main>
  )
}
