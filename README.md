# The Yorkshire Kitchen Co — Guide-Price Lead Funnel

Two-page lead funnel. Plain HTML/CSS/vanilla JS, bundled with Vite, deployed as a Cloudflare Worker (static assets).

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1 — opt-in (GHL survey) |
| `/guide-price` | `guide-price.html` | Page 2 — guide prices + GHL calendar |
| (any other) | `404.html` | Not-found page |

**Flat structure on purpose — do not add folders.** GitHub's web upload flattens folders.

## Commands
```
npm install
npm run dev       # local dev, / and /guide-price work
npm run build     # outputs a flat ./dist (no sub-folders)
npm run preview   # serve ./dist locally
npx wrangler deploy
```

## Cloudflare
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `price-guide.<domain>`
- GHL survey redirect: `https://price-guide.<domain>/guide-price`

## Placeholders to replace (search for these)
- `[PRICE]` — guide price per tier (Page 2, 4 cards)
- `[STAT]` — "% of customers" sales-data lines (Page 2, 4 cards)
- `VERIFY` — claims/tier definitions to confirm with the client

## Rules (do not break in later edits)
- Page 1: every button scrolls to `#form`; no links elsewhere; no prices.
- Page 2: CTAs say "Book My Call" and scroll to `#calendar`; calendar section always visible.
- No contact info anywhere (no phone, email, address, tel:/mailto:).
- Footer: logo, name, one-line description, © year. Plain text, no links, no coverage area.
- GHL embeds are pasted verbatim — do not rebuild them.
