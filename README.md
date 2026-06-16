# Algonexz 🚀

**India's Next Generation Developer Ecosystem**

> Learn. Build. Compete. Get Certified.

---

## Overview

Algonexz is a full-stack developer education platform featuring:
- 🎓 **Cinematic 3D Courses** — interactive learning with visualizations
- 💻 **1200+ Code Challenges** — browser-based IDE, 20+ languages
- ⚡ **Hackathons** — real prize pools, direct hiring pipeline
- 🤖 **AlgoBot AI Mentor** — personalized learning paths
- 🏆 **Gamified Leaderboard** — XP, streaks, badges
- 🎖️ **Industry Certificates** — verified by 300+ companies
- 👔 **Career Launchpad** — mock interviews, referrals, placements

---

## Project Structure

```
algonexz/
├── client/          # Next.js 15 frontend (port 3000)
├── server/          # Node.js + Express backend (port 5000)
├── admin/           # Vite + React admin panel (port 3001)
├── docker-compose.yml
└── package.json     # Root scripts
```

---

## Tech Stack

| Layer        | Technology                                   |
|--------------|----------------------------------------------|
| Frontend     | Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion |
| Code Editor  | Monaco Editor (@monaco-editor/react)          |
| 3D / Canvas  | Three.js, React Three Fiber, React Three Drei |
| State        | Zustand                                       |
| Charts       | Recharts                                      |
| Backend      | Node.js, Express.js                           |
| Database     | PostgreSQL + Prisma ORM                       |
| Auth         | JWT, bcryptjs (+ Google/GitHub OAuth ready)   |
| Storage      | Cloudinary / AWS S3                           |
| Payments     | Razorpay + Stripe                             |
| Admin        | Vite + React + Recharts                       |
| Deployment   | Vercel (client), Docker + AWS (server)        |

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- PostgreSQL running locally (or use Docker)
- npm 9+

### 2. Install all dependencies

```bash
npm run install:all
```

Or manually:
```bash
cd client && npm install
cd ../server && npm install
cd ../admin && npm install
```

### 3. Configure environment

```bash
cd server
cp .env.example .env
# Edit .env with your DB URL, JWT_SECRET, etc.
```

Minimum required in `server/.env`:
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/algonexz"
JWT_SECRET=your_super_secret_key
PORT=5000
CLIENT_URL=http://localhost:3000
```

### 4. Set up the database

```bash
cd server
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Run in development

**Option A — All at once (from root):**
```bash
npm install          # installs concurrently
npm run dev          # starts client (3000), server (5000), admin (3001)
```

**Option B — Separately:**
```bash
# Terminal 1
cd client && npm run dev

# Terminal 2
cd server && npm run dev

# Terminal 3
cd admin && npm run dev
```

### 6. Docker (optional)

```bash
# Start PostgreSQL only
docker-compose up postgres -d

# Or run everything with Docker
docker-compose up
```

---

## Pages & Routes

### Client (localhost:3000)

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, features, previews |
| `/courses` | Course catalog with filters |
| `/challenges` | Problem set with search & filters |
| `/challenges/[id]` | Code editor + problem statement |
| `/hackathons` | Hackathon listings |
| `/leaderboard` | Global rankings |
| `/dashboard` | User dashboard (XP, progress, badges) |
| `/algobot` | AI mentor chat interface |
| `/login` | Sign in (email + Google/GitHub OAuth) |
| `/register` | Sign up |

### Admin (localhost:3001)

| Route | Description |
|-------|-------------|
| `/` | Platform analytics dashboard |
| `/users` | User management (roles, suspend, delete) |
| `/courses` | Course CRUD (publish/draft) |
| `/challenges` | Problem management |
| `/hackathons` | Hackathon lifecycle management |
| `/certificates` | Issue & verify certificates |

### API (localhost:5000)

| Endpoint | Description |
|----------|-------------|
| `POST /api/users/register` | Register |
| `POST /api/users/login` | Login (returns JWT) |
| `GET /api/users/me` | Current user profile |
| `GET /api/courses` | List courses |
| `POST /api/courses/:id/enroll` | Enroll in course |
| `GET /api/challenges` | List problems |
| `POST /api/challenges/:id/submit` | Submit solution |
| `GET /api/hackathons` | List hackathons |
| `POST /api/hackathons/:id/register` | Register for hackathon |
| `GET /api/leaderboard` | Global leaderboard |
| `GET /api/certificates/verify/:id` | Verify certificate |

---

## Database Schema

Key models in `server/prisma/schema.prisma`:

- **User** — profile, XP, streak, level, role
- **Course** → **Module** → **Lesson** — course content hierarchy
- **Enrollment** — user ↔ course with progress tracking
- **Problem** — coding challenges with starter code & test cases
- **Submission** — code submissions with verdict & runtime
- **Hackathon** → **HackathonEntry** — event lifecycle
- **Certificate** — blockchain-verifiable credential
- **Badge** → **UserBadge** — gamification
- **Notification** — in-app notifications

---

## Environment Variables Reference

See `server/.env.example` for the full list. Key ones:

```env
DATABASE_URL          # PostgreSQL connection string
JWT_SECRET            # Secret for signing JWTs
CLOUDINARY_*          # For avatar/thumbnail uploads
RAZORPAY_KEY_ID       # For Indian payments
STRIPE_SECRET_KEY     # For international payments
GOOGLE_CLIENT_ID      # For Google OAuth
GITHUB_CLIENT_ID      # For GitHub OAuth
```

---

## Deployment

### Frontend (Vercel)
```bash
cd client
vercel deploy
```

Set `NEXT_PUBLIC_API_URL` environment variable in Vercel dashboard.

### Backend (AWS / Railway / Render)
```bash
cd server
# Push to your hosting provider
# Ensure DATABASE_URL and JWT_SECRET are set
```

### Database (Supabase / Neon / AWS RDS)
Use any PostgreSQL-compatible provider. Update `DATABASE_URL` accordingly.

---

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/awesome-feature`)
3. Commit changes (`git commit -m 'Add awesome feature'`)
4. Push to branch (`git push origin feature/awesome-feature`)
5. Open a Pull Request

---

## License

MIT © 2026 Algonexz Technologies Pvt. Ltd.
