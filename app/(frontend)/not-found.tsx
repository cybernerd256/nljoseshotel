import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
    return (
        <main className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="text-center px-4 max-w-lg">
                <div className="w-24 h-24 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8">
                    <Home className="w-12 h-12" />
                </div>
                <h1 className="text-7xl font-bold text-slate-900 mb-4">404</h1>
                <h2 className="text-2xl font-bold text-slate-700 mb-4">Page Not Found</h2>
                <p className="text-slate-500 mb-10 leading-relaxed">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    Let us help you find your way back.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="group bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all flex items-center space-x-2 shadow-xl shadow-primary/20"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Home</span>
                    </Link>
                    <Link
                        href="/apartments"
                        className="bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
                    >
                        View Apartments
                    </Link>
                </div>
            </div>
        </main>
    )
}
