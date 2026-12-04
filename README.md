# TasteNova-Core

**TasteNova** is an end-to-end, ONDC-compliant (Beckn v1.2) hyperlocal home-cooked food delivery suite. It connects local home chefs, cloud kitchens, and restaurants with nearby customers through a User Web PWA, a Flutter mobile app, a Home Chef Kitchen Dashboard, a Platform Admin Panel, and a real-time ONDC Backend API.

See [`PRD.md`](./PRD.md) for the full product specification and [`schema.sql`](./schema.sql) for the Supabase (PostgreSQL + PostGIS) database schema.

---

## How Operations Work

### 1. Customer Discovery & Ordering (`user_web` / `user_app`)
1. **Authentication & Location**: Customers sign in with Phone OTP and detect their location via GPS / MapmyIndia Mappls eLoc.
2. **Hyperlocal Feed**: Kitchens are filtered within a **6–9 KM dynamic radius** (extendable to 9–12+ KM with chef approval and a ₹250 minimum order value), alongside Weather & Mood contextual meal recommendations.
3. **Order Modes**: Customers choose between **Instant Order** (30–45 mins) or **Pre-Order / Scheduled Meal Slots** (Lunch, Dinner, Parties).
4. **Delivery Pricing & BATCH Savings**:
   | Distance | Base Fee | BATCH Discount | Chef Approval |
   |---|---|---|---|
   | 0–3 KM | ₹35 | -₹15 (₹20) | Auto |
   | 3–6 KM | ₹45 | -₹15 (₹30) | Auto |
   | 6–9 KM | ₹45 + ₹10/extra KM | -₹15 | Required |
   | 9–12+ KM | ₹45 + ₹10/extra KM | -₹15 | Required (MOV ₹250) |
5. **Payments**: Supports Razorpay and 0% MDR UPI Intent.

### 2. Real-Time Kitchen & Delivery Dispatch (`ondc_backend` + `kitchen_web`)
1. When a customer places an order, `user_web` emits `place_new_order` over Socket.io to `ondc_backend`.
2. `ondc_backend` broadcasts `new_order_received` to `kitchen_web` and emits `order_status_changed` (`confirmed`) back to the customer.
3. As the home chef prepares and dispatches the meal, `kitchen_web` emits `update_order_status` (`confirmed` → `cooking` → `out_for_delivery` → `delivered`), updating the customer's live order tracker, ETA, and rider details in real time.
4. `ondc_backend` also handles ONDC Beckn v1.2 proxy routes, geofencing, signing, and security/settlement workflows, and hosts the Central Startup Command & Control Center at `http://localhost:5000`.

### 3. Platform Governance & Unit Economics (`admin_panel`)
The Admin Panel (`admin_panel`) oversees platform operations, compliance (statutory FSSAI), and settlements under TasteNova's unit economics:
- **Chef Commission**: 16% of food order value
- **Customer Platform Fee**: ₹8 fixed per order
- **Delivery Margin**: ₹5–15 per order
- **Tip Processing**: 5% fee (95% goes to the chef)

---

## Live Demo & Local Links

> **Temporary Public Demo Links** (via `localhost.run` SSH tunnels — active while the local servers & tunnels remain running):
> - **User Web PWA**: https://85b3dd0fd53f57.app.lhr.life
> - **Kitchen Dashboard**: https://108085e47997b1.app.lhr.life
> - **Admin Panel**: https://7307f31569e1f4.app.lhr.life
> - **ONDC Backend & Command Center**: https://ac4ee9a2ba2ffe.app.lhr.life
>
> For a **permanent** public deployment of `user_web`, run:
> ```bash
> vercel login
> vercel --cwd user_web --prod
> ```

| Service | Directory | Tech Stack | Local URL | Start Command |
|---|---|---|---|---|
| **ONDC Backend & Command Center** | [`ondc_backend`](./ondc_backend) | Node.js, Express, Socket.io | http://localhost:5000 | `cd ondc_backend && npm start` |
| **Admin Panel** | [`admin_panel`](./admin_panel) | React, Vite, Tailwind CSS | http://localhost:3000 | `cd admin_panel && npm run dev` |
| **Kitchen Dashboard** | [`kitchen_web`](./kitchen_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3001 | `cd kitchen_web && npm run dev` |
| **User Web PWA** | [`user_web`](./user_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3002 | `cd user_web && npm run dev` |
| **User Mobile App** | [`user_app`](./user_app) | Flutter (Dart) | — | `cd user_app && flutter run` |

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
