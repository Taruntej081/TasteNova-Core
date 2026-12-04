# 🍽️ TasteNova — Production PRD v2.1

> **Full Architecture & Blueprint:** Hyperlocal ONDC Home-Cooked Food Delivery Suite with HeroUI v3 Design System

---

## System Goal
Build an end-to-end, ONDC-compliant, hyperlocal home-cooked food delivery suite (User App PWA + Flutter Mobile, Home Chef Kitchen Dashboard, Admin Panel, ONDC Beckn v1.2 Proxy) with MapmyIndia Mappls driving distance calculation per kitchen, statutory FSSAI compliance, Weather & Mood AI recommendation engine, and a 16% commission model.

---

## 1. System Architecture & Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| User Frontend | React + Vite + Tailwind CSS v4 + HeroUI v3 | User Web PWA (Port 3002) |
| Mobile App | Flutter (Dart v3.12, SDK v3.44) | iOS & Android Native |
| Kitchen Dashboard | React + Refine.dev | Chef operations (Port 3001) |
| Admin Panel | React + Refine.dev | Platform admin (Port 3000) |
| Backend API | Node.js + Express + Socket.io | ONDC Proxy & APIs (Port 5000) |
| Database | Supabase (PostgreSQL + PostGIS) | All platform data |
| Real-time | Supabase Realtime + Socket.io | WebSocket order updates |
| Maps | **MapmyIndia Mappls / Ola Maps** | Routing, geocoding, eLoc search |
| Payments | Razorpay + 0% MDR UPI Intent | Payment processing |
| Network | ONDC Beckn v1.2 | Open commerce network |
| SMS OTP | MSG91 / Twilio | Phone verification |

---

## 2. Front-Page & User Flow Architecture

```
                    ┌──────────────────────────────────────────┐
                    │  1. Authentication (Phone OTP Login)     │
                    └────────────────────┬─────────────────────┘
                                         │
                    ┌────────────────────▼─────────────────────┐
                    │ 2. Location Detection Engine             │
                    │   - Auto-Detect via GPS (Mappls eLoc)   │
                    │   - Manual Search / Saved Address        │
                    └────────────────────┬─────────────────────┘
                                         │
  ┌──────────────────────────────────────┴──────────────────────────────────────┐
  │                           3. DYNAMIC FRONT PAGE                             │
  ├─────────────────────────────────────────────────────────────────────────────┤
  │ [Header] Live Location | Search Bar (Dishes, Kitchens) | Mood/Weather Badge   │
  ├─────────────────────────────────────────────────────────────────────────────┤
  │ [Instant vs. Pre-Order Toggle]                                              │
  │   ├── ⚡ Instant Order (Immediate Dispatch - 30-45 mins)                     │
  │   └── 📅 Pre-Order / Scheduled Meal Slots (Lunch, Dinner, Parties)         │
  ├─────────────────────────────────────────────────────────────────────────────┤
  │ [Category Filters Hub]                                                      │
  │   ├── 👩‍🍳 Home Chefs | ☁️ Cloud Kitchens | 🏛️ Restaurants | 🎉 Party Orders │
  │   └── 🍲 Multi-Cuisine Thalis | Quick Bites | Healthy Meals                 │
  ├─────────────────────────────────────────────────────────────────────────────┤
  │ [Contextual Recommendations Engine]                                         │
  │   ├── 🌦️ "Weather & Mood Pitch" (e.g., Rain = Hot Pakodas & Masala Chai)    │
  │   └── 💡 "What's On Your Mind / Should I Suggest A Meal?"                   │
  ├─────────────────────────────────────────────────────────────────────────────┤
  │ [Nearby Kitchen Feed (Strict 6 – 9 KM Dynamic Radius)]                       │
  │   ├── Top-Rated Home Chefs & Kitchen Cards                                  │
  │   └── Live ETA + Mappls Driving Distance + Dynamic Pricing Surcharge        │
  └─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Brand Identity & Design System Tokens

```css
@theme {
  --color-primary-50: #FFF8F0;
  --color-primary-500: #FF5722; /* Warm Amber Glow */
  --color-primary-600: #E05A00;
  --color-surface-light: #FFFDF9; /* Porcelain Light */
  --color-surface-card: #FFFFFF;
  --color-accent-gold: #FFB300;
  
  --radius-card: 20px;
  --radius-chip: 999px;
  
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes springPop {
  0% { transform: scale(0.92) translateY(8px); opacity: 0; }
  70% { transform: scale(1.02) translateY(-2px); }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 12px rgba(255, 87, 34, 0.2); }
  50% { box-shadow: 0 0 24px rgba(255, 87, 34, 0.5); }
}
```

---

## 4. Delivery Pricing Matrix

| Distance | Fee | BATCH Savings | Chef Approval |
|---|---|---|---|
| 0–3 KM | ₹35 | -₹15 = ₹20 | Auto |
| 3–6 KM | ₹45 | -₹15 = ₹30 | Auto |
| 6–9 KM | ₹45 + ₹10/extra KM | -₹15 | Required |
| 9–12+ KM | ₹45 + ₹10/extra KM | -₹15 | Required (MOV ₹250) |

---

## 5. Revenue & Financial Unit Economics

| Stream | Rate |
|---|---|
| Chef Commission | 16% of food order value |
| Customer Platform Fee | ₹8 fixed per order |
| Delivery Margin | ₹5–15 per order |
| Tip Processing | 5% (chef gets 95%) |

---

## 6. Quick Start (Dev)

```powershell
cd ondc_backend && npm install && npm start         # Port 5000
cd admin_panel  && npm install && npm run dev       # Port 3000
cd kitchen_web  && npm install && npm run dev       # Port 3001
cd user_web     && npm install && npm run dev       # Port 3002
```

**Test Credentials:** `+91 9876543210` → `123456`

---

*PRD Version 2.1 | August 2026 | TasteNova Architecture Team*
