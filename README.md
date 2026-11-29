# LOUDER — Heavyweight Hoodies

**Web Assignment 3 — Next.js Frontend**

<img width="1920" height="957" alt="image" src="https://github.com/user-attachments/assets/93bfa9b3-ba5b-4bbb-ae28-9c5c4acb3920" />


| | |
|---|---|
| **Group number** | 36 |
| **Topic number & title** | Clothing Store |
| **Repository** | [<!-- https://github.com/<user>/louder-store -->](https://github.com/0x00ctrl/Web-assignment3) |
| **Video** | <!-- Google Drive / YouTube link --> |
| **Live site (Vercel)** | https://louder-store.vercel.app |

## Team members

| Name | Roll number |
|---|---|
| Abrar | 23i2087 |
| Rafay | 23i2008 |
| Hamza | 23i2111 |

## What the app is

LOUDER is a streetwear storefront for heavyweight hoodies and Gen-Z basics, built with Next.js App Router, TypeScript and Tailwind CSS. Shoppers can browse the collection, filter it by category, open a product page with size selection and details, and add pieces to a persistent bag. A demo checkout form validates the order, shows a live order summary and confirms without taking payment.

The design uses a strict three-colour palette (ink `#111110`, chalk `#f2f1ed`, signal red `#e4322a`), Anton for display type and Archivo for body copy, with photography from Pexels.

## How to run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build:

```bash
npm run build
npm run start
```

No environment variables or external services are required — the store's catalogue is local data and the cart is stored in `localStorage`.

## Routes

| Route | What it shows |
|---|---|
| `/` | Home page: full-bleed hero, red announcement ticker, "New in" product grid, brand statement band, lookbook strip and newsletter signup. |
| `/shop` | Listing page with the full catalogue (9 products). Server-rendered category filters (`?category=hoodie`, `crewneck`, `set`, `tee`) with an "All" option, plus a skeleton `loading.tsx` state. |
| `/product/[slug]` | Dynamic detail page: gallery, price, colour, size picker, add-to-bag, accordions for details/shipping/returns, and related products. Unknown slugs call `notFound()` and render the custom 404 page. |
| `/lookbook` | Editorial page: asymmetric photo grid of the latest drop shot around Los Angeles. |
| `/checkout` | Cart review plus a controlled checkout form (contact + shipping) with inline validation, live order summary, and a demo confirmation screen. |
| `not-found` | Global 404 page with links back to the shop and home. |

## Contribution table

The work was split by area, with every member building features rather than only documentation.

| Area | Pages / components | Built by |
|---|---|---|
| Layout & shell | `app/layout.tsx` (fonts, metadata), `components/Header.tsx`, `components/Footer.tsx`, `components/Marquee.tsx`, `app/globals.css` design tokens | Abrar (23i2087) |
| Home & editorial | `app/page.tsx`, `app/lookbook/page.tsx`, `app/not-found.tsx` | Abrar (23i2087) |
| Listing & filtering | `app/shop/page.tsx`, `app/shop/loading.tsx`, `components/ProductCard.tsx`, `components/ProductGrid.tsx`, `lib/products.ts` | Rafay (23i2008) |
| Product detail | `app/product/[slug]/page.tsx` (dynamic route, `generateStaticParams`, `notFound()`), gallery and size picker | Rafay (23i2008) |
| Form & validation | `app/checkout/page.tsx`, `components/CheckoutForm.tsx` (controlled inputs, per-field error messages, order summary, confirmation) | Hamza (23i2111) |
| Stateful feature | `components/CartProvider.tsx` (bag store persisted to `localStorage`), `components/CartDrawer.tsx`, `components/AddToCart.tsx` | Hamza (23i2111) |
| Shared extras | `components/NewsletterForm.tsx` (client-side email validation), responsive QA at 375 / 768 / 1280 px | All three |

### Notes for the walkthrough

- **Server vs client components.** Display-only pages (`/`, `/shop`, `/lookbook`, `/product/[slug]`, `/checkout`'s shell) are Server Components. Client Components exist only where browser state is needed: `CartProvider` (cart store), `CartDrawer` (open/close, `inert` when closed), `AddToCart` (selected size + added feedback), `Header` (scroll state and bag count), `CheckoutForm` (controlled fields and validation), `NewsletterForm` (email state).
- **Dynamic route.** `/product/[slug]` reads the slug from `params`, looks the record up in `lib/products.ts`, and calls `notFound()` when no product matches, so the route returns HTTP 404 with the custom 404 page.
- **Reuse.** `ProductCard` and `ProductGrid` are reused on the home, shop and product pages with different props; `Marquee` accepts custom items.
- **Filters.** Category filtering is done in the server page from `searchParams`, so filtered views are shareable URLs and need no client JavaScript.

## AI tools used

- **Deepseek** — used for drafting component and page code, generating the README, and running build/lint checks. All code was reviewed and is understood by the team; the design direction, content, and work split were decided by the members.
- **Image sourcing** — product and editorial photos are from [Pexels](https://www.pexels.com) (free to use). Images were cropped and resized locally with Python (Pillow); no AI-generated imagery is used.
