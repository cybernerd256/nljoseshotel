import type { GlobalConfig } from 'payload'
import { isAdmin } from '../lib/access'

export const Settings: GlobalConfig = {
  slug: 'settings',
  admin: {
    group: 'System',
    description: 'Manage site-wide settings, contact information, and social media links',
  },
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      required: true,
      defaultValue: "NL Josephine's Apartments",
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      required: true,
      defaultValue: "Experience peaceful, healthy living at NL Josephine's Apartments in Seguku, Entebbe Road.",
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Homepage',
          fields: [
            {
              name: 'heroBackgroundImage',
              label: 'Hero Background Image',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'heroBackgroundOverlayOpacity',
              label: 'Hero Background Overlay Opacity',
              type: 'number',
              min: 0,
              max: 100,
              defaultValue: 55,
            },
          ],
        },
        {
          label: 'Contact Information',
          fields: [
            {
              name: 'phone',
              type: 'text',
              required: true,
              defaultValue: '0772560696',
            },
            {
              name: 'emails',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  required: true,
                },
              ],
            },
            {
              name: 'address',
              type: 'textarea',
              required: true,
              defaultValue: 'Seguku, Entebbe Road, Uganda',
            },
          ],
        },
        {
          label: 'Social Media',
          fields: [
            {
              name: 'facebook',
              type: 'text',
              admin: { placeholder: 'https://facebook.com/...' },
            },
            {
              name: 'instagram',
              type: 'text',
              admin: { placeholder: 'https://instagram.com/...' },
            },
            {
              name: 'x',
              type: 'text',
              label: 'X (Twitter)',
              admin: { placeholder: 'https://x.com/...' },
            },
            {
              name: 'youtube',
              type: 'text',
              admin: { placeholder: 'https://youtube.com/...' },
            },
            {
              name: 'linkedin',
              type: 'text',
              admin: { placeholder: 'https://linkedin.com/...' },
            },
            {
              name: 'whatsapp',
              type: 'text',
              label: 'WhatsApp Number',
              defaultValue: '256772560696',
              admin: { description: 'Include country code without +' },
            },
          ],
        },
      ],
    },
  ],
}
