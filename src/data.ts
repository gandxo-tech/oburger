// Every string, price and photo the site shows lives here. The API imports
// the menu and promo codes from this file too, so prices are checked on the
// server against the same numbers the page shows.

export const SITE = {
  name: "O'Burger",
  tagline: 'Smash burgers, poulet croustillant et frites, livrés chauds à Cotonou.',
  phone: '+229 97 12 34 56',
  phoneHref: 'tel:+22997123456',
  email: 'bonjour@oburger.bj',
  address: 'Boulevard de la Marina, Cotonou, Bénin',
  hours: [
    { days: 'Lundi au jeudi', time: '11h00 à 23h00' },
    { days: 'Vendredi et samedi', time: '11h00 à 01h00' },
    { days: 'Dimanche', time: '12h00 à 22h00' },
  ],
  currency: 'XOF',
  deliveryFee: 1000,
  freeDeliveryOver: 15000,
  serviceFeeRate: 0.05,
  taxRate: 0.18,
  deliveryMinutes: [25, 35] as const,
  pickupMinutes: [12, 18] as const,
}

// ---------------------------------------------------------------------------
// Photos. Every dish, card and hero picks its image by key from here. The
// photographs are hotlinked from Unsplash (free licence); each entry keeps the
// ixid Unsplash returns. To use your own photography, point `src` at a file in
// public/images/ or any URL and update `alt`.

const unsplash = (id: string, ixid: string) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=${ixid}&ixlib=rb-4.1.0&q=80&w=1080`

const photo = (src: string, alt: string, credit: string) => ({ src, alt, credit })

export const PHOTOS = {
  burger: photo(
    unsplash('photo-1586190848861-99aa4a171e90', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8YnVyZ2VyfGVufDB8Mnx8fDE3OTY0NzA0NzV8MA'),
    'Cheeseburger with lettuce and tomato on a sesame bun',
    'David Foodphototasty',
  ),
  burgerStack: photo(
    unsplash('photo-1566217688581-b2191944c2f9', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8Y3Jpc3B5JTIwY2hpY2tlbiUyMGJ1cmdlcnxlbnwwfDJ8fHwxNzk2NDcwNjY1fDA'),
    'Hand holding a freshly made burger',
    'Anthony Espinosa',
  ),
  chickenBurger: photo(
    unsplash('photo-1712286928542-17af515d3dcd', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8Mnx8ZnJpZWQlMjBjaGlja2VuJTIwd2luZ3MlMjBmb29kfGVufDB8Mnx8fDE3OTY0NzA0MTF8MA'),
    'Crispy chicken burger with sauce',
    'Praveen Kumar Nandagiri',
  ),
  friedChicken: photo(
    unsplash('photo-1566918214014-a3b3e0132267', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8ZnJpZWQlMjBjaGlja2VuJTIwYnVja2V0fGVufDB8Mnx8fDE3OTY0NzA2NjV8MA'),
    'Golden fried chicken pieces',
    'Huynh Quyet',
  ),
  chickenFries: photo(
    unsplash('photo-1625937759420-26d7e003e04c', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8NHx8ZnJpZWQlMjBjaGlja2VuJTIwd2luZ3MlMjBmb29kfGVufDB8Mnx8fDE3OTY0NzA0MTF8MA'),
    'Fried chicken with fries on a blue plate',
    'Farhad Ibrahimzade',
  ),
  fries: photo(
    unsplash('photo-1615485290836-4ebcebf44aaf', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8ZnJlbmNoJTIwZnJpZXN8ZW58MHwyfHx8MTc5NjQ3MDY2NXww'),
    'Golden French fries',
    'Mockup Graphics',
  ),
  loadedFries: photo(
    unsplash('photo-1639744210631-209fce3e256c', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8bG9hZGVkJTIwZnJpZXMlMjBjaGVkZGFyJTIwYmFjb258ZW58MHwyfHx8MTc5NjQ3MDY5Nnww'),
    'Loaded fries with cheese and toppings',
    'Jay Gajjar',
  ),
  friesBoard: photo(
    unsplash('photo-1647705195905-671a25be159d', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8ZnJlbmNoJTIwZnJpZXMlMjBjbG9zZSUyMHVwfGVufDB8Mnx8fDE3OTY0NzA0MTF8MA'),
    'A tray of fries with dips and condiments',
    'henry perks',
  ),
  tacos: photo(
    unsplash('photo-1644085128237-9ba593123ac3', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8YmVlZiUyMHRhY29zfGVufDB8Mnx8fDE3OTY0NzA2OTV8MA'),
    'Two tacos on a plate with a lime wedge',
    'Alma Agencia D',
  ),
  cookies: photo(
    unsplash('photo-1532499016263-f2c3e89de9cd', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8Y2hvY29sYXRlJTIwY2hpcCUyMGNvb2tpZXN8ZW58MHwyfHx8MTc5NjQ3MDY5Nnww'),
    'Chocolate chip cookies',
    'Rai Vidanes',
  ),
  parfait: photo(
    unsplash('photo-1514849302-984523450cf4', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8aWNlJTIwY3JlYW0lMjBzdW5kYWV8ZW58MHwyfHx8MTc5NjQ3MDczNnww'),
    'Chocolate parfait in a glass',
    'Flavio Shibata',
  ),
  sundae: photo(
    unsplash('photo-1633866401605-138222b75c7f', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8M3x8ZnJpZWQlMjBjaGlja2VuJTIwd2luZ3MlMjBmb29kfGVufDB8Mnx8fDE3OTY0NzA0MTF8MA'),
    'Two scoops of vanilla ice cream',
    'Kuntal Maity',
  ),
  shake: photo(
    unsplash('photo-1648580967255-d4beb1feed82', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8c3RyYXdiZXJyeSUyMG1pbGtzaGFrZXxlbnwwfDJ8fHwxNzk2NDcwNjk1fDA'),
    'Strawberry milkshake in a cup',
    'Israel Piña',
  ),
  cola: photo(
    unsplash('photo-1697908833587-1f9f672e8599', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8MXx8Y29sYSUyMGdsYXNzJTIwaWNlfGVufDB8Mnx8fDE3OTY0NzA2OTZ8MA'),
    'A cold bottle of cola on ice',
    'Maximilian Kunstwadl',
  ),
  counter: photo(
    unsplash('photo-1758578484459-677bfbbd00f7', 'M3wxMTUzOTE0fDB8MXxzZWFyY2h8Mnx8ZmFzdCUyMGZvb2QlMjByZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MHwwfHx8MTc5NjQ3MDQxMXww'),
    'The O’Burger counter in Cotonou',
    'Ryan Collins',
  ),
} as const

export type PhotoKey = keyof typeof PHOTOS

/** Photographers credited in the footer, one entry per photo above. */
export const PHOTO_CREDITS: string[] = Array.from(new Set(Object.values(PHOTOS).map((p) => p.credit)))

export const AVATARS = [1, 2, 3, 4, 5, 6].map((n) => `/images/people/avatar-${n}.svg`)

// ---------------------------------------------------------------------------
// Menu

export type CategoryId = 'burgers' | 'chicken' | 'fries' | 'wraps' | 'desserts' | 'drinks'

export interface Category {
  id: CategoryId
  name: string
  photo: PhotoKey
}

export const CATEGORIES: Category[] = [
  { id: 'burgers', name: 'Burgers', photo: 'burger' },
  { id: 'chicken', name: 'Poulet croustillant', photo: 'friedChicken' },
  { id: 'fries', name: 'Frites & snacks', photo: 'loadedFries' },
  { id: 'wraps', name: 'Tacos & wraps', photo: 'tacos' },
  { id: 'desserts', name: 'Desserts', photo: 'cookies' },
  { id: 'drinks', name: 'Boissons', photo: 'shake' },
]

export type DietTag = 'vegetarian' | 'vegan' | 'spicy' | 'gluten-free'
export const DIET_LABELS: Record<DietTag, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  spicy: 'Spicy',
  'gluten-free': 'Gluten free',
}

export interface Option {
  id: string
  label: string
  price: number // added to the base price
}

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  photo: PhotoKey
  price: number
  compareAt?: number
  rating: number
  reviews: number
  minutes: number
  calories: number
  description: string
  diet: DietTag[]
  popular?: boolean
  sizes?: Option[]
  extras?: Option[]
}

const burgerExtras: Option[] = [
  { id: 'cheese', label: 'Extra cheese', price: 500 },
  { id: 'bacon', label: 'Smoked bacon', price: 800 },
  { id: 'patty', label: 'Second patty', price: 1500 },
  { id: 'jalapeno', label: 'Jalapeños', price: 300 },
]
const comboSizes: Option[] = [
  { id: 'solo', label: 'On its own', price: 0 },
  { id: 'meal', label: 'Menu with fries and a drink', price: 2500 },
]
const friesSizes: Option[] = [
  { id: 'regular', label: 'Regular', price: 0 },
  { id: 'large', label: 'Large', price: 1000 },
]

export const MENU: Dish[] = [
  {
    slug: 'o-classic',
    name: "O'Classic Burger",
    category: 'burgers',
    photo: 'burger',
    price: 3500,
    rating: 4.8,
    reviews: 1240,
    minutes: 18,
    calories: 780,
    description: 'Two smashed beef patties, cheddar, pickled onions, tomato and our house sauce on a toasted sesame bun.',
    diet: [],
    popular: true,
    sizes: comboSizes,
    extras: burgerExtras,
  },
  {
    slug: 'o-double-cheese',
    name: "O'Double Cheese",
    category: 'burgers',
    photo: 'burgerStack',
    price: 4500,
    rating: 4.7,
    reviews: 866,
    minutes: 20,
    calories: 940,
    description: 'Double beef, double cheddar, smoked bacon and caramelised onions. The one everybody photographs.',
    diet: [],
    popular: true,
    sizes: comboSizes,
    extras: burgerExtras,
  },
  {
    slug: 'o-chicken-burger',
    name: "O'Chicken Burger",
    category: 'burgers',
    photo: 'chickenBurger',
    price: 3800,
    rating: 4.6,
    reviews: 412,
    minutes: 18,
    calories: 690,
    description: 'Buttermilk fried chicken thigh, slaw, pickles and honey hot sauce in a brioche bun.',
    diet: ['spicy'],
    sizes: comboSizes,
    extras: burgerExtras.filter((e) => e.id !== 'patty'),
  },
  {
    slug: 'bucket-croustillant',
    name: 'Bucket Croustillant',
    category: 'chicken',
    photo: 'friedChicken',
    price: 6500,
    rating: 4.7,
    reviews: 689,
    minutes: 20,
    calories: 1240,
    description: 'Eight pieces of double-dipped fried chicken, with a choice of honey mustard or piment dip.',
    diet: ['spicy'],
    popular: true,
    sizes: [
      { id: '8', label: '8 pieces', price: 0 },
      { id: '12', label: '12 pieces', price: 3000 },
    ],
    extras: [
      { id: 'honey-mustard', label: 'Honey mustard dip', price: 500 },
      { id: 'piment', label: 'Piment dip', price: 500 },
    ],
  },
  {
    slug: 'chicken-frites',
    name: 'Chicken & Frites',
    category: 'chicken',
    photo: 'chickenFries',
    price: 5000,
    rating: 4.6,
    reviews: 531,
    minutes: 18,
    calories: 980,
    description: 'Three pieces of crispy chicken with a generous pile of fries and a dip of your choice.',
    diet: ['spicy'],
    extras: [
      { id: 'cheese-sauce', label: 'Cheese sauce', price: 500 },
      { id: 'piment', label: 'Piment dip', price: 500 },
    ],
  },
  {
    slug: 'wings-bbq',
    name: 'Wings BBQ',
    category: 'chicken',
    photo: 'friedChicken',
    price: 4000,
    rating: 4.5,
    reviews: 288,
    minutes: 15,
    calories: 720,
    description: 'Six wings glazed in smoky barbecue sauce, finished with sesame and spring onion.',
    diet: ['spicy'],
    sizes: [
      { id: '6', label: '6 wings', price: 0 },
      { id: '12', label: '12 wings', price: 2500 },
    ],
  },
  {
    slug: 'frites-maison',
    name: 'Frites Maison',
    category: 'fries',
    photo: 'fries',
    price: 1500,
    rating: 4.8,
    reviews: 958,
    minutes: 10,
    calories: 420,
    description: 'Skin-on fries cut and fried twice every morning, with our piment mayonnaise.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: friesSizes,
  },
  {
    slug: 'frites-loaded',
    name: 'Frites Loaded',
    category: 'fries',
    photo: 'loadedFries',
    price: 2500,
    rating: 4.7,
    reviews: 704,
    minutes: 12,
    calories: 620,
    description: 'Fries under a blanket of cheddar sauce, smoked bacon, crispy shallots and chives.',
    diet: [],
    popular: true,
    sizes: friesSizes,
  },
  {
    slug: 'plateau-frites',
    name: 'Plateau de Frites',
    category: 'fries',
    photo: 'friesBoard',
    price: 3500,
    rating: 4.5,
    reviews: 377,
    minutes: 15,
    calories: 880,
    description: 'A tray of fries built for sharing, with ketchup, mayonnaise and piment dip on the side.',
    diet: ['vegetarian'],
  },
  {
    slug: 'tacos-boeuf',
    name: 'Tacos Boeuf',
    category: 'wraps',
    photo: 'tacos',
    price: 3000,
    rating: 4.6,
    reviews: 452,
    minutes: 15,
    calories: 640,
    description: 'Two tacos with slow-cooked beef, pico de gallo, shredded lettuce and lime crema.',
    diet: ['spicy', 'gluten-free'],
    sizes: [
      { id: '2', label: 'Two tacos', price: 0 },
      { id: '3', label: 'Three tacos', price: 1200 },
    ],
  },
  {
    slug: 'tacos-poulet',
    name: 'Tacos Poulet',
    category: 'wraps',
    photo: 'tacos',
    price: 2800,
    rating: 4.5,
    reviews: 341,
    minutes: 15,
    calories: 590,
    description: 'Two tacos filled with crispy chicken, avocado, red onion and a spoon of piment sauce.',
    diet: ['spicy'],
    extras: [{ id: 'avocado', label: 'Extra avocado', price: 500 }],
  },
  {
    slug: 'cookie-choco',
    name: 'Cookie Choco',
    category: 'desserts',
    photo: 'cookies',
    price: 1200,
    rating: 4.8,
    reviews: 722,
    minutes: 5,
    calories: 310,
    description: 'Two soft chocolate chip cookies, warm from the oven and still gooey in the middle.',
    diet: ['vegetarian'],
    popular: true,
  },
  {
    slug: 'parfait-choco',
    name: 'Parfait Choco',
    category: 'desserts',
    photo: 'parfait',
    price: 2000,
    rating: 4.7,
    reviews: 389,
    minutes: 5,
    calories: 480,
    description: 'Layers of chocolate cream, biscuit crumbs and whipped cream in a tall glass.',
    diet: ['vegetarian'],
  },
  {
    slug: 'glace-vanille',
    name: 'Glace Vanille',
    category: 'desserts',
    photo: 'sundae',
    price: 1500,
    rating: 4.6,
    reviews: 233,
    minutes: 5,
    calories: 340,
    description: 'Two scoops of vanilla ice cream, served in a cup to take away.',
    diet: ['vegetarian', 'gluten-free'],
  },
  {
    slug: 'milkshake-fraise',
    name: 'Milkshake Fraise',
    category: 'drinks',
    photo: 'shake',
    price: 2000,
    rating: 4.6,
    reviews: 298,
    minutes: 5,
    calories: 480,
    description: 'Thick strawberry milkshake blended to order, with a swirl of whipped cream.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: [
      { id: 'regular', label: 'Regular', price: 0 },
      { id: 'large', label: 'Large', price: 700 },
    ],
  },
  {
    slug: 'coca-cola',
    name: 'Coca-Cola 33cl',
    category: 'drinks',
    photo: 'cola',
    price: 1000,
    rating: 4.4,
    reviews: 604,
    minutes: 3,
    calories: 139,
    description: 'Ice-cold bottle of Coca-Cola, served with a glass of ice on request.',
    diet: ['vegan', 'gluten-free'],
  },
]

export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

// ---------------------------------------------------------------------------
// Home page

export const HERO = {
  titleAccent: 'Smash',
  title: 'Burgers & Frites',
  body: "O'Burger grille ses patties à la commande au cœur de Cotonou. Smash burgers, poulet croustillant, frites maison : tout part chaud de notre comptoir, pour la livraison comme à emporter.",
  cta: 'Commander',
  quote: 'Le meilleur burger de Cotonou. Livré en 24 minutes, encore chaud.',
  customers: '1 500+ clients par semaine',
  rating: 4.8,
}

export const PROMOS = {
  fresh: { eyebrow: 'Frites et snacks', title: 'Frites maison croustillantes', upTo: 40, cta: 'See the menu', to: '/menu?category=fries' },
  chicken: { eyebrow: 'Super', title: 'Poulet croustillant', upTo: 50, cta: 'See the menu', to: '/menu?category=chicken' },
  burger: { title: 'Loaded beef burgers', upTo: 30, ribbons: ['Limited time offer', 'Special discount'], cta: 'See the menu', to: '/menu?category=burgers' },
}

export const TOP_PICKS = ['o-classic', 'tacos-boeuf', 'bucket-croustillant', 'frites-loaded', 'milkshake-fraise', 'cookie-choco']

export const CATEGORY_BAND = {
  title: 'Explore the menu by category',
  body: 'Six families, one counter. Pick a craving and we will have it at your door while it is still hot.',
  cta: 'View all categories',
}

export interface Deal {
  slug: string
  off: number // percent off the dish's base price
  /** Each deal restarts on this cycle, so the demo always has a live timer. */
  cycleHours: number
}

export const FLASH_DEALS: Deal[] = [
  { slug: 'o-chicken-burger', off: 45, cycleHours: 2 },
  { slug: 'frites-loaded', off: 40, cycleHours: 3 },
  { slug: 'bucket-croustillant', off: 50, cycleHours: 1 },
  { slug: 'tacos-boeuf', off: 30, cycleHours: 5 },
  { slug: 'o-double-cheese', off: 35, cycleHours: 3 },
]

export const STEPS = [
  { title: 'Choisissez votre envie', body: 'Parcourez six familles, filtrez par régime et composez chaque plat comme vous aimez.' },
  { title: 'Checkout in seconds', body: 'Livraison ou retrait, une heure qui vous va, et un code promo si vous en avez un.' },
  { title: 'Follow it to your door', body: 'Suivez votre commande de la cuisine au livreur, puis jusqu’à votre porte.' },
]

export const STATS = [
  { value: '28 min', label: 'livraison moyenne' },
  { value: '4.8', label: 'note moyenne' },
  { value: '1 500+', label: 'commandes par semaine' },
  { value: '6', label: 'familles au menu' },
]

// ---------------------------------------------------------------------------
// Offers and promo codes (the API validates these)

export interface PromoCode {
  code: string
  kind: 'percent' | 'flat' | 'delivery'
  value: number
  minSubtotal: number
  title: string
  detail: string
}

export const PROMO_CODES: PromoCode[] = [
  { code: 'PREMIER', kind: 'percent', value: 20, minSubtotal: 5000, title: '20% sur la première commande', detail: 'Dès 5 000 FCFA d’achat.' },
  { code: 'LIVRAISON', kind: 'delivery', value: 0, minSubtotal: 8000, title: 'Livraison offerte', detail: 'Dès 8 000 FCFA, tous les jours.' },
  { code: 'FESTIN', kind: 'flat', value: 2000, minSubtotal: 20000, title: '2 000 FCFA de remise', detail: 'Dès 20 000 FCFA. Parfait pour la table.' },
]

export const findPromo = (code: string) => PROMO_CODES.find((p) => p.code === code.trim().toUpperCase())

// ---------------------------------------------------------------------------
// Reviews

export interface Review {
  name: string
  avatar: number
  rating: number
  date: string
  dish: string
  body: string
}

export const REVIEWS: Review[] = [
  { name: 'Priya S.', avatar: 0, rating: 5, date: '2026-11-02', dish: 'o-classic', body: 'Le meilleur burger depuis longtemps. Livré en 22 minutes et le pain était encore chaud. Déjà recommandé.' },
  { name: 'Marc T.', avatar: 1, rating: 5, date: '2026-10-29', dish: 'bucket-croustillant', body: 'Le poulet reste croustillant jusqu’à la maison. La sauce piment est dangereuse.' },
  { name: 'Léa K.', avatar: 2, rating: 4, date: '2026-10-24', dish: 'frites-maison', body: 'Grosse portion, croustillantes, et la mayonnaise piment en plus. J’aimerais juste plus de sauce.' },
  { name: 'Diego R.', avatar: 3, rating: 5, date: '2026-10-21', dish: 'tacos-boeuf', body: 'Tacos généreux et le suivi de commande était précis. La crème de citron vert fait tout.' },
  { name: 'Hannah W.', avatar: 4, rating: 5, date: '2026-10-17', dish: 'cookie-choco', body: 'Commandé pour partager. Pas partagé. Moelleux sans être lourd.' },
  { name: 'Sam O.', avatar: 5, rating: 4, date: '2026-10-12', dish: 'o-double-cheese', body: 'Deux étages, beaucoup de cheddar, zéro regret. Livraison à l’heure.' },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  title: 'Fast food, without the shortcuts',
  lead: "O'Burger a commencé avec un grill et une moto de livraison sur le boulevard de la Marina. Nous écrasons toujours chaque patty et coupons chaque jour nos frites dans notre propre cuisine.",
  body: [
    'Rapide ne veut pas dire surgelé. Nos burgers, notre poulet et nos frites sortent du même passe, pour arriver ensemble et chauds chez vous.',
    'Nos livreurs sont payés à l’heure, pas à la course, pour que personne ne traverse Cotonou à toute vitesse avec votre dîner. Les emballages sont recyclables et chaque commande est scellée au passe.',
  ],
  values: [
    { title: 'Fait ce matin', body: 'Pains, patties, sauces et frites sont préparés chaque jour sur place.' },
    { title: 'Chaud à l’arrivée', body: 'Sacs isothermes et une zone de livraison de 6 km gardent chaque commande chaude.' },
    { title: 'Juste pour les livreurs', body: 'Payés à l’heure, avec des motos entretenues par O’Burger.' },
  ],
  contactTopics: ['Une commande passée', 'Traiteur et grandes commandes', 'Partenariats', 'Autre chose'],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/menu', label: 'Menu & flavors' },
  { to: '/offers', label: 'Offers' },
  { to: '/reviews', label: 'Reviews' },
]

export const FOOTER = {
  blurb: 'Smash burgers, poulet croustillant et frites faits à Cotonou, livrés chauds en 30 minutes environ ou prêts à emporter.',
  columns: [
    { title: 'Order', links: [{ to: '/menu', label: 'Full menu' }, { to: '/offers', label: 'Offers and codes' }, { to: '/orders', label: 'Track an order' }] },
    { title: "O'Burger", links: [{ to: '/about', label: 'About us' }, { to: '/reviews', label: 'Reviews' }, { to: '/about#contact', label: 'Contact' }] },
    { title: 'Build', links: [{ to: '/styleguide', label: 'Style guide' }] },
  ],
  newsletter: { title: 'Deals in your inbox', body: 'One email a week with new dishes and the best codes. Unsubscribe any time.' },
}
