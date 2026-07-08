# Business Landing Page

A modern, responsive landing page for a custom software development studio. Built with React and Tailwind CSS, it showcases services, portfolio work, process, tech stack, testimonials, and a contact form — with full light/dark theme support.

## Features

- **Single-page layout** — Hero, Services, Why Choose Us, Portfolio, Process, Tech Stack, Testimonials, FAQ, and Contact sections
- **Dark & light themes** — Toggle with preference saved to `localStorage`
- **Responsive design** — Mobile-first layout with a collapsible navigation menu
- **Scroll animations** — Intersection Observer–based reveal effects via custom hooks
- **Floating actions** — WhatsApp shortcut and back-to-top button
- **Contact form** — Client-side form with budget selection (currently simulates submission)
- **SEO-ready** — Meta tags and Open Graph fields in `index.html`

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 |
| Language | TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Linting | ESLint 9 |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Development

Start the local dev server with hot reload:

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Other Scripts

| Command | Description |
|---------|-------------|
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript type checking without emitting files |

## Project Structure

```
├── index.html              # HTML shell, meta tags, fonts
├── src/
│   ├── main.tsx            # App entry point
│   ├── App.tsx             # Root layout and section composition
│   ├── index.css           # Global styles and Tailwind directives
│   ├── contexts/
│   │   └── ThemeContext.tsx    # Dark/light theme provider
│   ├── hooks/
│   │   └── useScrollReveal.ts  # Scroll-triggered visibility hooks
│   └── components/
│       ├── Header.tsx          # Navigation and theme toggle
│       ├── Hero.tsx            # Hero section and CTAs
│       ├── Services.tsx        # Service offerings grid
│       ├── WhyChooseUs.tsx     # Value propositions
│       ├── Portfolio.tsx       # Project showcase
│       ├── Process.tsx         # Development workflow
│       ├── TechStack.tsx       # Technologies used
│       ├── Testimonials.tsx    # Client reviews
│       ├── FAQ.tsx             # Frequently asked questions
│       ├── Contact.tsx         # Contact form and methods
│       ├── Footer.tsx          # Footer links and copyright
│       └── FloatingButtons.tsx   # WhatsApp and scroll-to-top
├── tailwind.config.js      # Tailwind theme, colors, animations
├── vite.config.ts          # Vite configuration
└── package.json
```

## Customization

### Branding

Replace the placeholder **"Your Studio Name"** in these files:

- `src/components/Header.tsx`
- `src/components/Hero.tsx`
- `src/components/Contact.tsx`
- `src/components/Footer.tsx`
- `index.html` (page title and meta tags)

### Contact Details

Update phone, email, LinkedIn, and WhatsApp links in:

- `src/components/Contact.tsx` — `contactMethods` array
- `src/components/FloatingButtons.tsx` — WhatsApp `href`
- `src/components/Footer.tsx` — social and contact links

### Colors & Typography

Primary and dark color palettes are defined in `tailwind.config.js`. The site uses the [Inter](https://fonts.google.com/specimen/Inter) font, loaded in `index.html`.

### Contact Form Backend

The contact form currently simulates a submission with a short delay. To connect a real backend:

1. Wire up `@supabase/supabase-js` (already listed as a dependency) or another service
2. Replace the simulated submit logic in `src/components/Contact.tsx` (`handleSubmit`)

Example with environment variables:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Deployment

This is a static Vite app. Build with `npm run build` and deploy the `dist/` folder to any static host, such as:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [Cloudflare Pages](https://pages.cloudflare.com/)

## License

Private project — all rights reserved.
