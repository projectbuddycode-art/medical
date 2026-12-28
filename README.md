# Medicart

A premium, enquiry-first pharmacy storefront for an Indian retail medical store. Built for Project Buddy as a custom healthcare commerce experience — not a generic medicine marketplace.

Online dispensing is **disabled**. Prescription uploads enter a pharmacist-review queue. Schedule H, H1 and X products cannot enter unrestricted checkout.

## Stack

- Next.js 16 (App Router, Cache Components)
- TypeScript, Tailwind CSS 4
- Prisma + PostgreSQL (Neon for the hosted deployment)
- Encrypted cookie sessions (`iron-session`)
- Local private storage for prescription files

## Setup

Set `DATABASE_URL` to a pooled PostgreSQL connection string, `DATABASE_URL_UNPOOLED` to a direct connection string, and `SESSION_PASSWORD` to a unique secret of at least 32 characters. The hosted Vercel project uses Neon; local development can use the same database or another PostgreSQL instance.

```bash
npm install
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demonstration staff logins

These development-only accounts are not created by the production seed. Change them before any shared or public use.

| Role | Email | Password |
| --- | --- | --- |
| Owner / Admin | admin@medicart.demo | Medicart#Admin2026! |
| Registered Pharmacist | pharmacist@medicart.demo | Medicart#Pharma2026! |
| Staff | staff@medicart.demo | Medicart#Staff2026! |

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm test
npm run db:push
npm run db:seed
```

## What is intentionally not live

- Real drug licences, pharmacist registrations and GSTIN
- Live inventory, batch and MRP
- Payment / checkout of medicines
- Partner lab or teleconsult integrations
- Encrypted object storage (local `uploads/prescriptions` is the integration point)

See `docs/CLIENT-CONFIGURATION.md`.
