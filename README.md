# TasteNova-Core

Hyperlocal ONDC-compliant home-cooked food delivery suite consisting of a User Web PWA, Flutter Mobile App, Home Chef Kitchen Dashboard, Platform Admin Panel, and ONDC Beckn v1.2 Backend API.

See [`PRD.md`](./PRD.md) for the full product architecture and [`schema.sql`](./schema.sql) for the PostgreSQL / PostGIS (Supabase) database schema.

---

## Applications & Local Links

| Service | Directory | Tech Stack | Local URL | Start Command |
|---|---|---|---|---|
| **ONDC Backend & Command Center** | [`ondc_backend`](./ondc_backend) | Node.js, Express, Socket.io | http://localhost:5000 | `cd ondc_backend && npm start` |
| **Admin Panel** | [`admin_panel`](./admin_panel) | React, Vite, Tailwind CSS | http://localhost:3000 | `cd admin_panel && npm run dev` |
| **Kitchen Dashboard** | [`kitchen_web`](./kitchen_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3001 | `cd kitchen_web && npm run dev` |
| **User Web PWA** | [`user_web`](./user_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3002 | `cd user_web && npm run dev` |
| **User Mobile App** | [`user_app`](./user_app) | Flutter (Dart) | — | `cd user_app && flutter run` |

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **Flutter SDK** (only needed if running `user_app`)
- **Supabase** project (configured via `ondc_backend/.env`)

---

## Quick Start (Run Locally)

### 1. Install dependencies

```bash
cd ondc_backend && npm install
cd ../admin_panel && npm install
cd ../kitchen_web && npm install
cd ../user_web && npm install
```

### 2. Configure environment variables

Create `ondc_backend/.env` with your Supabase, ONDC, and port settings (default `PORT=5000`).  
*(`.env` files are excluded from Git via `.gitignore`.)*

### 3. Start all 4 web/API servers

Run each in a separate terminal from the repository root:

```bash
# Terminal 1 — Backend API & Command Center (Port 5000)
cd ondc_backend && npm start

# Terminal 2 — Admin Panel (Port 3000)
cd admin_panel && npm run dev

# Terminal 3 — Kitchen Dashboard (Port 3001)
cd kitchen_web && npm run dev

# Terminal 4 — User Web PWA (Port 3002)
cd user_web && npm run dev
```

Once running, open:
- Backend Command Center: http://localhost:5000
- Admin Panel: http://localhost:3000
- Kitchen Dashboard: http://localhost:3001
- User Web PWA: http://localhost:3002

### 4. Run the Flutter Mobile App (optional)

```bash
cd user_app
flutter pub get
flutter run
```

---

## Repository Structure

```text
TasteNova-Core/
├── ondc_backend/   # Express + Socket.io ONDC Beckn v1.2 backend & command center
├── admin_panel/    # React + Vite platform admin dashboard
├── kitchen_web/    # React + Vite home chef & delivery partner dashboard
├── user_web/       # React + Vite customer PWA (includes vercel.json)
├── user_app/       # Flutter iOS/Android mobile app
├── PRD.md          # Production PRD v2.1
└── schema.sql      # Supabase PostgreSQL + PostGIS schema
```
