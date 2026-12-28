# VOLTIX

VOLTIX is a demo storefront that lists real prebuilt gaming PCs sold on Newegg, Amazon, and Walmart, from 1080p starters to 4K builds.

**Live site:** https://juk3p.github.io/VOLTIX/

## About the site

- One static page: HTML, CSS, and plain JavaScript. No build step.
- 12 real prebuilt gaming PCs, 4 from each store: Newegg, Amazon, and Walmart.
- Prices, "was" prices, stock, and photos were checked on December 21, 2026. Each build links to its store listing.
- Each build card, build detail, and top deal uses a product photo from the store's own listing image. Eight listing photos are saved in `images/products/`; four Newegg photos load from Newegg's image server. See [CREDITS.md](CREDITS.md).
- The hero and setup-inspiration photos are real editorial photographs from Pexels, not AI images and not photos of a specific listed build.
- Filter by resolution (1080p, 1440p, 4K) and by store, search, sort, open build details, and use a cart saved in the browser.
- "Next-gen tech atelier" design system: cloud-white base, ink navy, cobalt-to-violet accent, amber highlights, Sora and DM Sans type, with JetBrains Mono for spec labels.
- Original VOLTIX emblem, wordmark, and favicon (`logo.svg`, `favicon.svg`).

## Demo limits

This is not a real store. VOLTIX does not sell, ship, or service PCs, and it is not affiliated with Newegg, Amazon, or Walmart. Checkout is not connected to a payment service, so no order is placed and no payment is taken. To buy a PC, open its build details and click "View at store" to go to the real listing. Prices and stock can change at any time; the price on the store listing applies. Product names, brands, and logos belong to their owners.

## Files

- `index.html` — page markup
- `style.css` — styles
- `script.js` — build data and all interactions
- `images/hero-gaming-setup.jpg` — real hero photo (Pexels, Atahan Demir)
- `images/editorial-setup.jpg` — real setup-inspiration photo (Pexels, Ron Lach)
- `images/products/` — eight local listing photos
- `logo.svg` — VOLTIX logo (emblem and wordmark)
- `favicon.svg` — site icon (emblem only)
- `CREDITS.md` — photo and image credits
