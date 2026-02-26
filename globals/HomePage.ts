import type { GlobalConfig } from 'payload'
import { isAdminOrEditor } from '../lib/access'

export const HomePage: GlobalConfig = {
    slug: 'home-page',
    label: 'Home Page',
    admin: {
        group: 'Pages',
    },
    access: {
        read: () => true,
        update: isAdminOrEditor,
    },
    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Hero Section',
                    fields: [
                        {
                            name: 'heroTagline',
                            type: 'text',
                            required: true,
                            defaultValue: 'Luxury Meets Natural Living',
                            admin: {
                                description: 'Short tagline shown above the main heading',
                            },
                        },
                        {
                            name: 'heroTitle',
                            type: 'text',
                            required: true,
                            defaultValue: "NL Josephine's",
                            admin: {
                                description: 'The highlighted brand name in the hero heading',
                            },
                        },
                        {
                            name: 'heroDescription',
                            type: 'textarea',
                            required: true,
                            defaultValue: 'Fully equipped urban living in the heart of Seguku. Experience a peaceful, healthy environment designed to nurture your body, mind, and spirit.',
                        },
                    ],
                },
                {
                    label: 'About Section',
                    fields: [
                        {
                            name: 'aboutLabel',
                            type: 'text',
                            defaultValue: 'Our Story',
                        },
                        {
                            name: 'aboutTitle',
                            type: 'text',
                            required: true,
                            defaultValue: 'Your Peaceful Sanctuary Along Entebbe Road',
                        },
                        {
                            name: 'aboutDescription',
                            type: 'textarea',
                            required: true,
                            defaultValue: "Welcome to NL Josephine's Apartments — your home away from home in Seguku. We embrace the values of natural living, offering you and your family a peaceful, healthy environment designed to nurture body, mind, and spirit.",
                        },
                        {
                            name: 'aboutQuote',
                            type: 'text',
                            defaultValue: 'Experience the perfect blend of comfort, faith, and natural harmony in our warm, Christian-based community.',
                        },
                        {
                            name: 'aboutImage',
                            type: 'upload',
                            relationTo: 'media',
                            admin: {
                                description: 'Image displayed in the About section',
                            },
                        },
                        {
                            name: 'aboutFeatures',
                            type: 'array',
                            label: 'Features List',
                            defaultValue: [
                                { feature: 'Fully furnished units' },
                                { feature: '24/7 Security' },
                                { feature: 'Organic dining options' },
                                { feature: 'Christian-based community' },
                            ],
                            fields: [
                                {
                                    name: 'feature',
                                    type: 'text',
                                    required: true,
                                },
                            ],
                        },
                    ],
                },
                {
                    label: 'CTA Section',
                    fields: [
                        {
                            name: 'ctaTitle',
                            type: 'text',
                            required: true,
                            defaultValue: 'Ready to Book Your Stay?',
                        },
                        {
                            name: 'ctaDescription',
                            type: 'textarea',
                            required: true,
                            defaultValue: "Personalized experiences await. Send us an inquiry and we'll help you plan your perfect getaway at NL Josephine's.",
                        },
                    ],
                },
            ],
        },
    ],
}
