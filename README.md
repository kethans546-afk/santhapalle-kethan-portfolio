# Personal Portfolio — Santhapalle Kethan

A full-stack personal portfolio built with **Next.js 15 (App Router, React 19)**, **TypeScript**, **Tailwind CSS**, **PostgreSQL (Neon)**, **Prisma ORM**, **Zod**, **Motion**, **Lucide Icons**, and **Resend**.

All projects, skills, experience milestones, and profile metadata are stored in PostgreSQL and served through validated Node.js Route Handlers (`/api/*`) and Server Components with ISR revalidation.

---

## Sensible Assumptions Made

Because the prompt template contained unfilled `[BRACKETED]` placeholders and omitted Section 8, the following sensible defaults were populated from your local workspace context and git configuration so the app ships with realistic, non-lorem content. Review and update any personal details before publicizing:

1. **Identity & Contact**: Populated name as **Santhapalle Kethan** (`SK` monogram), GitHub profile `https://github.com/kethans546-afk`, LinkedIn profile `https://www.linkedin.com/in/kethan-s-b160ab382`, email `kethans546@gmail.com`, and institution **SRM Institute of Science & Technology (SRMIST)** (from your GitHub bio). Expected graduation (`2029`) and location (`Tiruchirappalli, India`) are sensible placeholders—update them in `prisma/seed.ts` if needed.
2. **Education**: Populated **B.Tech (School of EEE)** at **SRM Institute of Science & Technology, Tiruchirappalli** (Expected graduation: `2029`), inferred from your campus apps (`attendance-predictor`, `floor-manager`).
3. **Seeded Projects (4 total)**: Seeded from `https://github.com/kethans546-afk` (`RailConnect` with live demo at `https://kethans546-afk.github.io/railconnect/`, `Stack Operations in C`, and `Static Array in C`) plus this **Full-Stack Bento Portfolio** project, with custom SVG thumbnails in `public/images/projects/`.
4. **CV / Resume File**: Included a downloadable placeholder PDF at `public/santhapalle-kethan-cv.pdf` so the **Download CV** button works immediately; replace it with your formatted resume PDF.
5. **Admin Dynamic Route Segment**: Next.js App Router requires one dynamic segment name per path level, so `src/app/api/projects/[slug]/route.ts` serves `GET /api/projects/[slug]` as well as `PUT /api/projects/[id]` and `DELETE /api/projects/[id]` (matching by `id` on mutations).
6. **Build Without Live DB**: When `DATABASE_URL` is unset or unreachable during build time, `generateStaticParams()` returns `[]` and `/` renders a clean fallback profile with empty-state guidance so `pnpm build` succeeds prior to database provisioning.

---

## Tech Stack

- **Frontend**: Next.js 15 (App Router, React 19), TypeScript, Tailwind CSS
- **Fonts & Icons**: Plus Jakarta Sans, JetBrains Mono, Lucide React
- **Animation**: Motion (`motion/react`), honoring `prefers-reduced-motion`
- **Backend**: Node.js Route Handlers (`/app/api/...`) with Zod validation
- **Database**: PostgreSQL (Neon) + Prisma ORM
- **Email**: Resend (plus PostgreSQL `Message` persistence + 3/hour/IP rate limit + honeypot)
- **Package Manager**: pnpm

---

## Local Development

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. **Run Prisma migrations & seed the database**:
   ```bash
   pnpm db:migrate
   pnpm seed
   ```

4. **Start the dev server**:
   ```bash
   pnpm dev
   ```

5. **Run verification checks**:
   ```bash
   pnpm typecheck
   pnpm lint
   pnpm test
   pnpm build
   ```

---

## API Endpoints

- `GET /api/projects` — Published projects ordered by `featured`, `order`, `createdAt`. Supports `?category=` and `?featured=true` (and `?all=true` for authenticated admins).
- `GET /api/projects/[slug]` — Single published project by slug.
- `GET /api/skills` — Skills grouped and ordered.
- `GET /api/experience` — Timeline items (`EDUCATION`, `WORK`, `CERT`).
- `GET /api/profile` — Profile metadata.
- `POST /api/contact` — Validates with Zod, checks honeypot (`website`), enforces 3 messages/hour/IP rate limit, saves to PostgreSQL `Message`, and sends email via Resend.
- `POST /api/admin/login` / `POST /api/admin/logout` / `GET /api/admin/session` — Passcode auth (`ADMIN_PASSCODE`) using an HMAC-signed `httpOnly`, `sameSite=strict`, `secure` (in prod) cookie.
- `POST /api/projects`, `PUT /api/projects/[id]`, `DELETE /api/projects/[id]` — Admin-protected CRUD with automatic `revalidatePath` on `/` and `/projects/[slug]`.

---

## Deployment Checklist (GitHub + Neon + Vercel)

1. **GitHub**:
   - Re-authenticate GitHub CLI if needed (`gh auth login`) and push this repository to GitHub:
     ```bash
     git init
     git add .
     git commit -m "Initial full-stack bento portfolio"
     gh repo create portfolio --public --source=. --push
     ```
2. **Neon PostgreSQL**:
   - Create a free project on [Neon](https://neon.tech) and copy the pooled/direct connection string (`?sslmode=require`).
3. **Vercel**:
   - Import the GitHub repository into [Vercel](https://vercel.com).
   - Configure environment variables:
     - `DATABASE_URL`
     - `ADMIN_PASSCODE`
     - `RESEND_API_KEY`
     - `CONTACT_TO_EMAIL`
     - `CONTACT_FROM_EMAIL` (optional, defaults to `Portfolio <onboarding@resend.dev>`)
     - `NEXT_PUBLIC_SITE_URL` (your Vercel domain, e.g. `https://santhapalle-kethan.vercel.app`)
4. **First-Deploy Migration & Seed**:
   Run against your Neon `DATABASE_URL` locally (or via a Vercel build/one-off step):
   ```bash
   pnpm db:deploy
   pnpm seed
   ```
5. **Verify Live**:
   - Confirm projects, skills, and timeline render from Neon on `/`.
   - Submit the contact form and confirm the row is saved in `Message` and email arrives via Resend.
   - Sign in at `/admin`, create/toggle/delete a project, and confirm `/` updates via ISR revalidation.
