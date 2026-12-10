# TasteNova-Core

**TasteNova** (*Home-Cooked Goodness, Delivered*) is an end-to-end, ONDC-compliant (Beckn v1.2) hyperlocal home-cooked food delivery suite. It connects verified local home chefs, cloud kitchens, and restaurants with nearby customers through a User Web PWA, a Flutter mobile app, a Home Chef Kitchen Dashboard, a Platform Admin Panel, and a real-time ONDC Backend API.

See [`PRD.md`](./PRD.md) for the full product specification and [`schema.sql`](./schema.sql) for the Supabase (PostgreSQL + PostGIS) database schema.

---

## Live Public Demos (GitHub Pages)

- **Demo Portal**: https://taruntej081.github.io/TasteNova-Core/
- **User Web PWA**: https://taruntej081.github.io/TasteNova-Core/user-web/
- **Kitchen Dashboard**: https://taruntej081.github.io/TasteNova-Core/kitchen-web/
- **Admin Panel**: https://taruntej081.github.io/TasteNova-Core/admin-panel/

> *(Note: The Node.js/Socket.io `ondc_backend` runs locally or on a Node host; the GitHub Pages links above serve the interactive frontend demos.)*

---

## How TasteNova Works

![How TasteNova Works](./docs/assets/how-tastenova-works.jpg)

### 5 Simple Steps to Order
1. **Choose a Home Kitchen** — Pick from verified home kitchens near you.
2. **Select Your Favorite Meal** — Explore homemade breakfast, lunch, dinner, snacks, biryani, curries, rotis, and more.
3. **Share Your Delivery Location** — Enter your delivery address or auto-detect via GPS / MapmyIndia Mappls eLoc.
4. **6 KM Radius Verification & Secure Payment** — Orders are verified within a **6 KM** radius of the selected TasteNova kitchen (with extended 6–12+ KM delivery available on chef approval). Pay safely via **UPI, Paytm, GPay, PhonePe, or Razorpay**.
5. **Fresh Food Delivered to Your Doorstep** — Prepared fresh by your home chef and delivered hot and hygienic to your doorstep.

### Schedule Your Order (Pre-Order Slots)
Because good homemade food takes time, TasteNova supports scheduled meal slots:
1. **Choose Date & Time** — Pick your preferred date and delivery time slot.
2. **Food is Cooked Fresh** — Your meal is prepared fresh by your home chef at the scheduled time.
3. **On-Time Delivery** — Our delivery partner picks up and delivers your order right on time.
4. **Enjoy Fresh & Homely Meal** — Enjoy homemade food at the exact time you scheduled.

![TasteNova 5 Simple Steps](./docs/assets/tastenova-5-steps.jpg)

---

## Platform & Technical Operations

### 1. Customer Discovery & Dynamic Pricing (`user_web` / `user_app`)
- **Authentication & Location**: Phone OTP login + GPS / MapmyIndia Mappls eLoc location detection.
- **Hyperlocal Feed**: Strict **6 KM** primary radius (extendable to 6–9 KM and 9–12+ KM with chef approval and ₹250 MOV), alongside Weather & Mood meal recommendations.
- **Delivery Pricing & BATCH Savings**:
  | Distance | Base Fee | BATCH Discount | Chef Approval |
  |---|---|---|---|
  | 0–3 KM | ₹35 | -₹15 (₹20) | Auto |
  | 3–6 KM | ₹45 | -₹15 (₹30) | Auto |
  | 6–9 KM | ₹45 + ₹10/extra KM | -₹15 | Required |
  | 9–12+ KM | ₹45 + ₹10/extra KM | -₹15 | Required (MOV ₹250) |

### 2. Real-Time Kitchen & Delivery Dispatch (`ondc_backend` + `kitchen_web`)
- When a customer places an order, `user_web` emits `place_new_order` over Socket.io to `ondc_backend` (Port 5000).
- `ondc_backend` broadcasts `new_order_received` to `kitchen_web` (Port 3001) and emits `order_status_changed` (`confirmed`) back to the customer.
- As the home chef prepares and dispatches the meal, `kitchen_web` emits `update_order_status` (`confirmed` → `cooking` → `out_for_delivery` → `delivered`), updating the customer's live order tracker, ETA, and rider details in real time.
- `ondc_backend` also handles ONDC Beckn v1.2 proxy routes, geofencing, signing, and security/settlement workflows, and hosts the Central Startup Command & Control Center at `http://localhost:5000`.

### 3. Platform Governance & Unit Economics (`admin_panel`)
The Admin Panel (`admin_panel`) oversees platform operations, statutory FSSAI compliance, and settlements under TasteNova's unit economics:
- **Chef Commission**: 16% of food order value
- **Customer Platform Fee**: ₹8 fixed per order
- **Delivery Margin**: ₹5–15 per order
- **Tip Processing**: 5% fee (95% goes to the chef)

---

## Applications & Local Links

| Service | Directory | Tech Stack | Local URL | Start Command |
|---|---|---|---|---|
| **ONDC Backend & Command Center** | [`ondc_backend`](./ondc_backend) | Node.js, Express, Socket.io | http://localhost:5000 | `cd ondc_backend && npm start` |
| **Admin Panel** | [`admin_panel`](./admin_panel) | React, Vite, Tailwind CSS | http://localhost:3000 | `cd admin_panel && npm run dev` |
| **Kitchen Dashboard** | [`kitchen_web`](./kitchen_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3001 | `cd kitchen_web && npm run dev` |
| **User Web PWA** | [`user_web`](./user_web) | React, Vite, Tailwind CSS, Socket.io | http://localhost:3002 | `cd user_web && npm run dev` |
| **User Mobile App** | [`user_app`](./user_app) | Flutter (Dart) | — | `cd user_app && flutter run` |

> **Deploy a Public Demo:** To publish `user_web` to a permanent Vercel URL, run:
> ```bash
> vercel login
> vercel --cwd user_web --prod
> ```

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
├── docs/assets/    # TasteNova workflow infographics
├── ondc_backend/   # Express + Socket.io ONDC Beckn v1.2 backend & command center
├── admin_panel/    # React + Vite platform admin dashboard
├── kitchen_web/    # React + Vite home chef & delivery partner dashboard
├── user_web/       # React + Vite customer PWA (includes vercel.json)
├── user_app/       # Flutter iOS/Android mobile app
├── PRD.md          # Production PRD v2.1
└── schema.sql      # Supabase PostgreSQL + PostGIS schema
```
