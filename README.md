# NL Josephine's Apartments

A modern property rental website for **NL Josephine's Apartments** in Seguku, Entebbe Road, Uganda. Built with Next.js 15, Payload CMS 3, and Tailwind CSS 4.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | Frontend framework with server components |
| **Payload CMS 3** | Headless CMS with auto-generated admin dashboard |
| **SQLite** | Zero-config database |
| **Tailwind CSS 4** | Utility-first styling |
| **shadcn/ui** | UI component library |
| **Lexical** | Rich text editor (Payload integration) |
| **Sharp** | Image optimization |

## Features

- 🏠 **Apartment Listings** — Browse, filter, and view detailed apartment pages
- 🍽️ **Restaurant Menu** — Organized by meal category with organic labels
- 📸 **Photo Gallery** — Filterable by category with hover effects
- 📝 **Blog** — Rich text articles with featured images
- ⭐ **Testimonials** — Guest reviews with star ratings
- 📱 **WhatsApp Integration** — Floating chat button for instant contact
- 📊 **Inquiry Management** — Track booking requests with status workflow
- 🎨 **Admin Dashboard** — Full CRUD for all content at `/admin`

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd nl-josephine-apartments
npm install
```

### 2. Environment Variables

Create a `.env` file in the project root:

```env
PAYLOAD_SECRET=your-strong-random-secret-here
DATABASE_URI=file:./payload.db
```

> ⚠️ `PAYLOAD_SECRET` is **required** — the app will not start without it. Generate a strong secret using `openssl rand -hex 32` or similar.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the website.  
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the admin dashboard.

### 4. Create Admin User

On first visit to `/admin`, Payload will prompt you to create your first admin user.

## Admin Dashboard

The admin panel at `/admin` provides full CRUD management for all site content:

### Sidebar Groups

| Group | Collections |
|---|---|
| **Property** | Apartments, Amenities |
| **Content** | Blog Posts, Gallery, Categories, Testimonials |
| **Restaurant** | Menu Items |
| **System** | Users, Media, Inquiries, Settings |
| **Pages** | Home Page, Terms & Conditions |

### Content Management

- **Text**: Edit all text content via rich text editor or text fields
- **Images**: Upload, crop, and auto-resize images (thumbnail, card, hero sizes)
- **Videos**: Upload MP4/WebM videos via the Media library
- **Documents**: Upload PDF brochures and menus

### Workflow

- **Draft/Published**: Apartments, Posts, and Gallery items support status workflows
- **Inquiry Tracking**: Guest inquiries flow through `New → In Progress → Completed`

## Project Structure

```
├── app/
│   ├── (payload)/          # Payload admin UI
│   ├── apartments/         # Listings + detail pages
│   ├── blog/               # Blog listing + detail pages
│   ├── gallery/            # Photo gallery
│   ├── restaurant/         # Restaurant menu
│   ├── terms/              # Terms & conditions
│   ├── api/                # API routes
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── not-found.tsx       # Custom 404
├── collections/            # Payload collection configs
├── globals/                # Payload global configs
├── components/             # React components
├── lib/                    # Utilities
├── public/                 # Static assets
└── payload.config.ts       # Payload CMS configuration
```

## Deployment

### Vercel (Recommended)

```bash
npm run build
```

Deploy via [Vercel](https://vercel.com) with these environment variables:
- `PAYLOAD_SECRET` — Your secret key
- `DATABASE_URI` — Your database connection string

### Other Platforms

The app runs on any Node.js hosting platform that supports Next.js.

## License

Private — All rights reserved.
