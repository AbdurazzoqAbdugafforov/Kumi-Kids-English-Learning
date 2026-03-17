# Kumi Eng — Production-Ready Educational Platform

A gamified English learning platform for kids built with **Next.js 14 (App Router)**, **MongoDB**, **JWT Auth**, and a **Kids-First design system**.

---

## Tech Stack

| Layer      | Technology                                                    |
| ---------- | ------------------------------------------------------------- |
| Frontend   | Next.js 14 (App Router), Tailwind CSS, Lucide-React, Recharts |
| Backend    | Next.js API Routes, Node.js                                   |
| Database   | MongoDB + Mongoose                                            |
| Auth       | Custom JWT (httpOnly cookies)                                 |
| Validation | Zod                                                           |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI and JWT secret
```

For production SEO (canonical URLs, sitemap host, Open Graph URLs), set:

```bash
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### 3. Seed the database (optional)

```bash
npm run seed
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Folder Structure

```
src/
├── app/
│   ├── (auth)/         # Login & Register pages
│   ├── (dashboard)/    # Dashboard, Tests, Analytics, Games, Leaderboard, Admin
│   ├── api/            # Next.js API routes
│   └── layout.tsx      # Root layout
├── components/
│   ├── ui/             # Kids-themed UI component library
│   ├── dashboard/      # Dashboard-specific components
│   ├── tests/          # Test system components
│   ├── analytics/      # Chart components
│   ├── games/          # Mini-game components
│   ├── leaderboard/    # Leaderboard components
│   └── admin/          # Admin panel components
├── lib/
│   ├── db.ts           # MongoDB singleton connection
│   ├── auth.ts         # JWT sign/verify helpers
│   ├── middleware.ts    # Route protection middleware
│   └── validations.ts  # Zod schemas
├── models/
│   ├── User.ts
│   ├── Test.ts
│   └── Progress.ts
└── middleware.ts       # Next.js edge middleware
```

---

## Roles

- **student** — default role, access to tests, games, leaderboard
- **admin** — full access including admin panel (CRUD for tests/questions)

---

## Default Admin Credentials (after seeding)

```
Email:    admin@kumieng.com
Password: Admin@1234
```

---

## Features

- 🏆 **XP & Leveling System** — students earn XP for completing tests
- 🔥 **Daily Streaks** — motivation through streak tracking
- 📊 **Analytics** — score trends and time efficiency charts for parents/teachers
- 🎮 **Word Match Game** — interactive vocabulary mini-game
- 🥇 **Leaderboard** — top 10 students with avatars
- 🛡️ **JWT Auth** — httpOnly cookie-based auth (no localStorage)
- 📱 **Kids-First Design** — high contrast, large fonts, 3D buttons, animations
