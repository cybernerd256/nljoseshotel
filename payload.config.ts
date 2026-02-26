import { sqliteAdapter } from '@payloadcms/db-sqlite'
// Payload config
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import sharp from 'sharp'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Apartments } from './collections/Apartments'
import { Amenities } from './collections/Amenities'
import { Inquiries } from './collections/Inquiries'
import { Categories } from './collections/Categories'
import { Posts } from './collections/Posts'
import { Gallery } from './collections/Gallery'
import { MenuItems } from './collections/MenuItems'
import { Testimonials } from './collections/Testimonials'
import { Settings } from './globals/Settings'
import { HomePage } from './globals/HomePage'
import { TermsPage } from './globals/TermsPage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " — NL Josephine's Admin",
      description: "Admin dashboard for NL Josephine's Apartments — manage apartments, bookings, content, and more.",
      icons: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          url: '/favicon.ico',
        },
      ],
    },
    components: {
      graphics: {
        Logo: '/components/Payload/Logo.tsx#Logo',
        Icon: '/components/Payload/Icon.tsx#Icon',
      },
      views: {
        dashboard: {
          Component: '/components/Payload/Dashboard.tsx#Dashboard',
        },
      },
    },
    avatar: 'gravatar',
  },
  collections: [
    Users,
    Media,
    Apartments,
    Amenities,
    Inquiries,
    Categories,
    Posts,
    Gallery,
    MenuItems,
    Testimonials,
  ],
  globals: [Settings, HomePage, TermsPage],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [...defaultFeatures],
  }),
  sharp,
  secret: process.env.PAYLOAD_SECRET || (() => { throw new Error('PAYLOAD_SECRET environment variable is required') })(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./payload.db',
    },
  }),
})
