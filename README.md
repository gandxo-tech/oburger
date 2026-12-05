# O'Burger

O'Burger : le site de commande du fast-food O'Burger à Cotonou (Bénin). La page
d'accueil ouvre sur un hero charcoal avec un burger flottant, puis des cartes
promo, les top picks, le mur des catégories, des offres flash avec compte à
rebours, comment ça marche et les avis. Derrière, un vrai parcours de commande :

- **Menu** (`/menu`) : recherche, filtres par catégorie, plats sauvegardés et
tri. Les filtres vivent dans l'URL, donc un rechargement ou un lien partagé les
conserve.
- **Fiches plat** (`/menu/:slug`) : tailles, suppléments, notes pour la cuisine
et quantité, avec le prix qui se met à jour pendant la composition.
- **Panier** : quantités, suppression et jauge de livraison offerte. Le panier
reste dans le navigateur (`localStorage`).
- **Commande** (`/checkout`) : livraison ou retrait, coordonnées, adresse, heure,
paiement, pourboire et codes promo. L'API valide et calcule la commande ; la
démo n'encaisse rien et n'envoie jamais de données de carte.
- **Suivi** (`/orders/:reference`) : la commande passe par reçue, en cuisine,
prête, en route et livrée en trois minutes environ. **Mes commandes**
(`/orders`) liste les commandes passées avec recommande en un geste.
- **Offres** (`/offers`), **Avis** (`/reviews`, avec formulaire), **À propos**
(`/about`, avec contact), une page 404 et le guide de style sur `/styleguide`.

**Tous les prix sont en FCFA** (`money()` dans `src/shared/pricing.ts`, format
`fr-FR`) : TVA 18 %, livraison 1 000 FCFA offerte dès 15 000 FCFA de panier,
pourboires 0 / 500 / 1 000 / 1 500 FCFA.

Les visuels viennent d'Unsplash et sont chargés depuis Unsplash ; les crédits
photographes sont affichés en pied de page (`PHOTO_CREDITS` dans `src/data.ts`).

## Lancer

```sh
npm install
npm run dev          # http://localhost:5308 (Vite + le Worker dans workerd)
npm run build        # dist/client (assets) + dist/food_ordering/index.js (Worker)
npm run build:vercel # dist/ (page statique) ; l'API est api/index.ts
npm run typecheck
```

## Déployer

- **Vercel** : le repo se construit avec `vite.config.vercel.ts` (Vite pur, sans
plugin Cloudflare) dans `dist/`, et `api/index.ts` sert les mêmes routes en
fonction Node. `vercel.json` contient le build et le fallback SPA.
- **Cloudflare Workers / Sites** : `wrangler.jsonc` et `deploy.json` servent
`src/worker/index.ts` (API partagée + assets) par-dessus `dist/client`.

Les deux hébergeurs partagent une seule définition de l'API :
`src/server/api.ts`.

## Modifier

- **`src/data.ts` contient tous les textes, prix et plats.** Commencer là.
  - `SITE` : nom, contact, horaires, frais de livraison, seuil de livraison
  offerte, frais de service et TVA.
  - `CATEGORIES` et `MENU` : les plats, avec tailles et suppléments.
  - `FLASH_DEALS` : pourcentage de remise par plat, avec un compte à rebours qui
  se relance à chaque cycle.
  - `PROMO_CODES` : `PREMIER` (10 % dès 5 000 FCFA), `LIVRAISON` (livraison
  offerte dès 10 000 FCFA) et `FESTIN` (2 000 FCFA dès 20 000 FCFA).
  - `HERO`, `PROMOS`, `TOP_PICKS`, `STEPS`, `STATS`, `REVIEWS`, `ABOUT`, `NAV`,
  `FOOTER`.
- **Photos** : tout passe par `PHOTOS` dans `src/data.ts`. Ce sont des URL
Unsplash construites par le helper `unsplash()`, chacune avec son crédit
photographe ; `PHOTO_CREDITS` alimente le pied de page. Les avatars clients sont
en SVG dans `public/images/people/`.
- **Prix** dans `src/shared/pricing.ts` et **validation** dans
`src/shared/validation.ts`. Les deux sont partagés par la page et le serveur,
donc ce que la page affiche est ce que le serveur facture.
- **Pages** dans `src/pages/`, routes dans `src/App.tsx` (react-router).
Composants dans `src/components/` ; le panier, les plats sauvegardés et les
commandes sont dans `src/lib/store.tsx`.

### Routes de l'API (`src/server/api.ts`, servi par le Worker et api/index.ts)

| Route | Rôle | Réponse |
| --- | --- | --- |
| `GET /api/health` | Santé | `200 { ok: true }` |
| `GET /api/menu` | Plats avec prix à jour | `200` |
| `POST /api/promo` | Vérifie un code sur un panier | `200` avec la remise, `422` avec la raison |
| `POST /api/orders` | Valide et calcule une commande | `201` avec une référence et le devis serveur, `422` avec `fieldErrors` |
| `POST /api/reviews`, `/api/contact`, `/api/subscribe` | Formulaires | `201`, ou `422` avec `fieldErrors` |

Un corps qui n'est pas un objet JSON renvoie `400` ; toute autre route `/api/*`
renvoie un `404` JSON. Rien n'est stocké. Pour prendre de vraies commandes,
créez une session Stripe Checkout dans `POST /api/orders` (clé secrète via
l'environnement de l'hébergeur) et écrivez les commandes en base.

### Tokens (`src/styles.css`)

| Groupe | Tokens |
| --- | --- |
| Couleur | `forest`, `forest-2`, `leaf`, `leaf-2`, `sun`, `sun-2`, `sun-soft`, `lime`, `lime-soft`, `tomato`, `tomato-ink`, `paper`, `card`, `card-2`, `line`, `line-strong`, `ink`, `muted`, `faint`, `on-forest-muted`, `scrim` |
| Type | Outfit depuis Google Fonts (`index.html`), 400 à 800 |
| Rayons | `xs` 10, `sm` 14, `md` 20, `lg` 28, `xl` 40 ; boutons et puces en pilules |
| Ombres | `card`, `float`, `drawer`, `food` |
| Mouvement | `--duration-fast/base/slow`, `--ease-out`, `--ease-spring` ; `float`, `spin-slow`, `pop`, `wiggle`, `ping-soft`, `shimmer`. Tout s'arrête en `prefers-reduced-motion`. |

Les variantes `hov:`, `foc:` et `prs:` répondent aussi à un attribut
`data-force`, ce qui permet au guide de style de figer les états hover, focus
et pressed sur les vrais composants.
