# Rencana Implementasi Backend & Database Garazi

**Stack:** Next.js 15 (App Router) · Neon (Postgres) · Drizzle ORM · Auth.js v5 · Vercel.

Arsitektur tetap memakai prinsip **anti vendor-lock**: lapisan aplikasi bergantung pada
*interface repository*, bukan implementasi DB. Migrasi dari mock → Neon cukup ganti factory,
tanpa menyentuh komponen.

```
Komponen / Server Action  →  Service (bisnis logic)  →  Repository (interface)  →  [Drizzle/Neon | Mock]
```

---

## 0. Gambaran Arsitektur

| Lapisan | Lokasi | Fungsi |
|---|---|---|
| Domain types | `lib/types.ts` | Kontrak entity (`Model`, `Offer`, `DealerMaster`, dst.) — sudah ada, tambah `User`, `Review`, `Favorite`, `Booking`. |
| DB Schema | `lib/db/schema.ts` | Definisi tabel Drizzle (satu-satunya sumber kebenaran struktur DB). |
| DB Client | `lib/db/client.ts` | Satu-satunya tempat import `@neondatabase/serverless` + `drizzle-orm`. |
| Repository | `lib/repositories/*` | Interface + implementasi `drizzle/` dan `mock/`. |
| Service | `lib/services/*` | Bisnis logic (filter, sort, agregasi harga). |
| API | `app/api/*` | Route Handlers tipis untuk fetch dari client (filter/search live). |
| Mutations | `app/actions/*` | Server Actions (form booking, listing dealer, review). |
| Auth | `auth.ts`, `lib/db/auth-schema.ts` | Auth.js v5 + Drizzle Adapter + credentials. |
| Seed | `scripts/seed.ts` | Import `lib/data.js` → Neon (idempoten/upsert). |

---

## 1. Setup Neon (Postgres)

1. Buka [Neon Console](https://console.neon.tech) → **Create Project** (region terdekat, mis. `ap-southeast-1` Singapore).
2. Salin **pooled connection string** (yang mengandung `-pooler`, penting untuk serverless/Vercel agar tidak habis koneksi):
   ```
   postgresql://<user>:<password>@ep-xxxx-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
3. Simpan sebagai env lokal di `.env.local`:
   ```
   DATABASE_URL=postgresql://...-pooler.../neondb?sslmode=require
   AUTH_SECRET=<generate via `npx auth secret` atau `openssl rand -base64 32`>
   AUTH_URL=http://localhost:3000
   DATA_SOURCE=mock            # switch: mock | neon
   ```
4. Catat nilai yang sama nanti di **Vercel → Project Settings → Environment Variables** (non-NEXT_PUBLIC, server-only).

> Jangan pernah awali `DATABASE_URL` dengan `NEXT_PUBLIC_` — string koneksi bersifat rahasia.

---

## 2. Install Dependencies

```bash
npm i drizzle-orm @neondatabase/serverless
npm i next-auth@beta @auth/drizzle-adapter bcryptjs zod
npm i -D drizzle-kit tsx dotenv
npm i -D @types/bcryptjs
```

- `drizzle-orm` + `@neondatabase/serverless` → akses Postgres Neon (driver HTTP, serverless-safe).
- `drizzle-kit` → generate & push migrasi.
- `next-auth@beta` → Auth.js v5 (mode App Router).
- `@auth/drizzle-adapter` → simpan user/session di Neon.
- `bcryptjs` → hash password (pure-JS, aman di edge/serverless).
- `zod` → validasi input Server Action & Route Handler.

---

## 3. Konfigurasi

**`drizzle.config.ts`** (root):
```ts
import { defineConfig } from "drizzle-kit";
export default defineConfig({
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
```

**`next.config.mjs`** — tambah `serverExternalPackages` agar driver Neon tidak di-bundle Next:
```js
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["@neondatabase/serverless"],
  eslint: { ignoreDuringBuilds: true },
};
```

**`package.json`** — tambah script:
```json
"db:generate": "drizzle-kit generate",
"db:migrate":  "drizzle-kit migrate",
"db:push":     "drizzle-kit push",
"db:seed":     "tsx scripts/seed.ts",
"build":       "drizzle-kit migrate && next build"
```

---

## 4. Skema Database (Drizzle)

Normalisasi agar `carModels[].dealers` (nested di `lib/data.js`) dipecah jadi relasi
`models ← offers → dealers`. Hindari JSONB kecuali benar-benar dinamis (`specs`, `features`).

| Tabel | Kolom utama | Tipe |
|---|---|---|
| `dealers` | `id` (PK, slug), `name`, `location`, `rating`, `reviews_count`, `is_verified`, `phone`, `whatsapp_number`, `address`, `operating_hours`, `banner_image`, `avatar_icon`, `description`, `badges` | text, int, bool, `text[]` |
| `models` | `id` (PK, slug), `name`, `brand`, `body_type`, `starting_price`, `price_range_display`, `image`, `description`, `featured`, `specs`, `features` | text, bigint, bool, `jsonb` |
| `offers` | `id` (PK), `model_id` (FK→models), `dealer_id` (FK→dealers), `unit_year`, `mileage_km`, `condition`, `price`, `price_display`, `warranty_notes`, `whatsapp_number`, `photos`, `sort_order` | text, int, bigint, `text[]` |
| `images` | `id`, `entity_type`, `entity_id`, `url`, `sort_order` | text, int |
| `users` | `id`, `name`, `email`, `email_verified`, `image`, `password_hash`, `role` (`buyer`\|`dealer`\|`admin`) | text, timestamp, enum |
| `accounts` / `sessions` / `verification_tokens` | standar Auth.js | — |
| `reviews` | `id`, `dealer_id`, `user_id`, `rating`, `title`, `body`, `helpful_count`, `created_at` | int, text, timestamp |
| `favorites` | `user_id`, `model_id` (PK gabungan) | text |
| `bookings` | `id`, `offer_id`, `user_id`, `status`, `created_at` | text, enum, timestamp |

Catatan pemetaan dari data lama:
- Harga Rupiah disimpan sebagai `bigint` (`mode: "number"`) — nilai ≤ 3,9 M aman untuk `number`.
- `rating` (4.9, 5.0) disimpan `real` (float4).
- `specs` & `features` → `jsonb` dengan tipe dari `lib/types.ts`.

**`lib/db/schema.ts`** (inti):
```ts
import { pgTable, text, integer, boolean, real, bigint, jsonb, timestamp, pgEnum } from "drizzle-orm/pg-core";
import type { Specs, Feature } from "@/lib/types";

export const roleEnum = pgEnum("role", ["buyer", "dealer", "admin"]);

export const dealers = pgTable("dealers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  rating: real("rating").notNull(),
  reviewsCount: integer("reviews_count").notNull().default(0),
  isVerified: boolean("is_verified").notNull().default(false),
  phone: text("phone"),
  whatsappNumber: text("whatsapp_number"),
  address: text("address"),
  operatingHours: text("operating_hours"),
  bannerImage: text("banner_image"),
  avatarIcon: text("avatar_icon"),
  description: text("description"),
  badges: text("badges").array(),
});

export const models = pgTable("models", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  bodyType: text("body_type").notNull(),
  startingPrice: bigint("starting_price", { mode: "number" }).notNull(),
  priceRangeDisplay: text("price_range_display"),
  image: text("image"),
  description: text("description"),
  featured: boolean("featured").notNull().default(false),
  specs: jsonb("specs").$type<Specs>(),
  features: jsonb("features").$type<Feature[]>(),
});

export const offers = pgTable("offers", {
  id: text("id").primaryKey(),
  modelId: text("model_id").notNull().references(() => models.id),
  dealerId: text("dealer_id").notNull().references(() => dealers.id),
  unitYear: integer("unit_year").notNull(),
  mileageKM: text("mileage_km"),
  condition: text("condition"),
  price: bigint("price", { mode: "number" }).notNull(),
  priceDisplay: text("price_display"),
  warrantyNotes: text("warranty_notes"),
  whatsappNumber: text("whatsapp_number"),
  photos: text("photos").array(),
  sortOrder: integer("sort_order").notNull().default(0),
});

// users, accounts, sessions, verificationTokens, reviews, favorites, bookings dst.
```

---

## 5. DB Client (satu-satunya import Neon)

**`lib/db/client.ts`**:
```ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

**`lib/db/migrate.ts`** (untuk dijalankan manual/CI):
```ts
import { migrate } from "drizzle-orm/neon-http/migrator";
import { db } from "./client";
await migrate(db, { migrationsFolder: "./drizzle" });
```

---

## 6. Lapisan Repository (inti anti-migrasi)

**`lib/repositories/types.ts`** — interface:
```ts
export interface CarRepository {
  listModels(filter?: ModelFilter): Promise<Model[]>;
  getModelById(id: string): Promise<Model | null>;
  listOffers(modelId: string): Promise<Offer[]>;
  listDealers(): Promise<DealerMaster[]>;
  getDealerById(id: string): Promise<DealerMaster | null>;
}
export interface ModelFilter {
  brand?: string; bodyType?: string; condition?: string;
  minPrice?: number; maxPrice?: number; q?: string; featured?: boolean;
}
```

**`lib/repositories/index.ts`** — factory:
```ts
import { drizzleCarRepository } from "./drizzle/carRepository";
import { mockCarRepository } from "./mock/carRepository";

export function getCarRepository(): CarRepository {
  return process.env.DATA_SOURCE === "neon" ? drizzleCarRepository : mockCarRepository;
}
```

- **`mock/carRepository.ts`**: baca `lib/data.js` (berjalan tanpa DB — dipakai sekarang & sebagai fallback/test).
- **`drizzle/carRepository.ts`**: query via `db.query` (relational) + mapper `row → domain entity`.

**Migrasi keluar Neon =** buat `lib/repositories/prisma/carRepository.ts`, ganti satu baris di factory. Nol perubahan komponen.

---

## 7. Service (bisnis logic)

**`lib/services/carService.ts`**:
```ts
export async function listModelsWithAggregations(filter?: ModelFilter) {
  const repo = getCarRepository();
  const models = await repo.listModels(filter);
  // agregasi: harga termurah/termahal, jumlah dealer, filter, sort
  return models.map(m => ({
    ...m,
    minOfferPrice: Math.min(...m.dealers.map(d => d.price)),
    dealerCount: m.dealers.length,
  }));
}
```
Logika filter/sort yang sekarang hidup di komponen (`DiscoveryPanel`, `TrendVehicles`) dipindah ke sini agar sumber datanya satu.

---

## 8. Akses Data dari Next.js

- **Read (katalog/detail):** panggil `getCarRepository()` / service langsung di **Server Component** → render server, SEO-friendly. Contoh: `app/detail/[id]/page.tsx` ganti `carModels.find(...)` jadi `await repo.getModelById(id)`.
- **Mutation:** **Server Actions** (`app/actions/`) memanggil Service → Repository, dibungkus validasi `zod` + `auth()`.
- **Fetch client (filter/search live):** Route Handler `app/api/cars/route.ts` sebagai jembatan tipis ke service, dengan `unstable_cache`/`revalidatePath`.

---

## 9. Seed Script (idempoten)

**`scripts/seed.ts`** — impor `carModels`, `dealersMaster`, `comingSoonCars` dari `lib/data.js`, lalu `onConflictDoUpdate` (upsert):
1. `dealers` ← `dealersMaster`.
2. `models` ← `carModels` (tanpa `dealers`).
3. `offers` ← pecah `carModels[].dealers` (FK ke model & dealer; `dealerId` offer lama → slug dealer dengan lookup nama).
4. Opsional `coming_soon` table (atau simpan di `models` dengan flag).

Jalankan: `npm run db:seed`. Aman diulang (idempoten).

---

## 10. Auth.js v5 (login buyer & dealer)

**`auth.ts`** (root):
```ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db/client";
import { users } from "@/lib/db/auth-schema";
import { eq } from "drizzle-orm";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (creds) => {
        const user = await db.query.users.findFirst({ where: eq(users.email, creds.email) });
        if (!user?.passwordHash) return null;
        const ok = await bcrypt.compare(creds.password, user.passwordHash);
        return ok ? user : null;
      },
    }),
  ],
});
```

- Route handler Auth.js: `app/api/auth/[...nextauth]/route.ts` = `export const { GET, POST } = handlers;`.
- Register: Server Action `app/actions/auth.ts` → `bcrypt.hash` → insert `users` (role `buyer` default).
- Proteksi halaman seller: `const session = await auth();` di Server Component/`middleware.ts`, redirect jika `role !== "dealer"|"admin"`.
- Callback JWT menyisipkan `role` agar bisa dicek di UI.

---

## 11. Deploy ke Vercel

1. Push repo ke GitHub → **Import** di Vercel (framework auto-detect Next.js).
2. Tambahkan env vars (Production + Preview): `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL` (domain Vercel), `DATA_SOURCE=neon`.
3. Karena `"build": "drizzle-kit migrate && next build"`, migrasi otomatis berjalan saat build/deploy.
4. Opsional (lebih aman): pisahkan migrasi ke GitHub Action (`drizzle-kit migrate` di CI sebelum deploy) + integrasi **Neon Vercel Integration** untuk preview branch DB.
5. Setelah deploy, isi data produksi: `npm run db:seed` (atau trigger via `neonctl`) dan set `DATA_SOURCE=neon`.

> Pastikan pakai **pooled connection string** (`-pooler`) di Vercel untuk menghindari kehabisan koneksi pada fungsi serverless.

---

## 12. Rencana Fase (urutan kerja)

- [ ] **Fase 1 — Setup dasar:** buat project Neon, isi `.env.local`, install deps (§1–2), `drizzle.config.ts` + `next.config.mjs` (§3).
- [ ] **Fase 2 — Skema & migrasi:** tulis `lib/db/schema.ts` (§4) → `npm run db:generate` → `npm run db:migrate` (atau `db:push` saat dev) → `lib/db/client.ts` (§5).
- [ ] **Fase 3 — Repository + mock:** buat interface & `mock/carRepository.ts` dari `lib/data.js` (§6), refactor komponen pakai `getCarRepository()` — **jalan tanpa DB dulu** (`DATA_SOURCE=mock`).
- [ ] **Fase 4 — Seed:** `scripts/seed.ts` impor `lib/data.js` → Neon (§9), verifikasi jumlah row sesuai.
- [ ] **Fase 5 — Implementasi Drizzle:** `drizzle/carRepository.ts` + mapper row→entity (§6–7).
- [ ] **Fase 6 — Switch:** set `DATA_SOURCE=neon`, cek parity data mock vs Neon (jumlah dealer, model, offer, harga).
- [ ] **Fase 7 — API & mutations:** Route Handlers `app/api/*` + Server Actions + validasi `zod` (§8).
- [ ] **Fase 8 — Auth:** `auth.ts`, register/login, proteksi dashboard seller (§10).
- [ ] **Fase 9 — Fitur lanjutan:** reviews, favorites, bookings, coming-soon.
- [ ] **Fase 10 — Deploy Vercel:** env vars + migrasi otomatis + seed produksi (§11).
