# ABEILLE — Group Order

Next.js 14 App Router project for ABEILLE Group Order.

## Admin pages
- `/admin` — Dashboard overview
- `/admin/group-orders` — Group order batches and summaries
- `/admin/invoices` — Create, search, open, copy and delete invoices
- `/admin/buyers` — Buyer directory derived from invoice data
- `/admin/payments` — Payment tracking and status updates
- `/admin/packing` — Packing progress and checkout tracking
- `/admin/login` — Admin demo login

## Public pages
- `/` — Homepage
- `/cek-invoice` — Buyer invoice lookup
- `/invoice/[id]` — Buyer invoice detail and Done Checkout

## Run locally
```bash
npm install
npm run dev
```

## Vercel
- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave blank / default
- Root directory: `./` when importing the project folder contents

## Important prototype limitation
This version stores order data in browser `localStorage` and uses a demo admin session code `246810`. Data is not shared across devices or browsers. Do not use it for real customer transactions until server-side authentication, a shared database (for example Supabase), and access-control policies have been implemented.
