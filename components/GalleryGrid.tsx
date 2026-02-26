'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Maximize2 } from 'lucide-react'

interface GalleryGridProps {
    items: any[]
    categories: any[]
}

export default function GalleryGrid({ items, categories }: GalleryGridProps) {
    const [activeCategory, setActiveCategory] = useState<string | null>(null)

    const filteredItems = activeCategory
        ? items.filter((item: any) => {
            const catId = typeof item.category === 'object' ? item.category?.id : item.category
            return catId === activeCategory
        })
        : items

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                    <button
                        onClick={() => setActiveCategory(null)}
                        className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${activeCategory === null
                                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                : 'bg-white text-slate-600 border hover:border-primary/20 hover:text-primary'
                            }`}
                    >
                        All
                    </button>
                    {categories.map((cat: any) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${activeCategory === cat.id
                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-white text-slate-600 border hover:border-primary/20 hover:text-primary'
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item: any) => (
                            <div key={item.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-xl transition-all aspect-square cursor-pointer">
                                {item.image?.url && (
                                    <Image
                                        src={item.image.url}
                                        alt={item.image.alt || item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                                    <p className="text-primary font-bold text-xs mb-2 uppercase tracking-wider">
                                        {typeof item.category === 'object' ? item.category?.name : ''}
                                    </p>
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    {item.description && <p className="text-white/80 text-sm line-clamp-2">{item.description}</p>}
                                    <div className="absolute top-8 right-8 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                                        <Maximize2 className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-slate-500">
                                {items.length > 0 ? 'No items in this category.' : 'Gallery is empty. Check back soon!'}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
