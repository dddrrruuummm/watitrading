# WATI Trading

An English-language Next.js site for an electronics wholesaler and retailer in Singapore. The home, products, wholesale services, about, contact, privacy policy and terms routes are generated at build time.

## Development

Use Node.js 22 or later and npm. From this folder, run the following commands.

```sh
npm ci
npm run dev
```

The development server binds to the local machine. The default URL is http://127.0.0.1:3000. A different port can be selected with `npm run dev -- --port 3149`.

## Production

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

For Vercel, import the folder containing package.json as the project root and select Next.js with the standard build settings. Set watitradingllc.com as the primary domain after verifying control of the domain and confirming DNS. The local project makes no changes to hosting or mail routing.

## Editing

- lib/site.ts holds company details, product names, order hints, search synonyms, categories and navigation.
- app/page.tsx contains the homepage index and highlights. components/product-cover.tsx lists the four cover photos. Check each crop and caption at desktop and phone widths when changing photos. components/range-symbol.tsx holds the four custom product symbols.
- public/images contains optimized WebP files. public/share.jpg is the social preview. docs/IMAGES.md records the photographer, source and licensing for every photo.
- app/icon.svg, public/mark.svg and components/ui/elements.tsx contain the identity assets.
- lib/seo.ts, app/layout.tsx, app/sitemap.ts and app/robots.ts control metadata, the organization record, sitemap and crawl rules.
- app/products/catalog.tsx and app/catalog.css define the product sheet. components/quote-selection.tsx keeps selected items in memory across pages until a refresh. The quote URL includes only approved product names and an optional retail flag.
- Components for the quote workflow use the sales email passed from lib/site.ts. The form assembles a draft locally, with copy and text download options. The customer must send the message in their email application.
- About and Contact display the fallback number in lib/site.ts in both development and production. Set COMPANY_PHONE to the assigned business number with country code and rebuild to replace it, enable tap-to-call and update the organization record. Optional COMPANY_WHATSAPP activates a separate chat link.

## Before public launch

Verify that sales mail reaches the designated inbox. Confirm the illustrated product types, public registration details, privacy text and order terms. Replace examples when supplier-approved imagery is available. See PRODUCT.md for the scope of company evidence and DESIGN.md for the visual system.
