import { Home, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'
import Link from 'next/link'

export default function Footer({ settings }: { settings?: any }) {
  const facebook = settings?.facebook || 'https://facebook.com'
  const instagram = settings?.instagram || 'https://instagram.com'
  const x = settings?.x || 'https://x.com'
  const youtube = settings?.youtube || 'https://youtube.com'
  const linkedin = settings?.linkedin || 'https://linkedin.com'

  const socialLinks = [
    { icon: Facebook, href: facebook, label: 'Facebook' },
    { icon: Instagram, href: instagram, label: 'Instagram' },
    { icon: (props: any) => (
      <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ), href: x, label: 'X' },
    { icon: Youtube, href: youtube, label: 'YouTube' },
    { icon: Linkedin, href: linkedin, label: 'LinkedIn' },
  ]

  const phone = settings?.phone || '0772560696'
  const emails = settings?.emails?.length > 0 ? settings.emails : [{ email: 'info@nljosephinespartment.com' }, { email: 'nljosephine2025@gmail.com' }]
  const address = settings?.address || 'Seguku, Entebbe Road, Uganda'
  const siteTitle = settings?.siteTitle || "NL Josephine's Apartments"
  const siteDescription = settings?.siteDescription || "Your home away from home in Seguku, Entebbe Road. We offer peaceful, healthy environments designed to nurture body, mind, and spirit through natural living and a warm, Christian-based community."

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 font-bold text-2xl text-white mb-6">
              <Home className="w-8 h-8 text-primary" />
              <span>{siteTitle}</span>
            </Link>
            <p className="text-slate-400 max-w-md leading-relaxed mb-8">
              {siteDescription}
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/apartments" className="hover:text-white transition-colors">Apartments</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/restaurant" className="hover:text-white transition-colors">Restaurant</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>{address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">{phone}</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col space-y-1">
                  {emails.map((e: any, idx: number) => (
                    <a key={idx} href={`mailto:${e.email}`} className="hover:text-white transition-colors break-all">{e.email}</a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteTitle}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
