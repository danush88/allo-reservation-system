# Allo Reservation System

Inventory reservation system built using Next.js, Prisma, PostgreSQL, and TypeScript.

---

# Features

- Product listing with warehouse stock
- Reserve inventory
- Confirm reservation
- Release reservation
- Auto expiry cleanup
- Concurrency-safe reservations
- Live countdown timer
- Multi warehouse inventory management

---

# Tech Stack

- Next.js App Router
- TypeScript
- Prisma ORM
- PostgreSQL
- Tailwind CSS

---

# Setup

## Clone repository

```bash
git clone <YOUR_GITHUB_LINK>
```

---

## Install packages

```bash
npm install
```

---

## Environment Variables

Create `.env`

```env
DATABASE_URL="your_postgresql_connection_string"
```

---

## Run Prisma Migration

```bash
npx prisma migrate dev
```

---

## Seed Database

```bash
npx prisma db seed
```

---

## Run Application

```bash
npm run dev
```

Application runs on:

```bash
http://localhost:3000
```

---

# APIs

## Products

```bash
GET /api/products
```

---

## Warehouses

```bash
GET /api/warehouses
```

---

## Create Reservation

```bash
POST /api/reservations
```

---

## Confirm Reservation

```bash
POST /api/reservations/:id/confirm
```

---

## Release Reservation

```bash
POST /api/reservations/:id/release
```

---

# Concurrency Safety

Reservation creation uses Prisma database transactions.

The inventory row is checked and updated inside a transaction to prevent race conditions.

If two users try reserving the last item simultaneously:
- one request succeeds
- the second request receives HTTP 409

This guarantees inventory correctness.

---

# Reservation Expiry Cleanup

Expired reservations are automatically released using:

```bash
/api/cron
```

The cron endpoint:
- finds expired reservations
- restores reserved stock
- changes reservation status to RELEASED

This can be scheduled using:
- Vercel Cron Jobs
- Background workers

---

# Future Improvements

- Redis distributed locking
- Idempotency keys
- Authentication
- Better UI/UX
- WebSocket live stock updates

---

# Author

Danush R