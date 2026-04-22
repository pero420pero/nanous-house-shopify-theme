# Nanou's House – Shopify Theme

Custom Shopify theme for [Nanou's House](https://nanoushouse.ma) — baby products store for Moroccan market.

## Theme Structure

```
shopify-theme/
├── assets/          → CSS (theme.css) + JS (theme.js)
├── config/          → Theme settings schema & data
├── layout/          → theme.liquid (main layout)
├── locales/         → fr.json (French translations)
├── sections/        → Page sections (header, footer, collection, product…)
├── snippets/        → Reusable components (product-card, whatsapp-button…)
└── templates/       → Page templates (index, collection, product, cart…)
```

## How to upload to Shopify as a Draft Theme

### Option A – Upload ZIP (quickest)

1. Zip the entire `shopify-theme/` folder
2. Go to **Shopify Admin → Online Store → Themes**
3. Click **Add theme → Upload zip file**
4. Select your zip → the theme appears as a **draft**
5. Click **Preview** to test, then **Publish** when ready

### Option B – GitHub + Shopify CLI

1. Push this repo to GitHub
2. Install [Shopify CLI](https://shopify.dev/docs/storefronts/themes/tools/cli): `npm install -g @shopify/cli`
3. In the `shopify-theme/` folder run:
   ```bash
   shopify theme push --store=YOUR-STORE.myshopify.com --draft
   ```
4. The theme is pushed as a draft — it won't replace your live theme

### Option C – GitHub auto-deploy

1. Go to **Shopify Admin → Online Store → Themes**
2. Click **Add theme → Connect from GitHub**
3. Select this repo and the branch (e.g. `main`)
4. Choose **Create new draft** — Shopify watches the branch and auto-updates the draft

## Collections to create in Shopify Admin

Create these collections (handles must match exactly):

| Collection | Handle |
|---|---|
| Couches & Lingettes | `couches` |
| Vêtements | `vetements` |
| Alimentation | `alimentation` |
| Soins & Hygiène | `soins` |
| Jouets & Éveil | `jouets` |
| Made in Morocco | `made-in-morocco` |
| Soldes | `soldes` |
| Nouveautés | `nouveautes` |

## Currency & Language

- Currency: **MAD (DH)** — set in Shopify Admin → Markets
- Language: **French** — set in Shopify Admin → Online Store → Languages
- Payments: Enable **Cash on Delivery** in Shopify Admin → Payments

## Features

- Full French UI targeting Moroccan market
- Mobile-responsive design
- Real Shopify cart via AJAX API (`/cart/add.js`, `/cart/change.js`)
- Wishlist via localStorage
- Filter sidebar using Shopify's native `collection.filters`
- WhatsApp float button (configure number in Theme Settings)
- Newsletter popup
- Toast notifications on add-to-cart
