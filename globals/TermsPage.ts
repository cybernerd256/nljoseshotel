import type { GlobalConfig } from 'payload'
import { isAdminOrEditor } from '../lib/access'

export const TermsPage: GlobalConfig = {
    slug: 'terms-page',
    label: 'Terms & Conditions',
    admin: {
        group: 'Pages',
    },
    access: {
        read: () => true,
        update: isAdminOrEditor,
    },
    fields: [
        {
            name: 'lastUpdated',
            type: 'date',
            required: true,
            defaultValue: '2026-02-25T00:00:00.000Z',
        },
        {
            name: 'intro',
            type: 'textarea',
            required: true,
            defaultValue: 'Please read these terms and conditions carefully before using our services.',
        },
        {
            name: 'policies',
            type: 'array',
            label: 'Policy Highlights',
            admin: {
                description: 'Key policies displayed as cards at the top',
            },
            defaultValue: [
                { title: 'Booking Policy', content: 'All bookings are subject to availability and confirmation. A deposit may be required to secure your reservation.' },
                { title: 'Cancellation Policy', content: 'Cancellations made less than 48 hours before arrival may be subject to a cancellation fee equivalent to one night\'s stay.' },
            ],
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'content',
                    type: 'textarea',
                    required: true,
                },
            ],
        },
        {
            name: 'generalTerms',
            type: 'array',
            label: 'General Terms',
            defaultValue: [
                { title: 'Check-in & Check-out', content: 'Standard check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-in or late check-out is subject to availability.' },
                { title: 'Guest Conduct', content: 'Guests are expected to behave in a manner that is respectful to other residents and staff. We maintain a family-friendly, Christian-based environment.' },
                { title: 'Property Damage', content: 'Guests are liable for any damage caused to the apartment or property during their stay.' },
                { title: 'Liability', content: "NL Josephine's Apartments is not responsible for any loss, theft, or damage to personal belongings during your stay." },
            ],
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'content',
                    type: 'textarea',
                    required: true,
                },
            ],
        },
    ],
}
