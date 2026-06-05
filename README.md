# ร้านจักรเพชรนคร Landing Page

Production-ready landing page built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui-style reusable components.

## Run

```bash
npm install
npm run dev
npm run build
```

## Configure

Copy `.env.example` to `.env.local` and update:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_LINE_OA_URL`
- `NEXT_PUBLIC_SHOP_PHONE`
- `NEXT_PUBLIC_GOOGLE_MAPS_URL`

The floating Line OA button is configured in `src/config/site.ts` and rendered by `src/components/site/floating-line-button.tsx`.

## Deploy

Recommended deployment target: Vercel.

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Set environment variables from `.env.example`.
4. Build command: `npm run build`.
5. Output is handled automatically by Next.js.

Before production, replace `NEXT_PUBLIC_SITE_URL` with the real domain.

## Component Hierarchy

- `src/app/page.tsx`
- `src/components/site/header.tsx`
- `src/components/sections/hero-section.tsx`
- `src/components/sections/about-section.tsx`
- `src/components/sections/products-section.tsx`
- `src/components/sections/brands-section.tsx`
- `src/components/sections/delivery-section.tsx`
- `src/components/sections/reviews-section.tsx`
- `src/components/sections/warranty-section.tsx`
- `src/components/sections/contact-section.tsx`
- `src/components/site/floating-line-button.tsx`
- `src/components/ui/*`

## UX And CRO Notes

- Primary conversion route is Line OA across hero, product, contact, and floating CTA.
- Sticky header keeps navigation and LINE access visible.
- Trust signals appear before the final contact section: location, warranty, reviews, brands, and service proof.
- Mobile-first spacing and single-column stacking keep CTAs easy to tap.

## SEO Notes

- Metadata lives in `src/app/layout.tsx`.
- `src/app/sitemap.ts` generates `sitemap.xml`.
- `src/app/robots.ts` generates `robots.txt`.
- `src/components/site/local-business-json-ld.tsx` provides LocalBusiness structured data.
- Thai keyword targeting covers sewing machines, repairs, industrial machines, used machines, and Khon Kaen.
- Semantic sections and descriptive image alt text are included.

## Assets

Selected and optimized production images are under `public/images/`:

- `optimized/hero/`
- `optimized/delivery/`
- `optimized/repair/`
- `optimized/reviews/`
- `optimized/storefront/`
- `shop/brands/`
- `shop/logo/`
