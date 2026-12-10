# TD Automotive Website

**TD Automotive – Battery & Auto Parts | Maharagama, Sri Lanka**

A professional Next.js website for TD Automotive, built with:
- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **lucide-react** icons
- **react-hook-form + zod** validation

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

Before going live, update `src/config/site.ts` with real business details:

```ts
phone: "+94XXXXXXXXX",    // actual phone number
whatsapp: "+94XXXXXXXXX", // WhatsApp number (can be same)
email: "info@...",        // contact email
address: "...",           // street address
```

Also set the production URL in `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://www.tdautomotive.lk
```

## Project Structure

```
src/
  app/           # Next.js App Router pages
  components/
    layout/      # Header, Footer
    home/        # Homepage sections
    ui/          # Reusable UI components
  config/        # Site configuration
  data/          # Static data (batteries, categories)
  lib/           # Utilities (SEO, WhatsApp, utils)
  types/         # TypeScript types
```

## Production Build

```bash
npm run build
npm start
```
