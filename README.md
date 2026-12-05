# O'Burger

O'Burger: le site de commande du fast-food O'Burger à Cotonou (Bénin). La page
d'accueil ouvre sur un hero charcoal avec un burger flottant, puis des cartes
promo, les top picks, le mur des catégories, des offres flash avec compte à
rebours, comment ça marche et les avis. Derrière, un vrai parcours de commande :

**Tous les prix sont en FCFA** (`money()` dans `src/shared/pricing.ts`, format
`fr-FR`) : TVA 18 %, livraison 1 000 FCFA offerte dès 15 000 FCFA de panier,
pourboires 0 / 500 / 1 000 / 1 500 FCFA.

Les visuels viennent d'Unsplash et sont chargés depuis Unsplash (hotlink) ; les
crédits photographes sont affichés en pied de page (`PHOTO_CREDITS` dans
`src/data.ts`).

- **Menu** (`/menu`): search, category and dietary filters, saved dishes and
  sorting. Filters live in the URL, so a reload or a shared link keeps them.
- **Dish pages** (`/menu/:slug`): sizes, extras, kitchen notes and quantity,
  with the price updating as you build the dish.
- **Cart drawer**: quantities, removal and a free-delivery meter. The cart is
  kept in the browser (`localStorage`).
- **Checkout** (`/checkout`): livraison ou retrait, coordonnées, adresse,
  heure, paiement, pourboire et codes promo. L'API valide et calcule la
  commande ; la démo n'encaisse rien et n'envoie jamais de données de carte.
- **Order tracking** (`/orders/:reference`): the order moves through placed,
  preparing, packed, on the way and delivered over about three minutes, with
  an illustrated route map. **My orders** (`/orders`) lists past orders with
  one-tap reorder.
- **Offers** (`/offers`), **Reviews** (`/reviews`, with a review form),
  **About** (`/about`, with a contact form), a 404 page and a live style guide
  at [`/styleguide`](http://localhost:5308/styleguide), also linked in the footer.

## Run it

```sh
npm install
npm run dev          # http://localhost:5308 (Vite + le Worker dans workerd)
npm run build        # dist/client (assets) + dist/food_ordering/index.js (Worker)
npm run build:vercel # dist/ (page statique) ; l'API est api/index.ts
npm run typecheck
```

## Deploy

- **Vercel**: the repo builds with `vite.config.vercel.ts` (plain Vite, no
  Cloudflare plugin) into `dist/`, and `api/index.ts` serves the same routes as
  a Node function. `vercel.json` holds the build settings and the SPA fallback.
- **Cloudflare Workers / Sites**: `wrangler.jsonc` + `deploy.json` serve
  `src/worker/index.ts` (shared API + static assets) over `dist/client`.

Both hosts share one API definition in `src/server/api.ts`.

## Edit it

- **`src/data.ts` holds every string, price and dish.** Start there.
  - `SITE`: name, contact details, hours, delivery fee, free-delivery
    threshold, service fee and tax rates.
  - `CATEGORIES` and `MENU`: the dishes, with sizes and extras.
  - `FLASH_DEALS`: percent off per dish. Deal prices apply everywhere the dish
    appears, and each timer restarts on its cycle so the demo always has one running.
  - `PROMO_CODES`: `PREMIER` (20 % dès 5 000 FCFA), `LIVRAISON` (livraison
    offerte dès 8 000 FCFA) et `FESTIN` (2 000 FCFA dès 20 000 FCFA).
  - `HERO`, `PROMOS`, `TOP_PICKS`, `STEPS`, `STATS`, `REVIEWS`, `ABOUT`, `NAV`, `FOOTER`.
- **Photos all go through one constant, `PHOTOS`, in `src/data.ts`.** They are
  Unsplash URLs (built by the `unsplash()` helper, which keeps the `ixid`) and
  each entry carries its photographer credit; `PHOTO_CREDITS` feeds the footer.
  The customer avatars are SVG in `public/images/people/`. To use your own
  photography, point an entry's `src` at a file in `public/images/` or a URL and
  update its `alt` and `credit`.
- **Pricing** is in `src/shared/pricing.ts` and **validation** in
  `src/shared/validation.ts`. Both are shared by the page and the Worker, so
  what the page shows is what the server charges.
- **Pages** are in `src/pages/`, routes in `src/App.tsx` (react-router).
  Components live in `src/components/`; the cart, saved dishes and orders
  store is `src/lib/store.tsx`.

### API routes (`src/server/api.ts`, served by `src/worker/index.ts` and `api/index.ts`)

| Route | Does | Returns |
| --- | --- | --- |
| `GET /api/health` | Health check | `200 { ok: true }` |
| `GET /api/menu` | Dishes with live prices | `200` |
| `POST /api/promo` | Checks a code against a cart | `200` with the discount, `422` with the reason |
| `POST /api/orders` | Validates and prices an order | `201` with a reference and the server's quote, `422` with `fieldErrors` |
| `POST /api/reviews`, `/api/contact`, `/api/subscribe` | Form submissions | `201`, or `422` with `fieldErrors` |

A body that is not a JSON object returns `400`; any other `/api/*` path
returns a JSON `404`. Nothing is stored. To take real orders, create a Stripe
Checkout session in `POST /api/orders` (secret via the host's env) and write
orders to a database; connect the forms to email the same way.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `forest`, `forest-2`, `leaf`, `leaf-2`, `sun`, `sun-2`, `sun-soft`, `lime`, `lime-soft`, `tomato` (fills and display type), `tomato-ink` (small red text), `paper`, `card`, `card-2`, `line`, `line-strong`, `ink`, `muted`, `faint` (decoration only), `on-forest-muted`, `scrim` |
| Type | Outfit from Google Fonts (`index.html`), 400 to 800 |
| Radius | `xs` 10, `sm` 14, `md` 20, `lg` 28, `xl` 40 (squircles); buttons and chips are full pills |
| Shadow | `card`, `float`, `drawer`, `food` |
| Motion | `--duration-fast/base/slow`, `--ease-out`, `--ease-spring`; `float`, `spin-slow`, `pop`, `wiggle`, `ping-soft`, `shimmer`. All non-essential motion stops under reduced motion. |

The `hov:`, `foc:` and `prs:` variants also respond to a `data-force`
attribute, which is how the style guide pins hover, focus and pressed states
on the real components.
