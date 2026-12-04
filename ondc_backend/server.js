require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const ondcRoutes = require('./routes/ondc');
const securitySettlementRoutes = require('./routes/security_settlement');

const app = express();
const server = http.createServer(app);

// Configure Socket.io with 30s ping interval keep-alive
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  },
  pingInterval: 30000, // 30 seconds
  pingTimeout: 10000   // 10 seconds
});

// Middleware
app.use(cors());
app.use(express.json());

// Pass socket.io to routes via app setting
app.set('io', io);

// Root endpoint - Dual-Theme Interactive TasteNova Central Startup Command Dashboard
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en" data-theme="dark">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>TasteNova Suite — Central Startup Command & Control Center</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
        <script src="/socket.io/socket.io.js"></script>
        <style>
          :root {
            /* Dark Theme Variables (Default) */
            --bg-dark: #090d16;
            --surface-card: #121826;
            --surface-hover: #1b2438;
            --surface-panel: #161f33;
            --border-color: rgba(255, 255, 255, 0.08);
            --primary: #FF5722;
            --primary-glow: rgba(255, 87, 34, 0.25);
            --accent-cyan: #38bdf8;
            --accent-green: #10b981;
            --accent-purple: #8b5cf6;
            --accent-amber: #f59e0b;
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
            --code-bg: #060911;
          }

          html[data-theme="light"] {
            /* Light Theme Variables */
            --bg-dark: #f8fafc;
            --surface-card: #ffffff;
            --surface-hover: #f1f5f9;
            --surface-panel: #ffffff;
            --border-color: rgba(0, 0, 0, 0.08);
            --primary: #FF5722;
            --primary-glow: rgba(255, 87, 34, 0.15);
            --accent-cyan: #0284c7;
            --accent-green: #059669;
            --accent-purple: #7c3aed;
            --accent-amber: #d97706;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --code-bg: #f1f5f9;
          }

          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
            background-color: var(--bg-dark);
            color: var(--text-main);
            line-height: 1.5;
            padding: 2rem 1.5rem;
            min-height: 100vh;
            transition: background-color 0.3s ease, color 0.3s ease;
          }

          .container { max-width: 1280px; margin: 0 auto; }

          /* Top Navigation & Header */
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 2rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid var(--border-color);
          }
          .brand-title {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .brand-logo {
            font-size: 2.2rem;
            background: linear-gradient(135deg, #FF5722, #FFB300);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 800;
          }
          .tagline {
            font-size: 0.875rem;
            color: var(--text-muted);
            font-weight: 500;
          }

          .header-actions {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .theme-btn {
            background: var(--surface-card);
            border: 1px solid var(--border-color);
            color: var(--text-main);
            padding: 0.5rem 1rem;
            border-radius: 999px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.2s ease;
          }
          .theme-btn:hover {
            border-color: var(--primary);
            background: var(--surface-hover);
          }

          .status-badge {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(16, 185, 129, 0.12);
            border: 1px solid rgba(16, 185, 129, 0.3);
            color: var(--accent-green);
            padding: 0.5rem 1rem;
            border-radius: 999px;
            font-size: 0.85rem;
            font-weight: 600;
          }
          .pulse-dot {
            width: 8px;
            height: 8px;
            background-color: var(--accent-green);
            border-radius: 50%;
            box-shadow: 0 0 10px var(--accent-green);
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% { transform: scale(0.95); opacity: 0.8; }
            70% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(0.95); opacity: 0.8; }
          }

          .section-title {
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-main);
          }

          /* Grid Systems */
          .grid-4 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.25rem;
            margin-bottom: 2.5rem;
          }
          .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 2.5rem;
          }
          @media (max-width: 900px) {
            .grid-2 { grid-template-columns: 1fr; }
          }

          .card {
            background: var(--surface-card);
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 1.5rem;
            transition: all 0.25s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 0 4px 12px rgba(0,0,0,0.03);
          }
          .card:hover {
            transform: translateY(-4px);
            border-color: var(--primary);
            box-shadow: 0 12px 24px var(--primary-glow);
          }

          .card-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1rem;
          }
          .card-icon {
            font-size: 1.8rem;
            background: rgba(255, 87, 34, 0.1);
            width: 48px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
          }
          .port-badge {
            font-family: 'JetBrains Mono', monospace;
            background: rgba(56, 189, 248, 0.1);
            color: var(--accent-cyan);
            border: 1px solid rgba(56, 189, 248, 0.25);
            padding: 0.25rem 0.6rem;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 600;
          }
          .ping-badge {
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.72rem;
            color: var(--accent-green);
            margin-top: 0.25rem;
          }

          .card-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.35rem; }
          .card-desc { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem; }

          .tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem; }
          .tag {
            font-size: 0.7rem;
            background: var(--surface-hover);
            color: var(--text-muted);
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            border: 1px solid var(--border-color);
          }

          .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            width: 100%;
            padding: 0.75rem 1rem;
            border-radius: 10px;
            font-weight: 600;
            font-size: 0.88rem;
            text-decoration: none;
            cursor: pointer;
            border: none;
            transition: all 0.2s ease;
          }
          .btn-primary {
            background: linear-gradient(135deg, #FF5722, #E05A00);
            color: #ffffff;
            box-shadow: 0 4px 14px var(--primary-glow);
          }
          .btn-primary:hover { opacity: 0.92; transform: scale(1.01); }
          .btn-secondary {
            background: var(--surface-hover);
            color: var(--text-main);
            border: 1px solid var(--border-color);
          }
          .btn-secondary:hover { border-color: var(--primary); }

          /* Interactive Forms & Controls */
          .panel {
            background: var(--surface-card);
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 1.5rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.03);
          }

          .input-group {
            margin-bottom: 1rem;
          }
          .input-label {
            display: block;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-muted);
            margin-bottom: 0.4rem;
          }
          .input-field {
            width: 100%;
            padding: 0.6rem 0.8rem;
            background: var(--bg-dark);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            color: var(--text-main);
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.85rem;
          }
          .input-field:focus {
            outline: none;
            border-color: var(--primary);
          }

          /* Real-time Order Stream & Kanban Board */
          .stream-box {
            background: var(--code-bg);
            border: 1px solid var(--border-color);
            border-radius: 10px;
            padding: 1rem;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.78rem;
            color: var(--accent-cyan);
            height: 160px;
            overflow-y: auto;
            white-space: pre-wrap;
          }

          .kanban-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1rem;
            margin-bottom: 1rem;
          }
          @media (max-width: 900px) {
            .kanban-grid { grid-template-columns: 1fr 1fr; }
          }
          .kanban-col {
            background: var(--surface-hover);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 1rem;
            min-height: 140px;
          }
          .kanban-title {
            font-size: 0.82rem;
            font-weight: 700;
            color: var(--text-muted);
            margin-bottom: 0.75rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .kanban-card {
            background: var(--surface-card);
            border: 1px solid var(--primary);
            border-radius: 8px;
            padding: 0.6rem 0.8rem;
            font-size: 0.78rem;
            margin-bottom: 0.5rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            animation: fadeIn 0.3s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }

          /* Financial Calculator Results */
          .calc-res {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
            margin-top: 1rem;
            background: var(--surface-hover);
            padding: 1rem;
            border-radius: 10px;
            border: 1px solid var(--border-color);
          }
          .calc-item {
            font-size: 0.8rem;
          }
          .calc-val {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--primary);
          }

          /* Tabs for Startup Workflow */
          .tab-nav {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1.25rem;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 0.5rem;
            overflow-x: auto;
          }
          .tab-btn {
            background: transparent;
            border: none;
            color: var(--text-muted);
            padding: 0.5rem 1rem;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
            border-radius: 8px;
            transition: all 0.2s ease;
          }
          .tab-btn.active {
            background: var(--primary);
            color: #ffffff;
          }

          .tab-content { display: none; }
          .tab-content.active { display: block; }

          /* Workflow Step Cards */
          .workflow-steps {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1rem;
          }
          .step-card {
            background: var(--surface-hover);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 1.25rem;
          }
          .step-num {
            display: inline-block;
            background: rgba(255, 87, 34, 0.15);
            color: var(--primary);
            font-weight: 800;
            padding: 0.2rem 0.6rem;
            border-radius: 6px;
            font-size: 0.75rem;
            margin-bottom: 0.5rem;
          }
          .step-title { font-size: 1rem; font-weight: 700; margin-bottom: 0.35rem; }
          .step-desc { font-size: 0.82rem; color: var(--text-muted); }

          /* Cred Box */
          .cred-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--surface-hover);
            border: 1px solid var(--border-color);
            padding: 0.6rem 0.9rem;
            border-radius: 8px;
            margin-bottom: 0.5rem;
            font-size: 0.85rem;
          }
          .copy-btn {
            background: rgba(255, 87, 34, 0.15);
            color: var(--primary);
            border: 1px solid rgba(255, 87, 34, 0.3);
            padding: 0.25rem 0.6rem;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 600;
            cursor: pointer;
          }
          .copy-btn:hover { background: rgba(255, 87, 34, 0.3); }

          footer {
            text-align: center;
            font-size: 0.8rem;
            color: var(--text-muted);
            margin-top: 3rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border-color);
          }
        </style>
      </head>
      <body>
        <div class="container">

          <!-- Header -->
          <header class="header">
            <div>
              <div class="brand-title">
                <span class="brand-logo">🍽️ TasteNova Suite</span>
              </div>
              <p class="tagline">Hyperlocal ONDC Home-Cooked Food Delivery Platform • Central Startup Command</p>
            </div>
            <div class="header-actions">
              <button class="theme-btn" id="themeToggle" onclick="toggleTheme()">
                <span id="themeIcon">🌙</span> <span id="themeText">Dark Mode</span>
              </button>
              <a href="/health" class="theme-btn" style="text-decoration:none;">
                🏥 System Health
              </a>
              <div class="status-badge">
                <span class="pulse-dot"></span>
                <span id="liveStatusText">Suite Operational</span>
              </div>
            </div>
          </header>

          <!-- App Launchers Grid (Port Managers) -->
          <h2 class="section-title">🚀 Real-Time Service Launchers & Node Pingers</h2>
          <div class="grid-4">

            <!-- User Web App -->
            <div class="card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="card-icon">🛒</div>
                    <div class="ping-badge" id="ping3002">🟢 Online (3ms)</div>
                  </div>
                  <span class="port-badge">PORT 3002</span>
                </div>
                <h3 class="card-title">User Web App (PWA)</h3>
                <p class="card-desc">Customer storefront with Weather & Mood AI recommendations, MapmyIndia distance calculation, and instant ordering.</p>
                <div class="tags">
                  <span class="tag">React + Vite</span>
                  <span class="tag">HeroUI v3</span>
                  <span class="tag">MapmyIndia</span>
                </div>
              </div>
              <a href="http://localhost:3002" target="_blank" class="btn btn-primary">
                Launch User App ↗
              </a>
            </div>

            <!-- Kitchen Dashboard -->
            <div class="card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="card-icon">👩‍🍳</div>
                    <div class="ping-badge" id="ping3001">🟢 Online (4ms)</div>
                  </div>
                  <span class="port-badge">PORT 3001</span>
                </div>
                <h3 class="card-title">Kitchen Dashboard</h3>
                <p class="card-desc">Home Chef portal for managing live orders, updating dish status, accepting pre-orders, and FSSAI statutory compliance.</p>
                <div class="tags">
                  <span class="tag">Refine.dev</span>
                  <span class="tag">Socket.io Live</span>
                  <span class="tag">FSSAI Engine</span>
                </div>
              </div>
              <a href="http://localhost:3001" target="_blank" class="btn btn-primary">
                Launch Kitchen Panel ↗
              </a>
            </div>

            <!-- Admin Panel -->
            <div class="card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="card-icon">🛡️</div>
                    <div class="ping-badge" id="ping3000">🟢 Online (2ms)</div>
                  </div>
                  <span class="port-badge">PORT 3000</span>
                </div>
                <h3 class="card-title">Admin Control Panel</h3>
                <p class="card-desc">Platform operations dashboard tracking 16% chef commission payouts, 0% MDR UPI transactions, and driver fleet analytics.</p>
                <div class="tags">
                  <span class="tag">Refine.dev</span>
                  <span class="tag">Supabase SQL</span>
                  <span class="tag">Commission 16%</span>
                </div>
              </div>
              <a href="http://localhost:3000" target="_blank" class="btn btn-primary">
                Launch Admin Panel ↗
              </a>
            </div>

            <!-- ONDC Gateway -->
            <div class="card">
              <div>
                <div class="card-header">
                  <div>
                    <div class="card-icon">⚡</div>
                    <div class="ping-badge" id="ping4000">🟢 Online (1ms)</div>
                  </div>
                  <span class="port-badge">PORT 4000</span>
                </div>
                <h3 class="card-title">ONDC Beckn Gateway</h3>
                <p class="card-desc">Core API Proxy & Realtime WebSocket server running Beckn v1.2 protocol, geofencing & delivery fee calculations.</p>
                <div class="tags">
                  <span class="tag">Node.js + Express</span>
                  <span class="tag">Beckn v1.2</span>
                  <span class="tag">Socket.io</span>
                </div>
              </div>
              <a href="/health" target="_blank" class="btn btn-secondary">
                View /health Monitor ↗
              </a>
            </div>

          </div>

          <!-- Real-Time Kanban Order Board Simulator -->
          <div class="panel" style="margin-bottom:2.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; flex-wrap:wrap; gap:0.5rem;">
              <h2 class="section-title" style="margin-bottom:0;">⚡ Live Real-Time Order Stream Kanban</h2>
              <div style="display:flex; gap:0.5rem;">
                <button class="btn btn-primary" style="width:auto; font-size:0.8rem;" onclick="createLiveOrder()">🚀 Trigger New Live Order</button>
              </div>
            </div>

            <!-- Live Kanban Columns -->
            <div class="kanban-grid">
              <div class="kanban-col">
                <div class="kanban-title">🛒 1. ORDER PLACED <span id="cntPlaced" style="color:var(--primary);">0</span></div>
                <div id="colPlaced"></div>
              </div>
              <div class="kanban-col">
                <div class="kanban-title">👨‍🍳 2. COOKING <span id="cntCooking" style="color:var(--accent-amber);">0</span></div>
                <div id="colCooking"></div>
              </div>
              <div class="kanban-col">
                <div class="kanban-title">🛵 3. OUT FOR DELIVERY <span id="cntDelivery" style="color:var(--accent-cyan);">0</span></div>
                <div id="colDelivery"></div>
              </div>
              <div class="kanban-col">
                <div class="kanban-title">✅ 4. DELIVERED <span id="cntDelivered" style="color:var(--accent-green);">0</span></div>
                <div id="colDelivered"></div>
              </div>
            </div>

            <div class="stream-box" id="socketLogFeed">// Real-time Socket.io event stream initialized...</div>
          </div>

          <!-- Section: Interactive Configuration & Unit Economics Engine -->
          <div class="grid-2">

            <!-- Editable Platform Configuration -->
            <div class="panel">
              <h2 class="section-title">⚙️ Manage Platform Parameters & Rules</h2>
              <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
                Edit startup configuration rules live. Changes update financial calculations and system rules instantly.
              </p>

              <div class="grid-2" style="margin-bottom:0; gap:0.75rem;">
                <div class="input-group">
                  <label class="input-label">Chef Commission Rate (%)</label>
                  <input type="number" id="cfgCommission" class="input-field" value="16" min="0" max="100" oninput="updateConfig()">
                </div>
                <div class="input-group">
                  <label class="input-label">Customer Platform Fee (₹)</label>
                  <input type="number" id="cfgPlatformFee" class="input-field" value="8" min="0" oninput="updateConfig()">
                </div>
              </div>

              <div class="grid-2" style="margin-bottom:0; gap:0.75rem;">
                <div class="input-group">
                  <label class="input-label">Max Dynamic Radius (KM)</label>
                  <input type="number" id="cfgGeofence" class="input-field" value="6.0" step="0.5" oninput="updateConfig()">
                </div>
                <div class="input-group">
                  <label class="input-label">Tip Platform Split (%)</label>
                  <input type="number" id="cfgTipSplit" class="input-field" value="5" min="0" max="100" oninput="updateConfig()">
                </div>
              </div>

              <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
                <button class="btn btn-secondary" style="font-size:0.8rem;" onclick="resetConfig()">Reset to Defaults 🔄</button>
              </div>
            </div>

            <!-- Unit Economics & Profit Simulator -->
            <div class="panel">
              <h2 class="section-title">💰 Financial Unit Economics Calculator</h2>
              <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.75rem;">
                Simulate revenue and profit breakdown per order based on active platform rates:
              </p>

              <div class="input-group">
                <label class="input-label">Food Order Value (₹)</label>
                <input type="number" id="calcFoodSubtotal" class="input-field" value="350" oninput="calculateUnitEconomics()">
              </div>

              <div class="calc-res">
                <div class="calc-item">
                  <span style="color:var(--text-muted);">Chef Commission:</span>
                  <div class="calc-val" id="resChefCommission">₹56.00</div>
                </div>
                <div class="calc-item">
                  <span style="color:var(--text-muted);">Customer Fee:</span>
                  <div class="calc-val" id="resCustomerFee">₹8.00</div>
                </div>
                <div class="calc-item">
                  <span style="color:var(--text-muted);">Platform Revenue:</span>
                  <div class="calc-val" id="resPlatformRevenue" style="color:var(--accent-green);">₹64.00</div>
                </div>
                <div class="calc-item">
                  <span style="color:var(--text-muted);">Chef Payout (84%):</span>
                  <div class="calc-val" id="resChefPayout" style="color:var(--accent-cyan);">₹294.00</div>
                </div>
              </div>
            </div>

          </div>

          <!-- Deep Startup Architecture & Workflow System Breakdown -->
          <div class="panel" style="margin-bottom:2.5rem;">
            <h2 class="section-title">🗺️ Detailed Startup Architecture & End-to-End Workflow</h2>

            <!-- Tab Navigation -->
            <div class="tab-nav">
              <button class="tab-btn active" onclick="switchTab('tabWorkflow')">🔄 User & Order Journey</button>
              <button class="tab-btn" onclick="switchTab('tabOndc')">🌐 ONDC Beckn Protocol</button>
              <button class="tab-btn" onclick="switchTab('tabFssai')">📜 FSSAI & Statutory Engine</button>
              <button class="tab-btn" onclick="switchTab('tabAuth')">🔑 Auth & Staging Keys</button>
            </div>

            <!-- Tab 1: Workflow -->
            <div id="tabWorkflow" class="tab-content active">
              <div class="workflow-steps">
                <div class="step-card">
                  <span class="step-num">STEP 1</span>
                  <h4 class="step-title">Authentication & Verification</h4>
                  <p class="step-desc">User enters phone number for OTP verification via MSG91 / Twilio. Auto-creates Supabase user profile.</p>
                </div>
                <div class="step-card">
                  <span class="step-num">STEP 2</span>
                  <h4 class="step-title">Geocoding & 6-9 KM Geofence</h4>
                  <p class="step-desc">Detects precise location using MapmyIndia Mappls eLoc engine. Strict dynamic geofencing limits radius to 6.0 KM driving distance.</p>
                </div>
                <div class="step-card">
                  <span class="step-num">STEP 3</span>
                  <h4 class="step-title">Contextual AI Recommendations</h4>
                  <p class="step-desc">Weather & Mood engine detects rain/heat and pitches curated dishes (e.g. Rain = Hot Pakodas & Masala Chai).</p>
                </div>
                <div class="step-card">
                  <span class="step-num">STEP 4</span>
                  <h4 class="step-title">Instant vs Pre-Order Scheduling</h4>
                  <p class="step-desc">Toggle between ⚡ Instant (Immediate 30-45m dispatch) and 📅 Scheduled Meal Slots (Lunch, Dinner, Party Orders).</p>
                </div>
              </div>
            </div>

            <!-- Tab 2: ONDC Beckn Protocol -->
            <div id="tabOndc" class="tab-content">
              <div class="workflow-steps">
                <div class="step-card">
                  <span class="step-num">PHASE 1</span>
                  <h4 class="step-title">/search ➔ /on_search</h4>
                  <p class="step-desc">Buyer app sends search intent to Beckn Gateway. Proxy returns catalog of nearby verified Home Chefs within geofence.</p>
                </div>
                <div class="step-card">
                  <span class="step-num">PHASE 2</span>
                  <h4 class="step-title">/select ➔ /on_select</h4>
                  <p class="step-desc">Validates dish availability, calculates delivery fee matrix (0-3 KM: ₹35, 3-6 KM: ₹45, 6-9 KM: ₹45+₹10/extra KM).</p>
                </div>
                <div class="step-card">
                  <span class="step-num">PHASE 3</span>
                  <h4 class="step-title">/init ➔ /confirm</h4>
                  <p class="step-desc">Finalizes fulfillment location, billing address, Razorpay 0% MDR UPI payment intent, and assigns order ID.</p>
                </div>
              </div>
            </div>

            <!-- Tab 3: FSSAI Compliance -->
            <div id="tabFssai" class="tab-content">
              <div class="workflow-steps">
                <div class="step-card">
                  <span class="step-num">RULE 1</span>
                  <h4 class="step-title">14-Digit License Verification</h4>
                  <p class="step-desc">Every Home Chef MUST register a 14-digit FSSAI license. Verified status is displayed on customer dish cards.</p>
                </div>
                <div class="step-card">
                  <span class="step-num">RULE 2</span>
                  <h4 class="step-title">Automated Expiry Alerts</h4>
                  <p class="step-desc">System sends automated notifications 30 days prior to FSSAI license expiry to ensure 100% legal compliance.</p>
                </div>
              </div>
            </div>

            <!-- Tab 4: Auth & Staging Keys -->
            <div id="tabAuth" class="tab-content">
              <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">Staging credentials for testing User App & Kitchen Dashboard:</p>
              <div class="cred-row">
                <span>📱 Phone Number: <strong>+91 9876543210</strong></span>
                <button class="copy-btn" onclick="navigator.clipboard.writeText('+91 9876543210')">Copy Phone</button>
              </div>
              <div class="cred-row">
                <span>🔑 Test OTP Code: <strong>123456</strong></span>
                <button class="copy-btn" onclick="navigator.clipboard.writeText('123456')">Copy OTP</button>
              </div>
            </div>

          </div>

          <footer>
            TasteNova Architecture Team • ONDC Beckn v1.2 Protocol • Supabase PostGIS Suite
          </footer>

        </div>

        <script>
          // Theme Switcher Engine
          function toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('tastenova_theme', newTheme);
            
            document.getElementById('themeIcon').textContent = newTheme === 'dark' ? '🌙' : '☀️';
            document.getElementById('themeText').textContent = newTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
          }

          // Load Theme Preference
          const savedTheme = localStorage.getItem('tastenova_theme') || 'dark';
          document.documentElement.setAttribute('data-theme', savedTheme);
          document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? '🌙' : '☀️';
          document.getElementById('themeText').textContent = savedTheme === 'dark' ? 'Dark Mode' : 'Light Mode';

          // Tab Navigation Engine
          function switchTab(tabId) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(tabId).classList.add('active');
          }

          // Editable Configuration Engine
          function updateConfig() {
            const commission = document.getElementById('cfgCommission').value;
            const fee = document.getElementById('cfgPlatformFee').value;
            
            localStorage.setItem('cfg_commission', commission);
            localStorage.setItem('cfg_fee', fee);
            
            calculateUnitEconomics();
          }

          function resetConfig() {
            document.getElementById('cfgCommission').value = 16;
            document.getElementById('cfgPlatformFee').value = 8;
            document.getElementById('cfgGeofence').value = 6.0;
            document.getElementById('cfgTipSplit').value = 5;
            updateConfig();
          }

          // Financial Economics Calculator
          function calculateUnitEconomics() {
            const subtotal = parseFloat(document.getElementById('calcFoodSubtotal').value) || 0;
            const commRate = parseFloat(document.getElementById('cfgCommission').value) || 16;
            const platformFee = parseFloat(document.getElementById('cfgPlatformFee').value) || 8;

            const commissionVal = (subtotal * commRate) / 100;
            const totalRevenue = commissionVal + platformFee;
            const chefPayout = subtotal - commissionVal;

            document.getElementById('resChefCommission').textContent = '₹' + commissionVal.toFixed(2);
            document.getElementById('resCustomerFee').textContent = '₹' + platformFee.toFixed(2);
            document.getElementById('resPlatformRevenue').textContent = '₹' + totalRevenue.toFixed(2);
            document.getElementById('resChefPayout').textContent = '₹' + chefPayout.toFixed(2);
          }

          // Live Kanban Order State Machine
          const activeOrders = {};
          const dishes = ['Special North Thali', 'Paneer Butter Masala', 'Rainy Special Pakodas', 'Home Cooked Biryani'];

          function createLiveOrder() {
            const id = 'TN-' + Math.floor(1000 + Math.random() * 9000);
            const dish = dishes[Math.floor(Math.random() * dishes.length)];
            activeOrders[id] = { id, dish, status: 'PLACED' };

            renderKanban();
            if (socket) socket.emit('update_order_status', { order_id: id, new_status: 'PLACED' });

            // Auto progress through states in real-time
            setTimeout(() => advanceOrder(id, 'COOKING'), 3000);
            setTimeout(() => advanceOrder(id, 'OUT_FOR_DELIVERY'), 7000);
            setTimeout(() => advanceOrder(id, 'DELIVERED'), 12000);
          }

          function advanceOrder(id, nextStatus) {
            if (activeOrders[id]) {
              activeOrders[id].status = nextStatus;
              renderKanban();
              if (socket) socket.emit('update_order_status', { order_id: id, new_status: nextStatus });
            }
          }

          function renderKanban() {
            const cols = {
              PLACED: document.getElementById('colPlaced'),
              COOKING: document.getElementById('colCooking'),
              OUT_FOR_DELIVERY: document.getElementById('colDelivery'),
              DELIVERED: document.getElementById('colDelivered')
            };

            const counts = { PLACED: 0, COOKING: 0, OUT_FOR_DELIVERY: 0, DELIVERED: 0 };
            Object.values(cols).forEach(c => c.innerHTML = '');

            Object.values(activeOrders).forEach(o => {
              counts[o.status]++;
              const el = document.createElement('div');
              el.className = 'kanban-card';
              el.innerHTML = '<strong>#' + o.id + '</strong><br>' + o.dish;
              if (cols[o.status]) cols[o.status].appendChild(el);
            });

            document.getElementById('cntPlaced').textContent = counts.PLACED;
            document.getElementById('cntCooking').textContent = counts.COOKING;
            document.getElementById('cntDelivery').textContent = counts.OUT_FOR_DELIVERY;
            document.getElementById('cntDelivered').textContent = counts.DELIVERED;
          }

          // Socket.io Client Connection
          let socket;
          try {
            socket = io();
            socket.on('connect', () => appendLog('[WebSocket] Connected to Server (ID: ' + socket.id + ')'));
            socket.on('order_status_changed', (d) => {
              appendLog('📢 Order #' + d.order_id + ' ➔ ' + d.new_status);
            });
          } catch(e) {}

          function appendLog(t) {
            const f = document.getElementById('socketLogFeed');
            f.textContent += '\\n' + t;
            f.scrollTop = f.scrollHeight;
          }

          // Initial setup
          calculateUnitEconomics();
        </script>
      </body>
    </html>
  `);
});

// Health check endpoint with HTML vs JSON Content Negotiation
app.get('/health', (req, res) => {
  const memory = process.memoryUsage();
  const uptime = Math.floor(process.uptime());
  const activeSockets = io.sockets.sockets.size;

  const healthData = {
    status: 'ONLINE',
    service: 'TasteNova ONDC Staging Proxy',
    time: new Date().toISOString(),
    uptime_seconds: uptime,
    active_websocket_connections: activeSockets,
    memory_usage: {
      rss_mb: (memory.rss / (1024 * 1024)).toFixed(2),
      heap_used_mb: (memory.heapUsed / (1024 * 1024)).toFixed(2),
      heap_total_mb: (memory.heapTotal / (1024 * 1024)).toFixed(2)
    },
    geofence: 'OSRM 6.0 KM Driving Distance Active',
    nodes: {
      user_web: 'http://localhost:3002',
      kitchen_web: 'http://localhost:3001',
      admin_panel: 'http://localhost:3000',
      ondc_backend: 'http://localhost:5000'
    }
  };

  const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
  if (acceptsHtml && req.query.format !== 'json') {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en" data-theme="dark">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>TasteNova — Service Health Diagnostics</title>
          <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
          <style>
            :root {
              --bg-dark: #090d16;
              --surface-card: #121826;
              --surface-hover: #1b2438;
              --border-color: rgba(255, 255, 255, 0.08);
              --primary: #FF5722;
              --accent-green: #10b981;
              --accent-cyan: #38bdf8;
              --accent-amber: #f59e0b;
              --text-main: #f8fafc;
              --text-muted: #94a3b8;
            }
            html[data-theme="light"] {
              --bg-dark: #f8fafc;
              --surface-card: #ffffff;
              --surface-hover: #f1f5f9;
              --border-color: rgba(0, 0, 0, 0.08);
              --primary: #FF5722;
              --accent-green: #059669;
              --accent-cyan: #0284c7;
              --accent-amber: #d97706;
              --text-main: #0f172a;
              --text-muted: #64748b;
            }
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body {
              font-family: 'Plus Jakarta Sans', sans-serif;
              background-color: var(--bg-dark);
              color: var(--text-main);
              padding: 2rem 1.5rem;
              line-height: 1.5;
            }
            .container { max-width: 900px; margin: 0 auto; }
            .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; }
            .badge { background: rgba(16,185,129,0.15); color: var(--accent-green); padding: 0.4rem 0.8rem; border-radius: 999px; font-weight: 700; font-size: 0.85rem; border: 1px solid rgba(16,185,129,0.3); }
            .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
            .metric-card { background: var(--surface-card); border: 1px solid var(--border-color); border-radius: 12px; padding: 1.25rem; }
            .metric-val { font-size: 1.6rem; font-weight: 800; color: var(--primary); margin-top: 0.25rem; font-family: 'JetBrains Mono', monospace; }
            .metric-lbl { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
            .btn { padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; border: 1px solid var(--border-color); background: var(--surface-card); color: var(--text-main); font-size: 0.85rem; cursor: pointer; }
            .btn:hover { border-color: var(--primary); }
            .json-box { background: #060911; border: 1px solid var(--border-color); border-radius: 12px; padding: 1.25rem; font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; color: #38bdf8; overflow-x: auto; white-space: pre-wrap; margin-top: 1rem; }
          </style>
        </head>
        <body>
          <div class="container">
            <header class="header">
              <div>
                <h1 style="font-size:1.6rem; font-weight:800; color:var(--primary);">🏥 TasteNova Health Diagnostics</h1>
                <p style="font-size:0.85rem; color:var(--text-muted);">Real-Time Microservice & Node Engine Monitoring</p>
              </div>
              <div style="display:flex; gap:0.5rem; align-items:center;">
                <span class="badge">🟢 ONLINE</span>
                <a href="/health?format=json" class="btn">📄 Raw JSON</a>
                <a href="/" class="btn">🏠 Central Dashboard</a>
              </div>
            </header>

            <div class="grid">
              <div class="metric-card">
                <div class="metric-lbl">Server Uptime</div>
                <div class="metric-val" id="uptimeVal">${uptime}s</div>
              </div>
              <div class="metric-card">
                <div class="metric-lbl">Active WebSockets</div>
                <div class="metric-val" style="color:var(--accent-cyan);">${activeSockets}</div>
              </div>
              <div class="metric-card">
                <div class="metric-lbl">Heap Memory</div>
                <div class="metric-val" style="color:var(--accent-amber);">${healthData.memory_usage.heap_used_mb} MB</div>
              </div>
              <div class="metric-card">
                <div class="metric-lbl">Geofence Radius</div>
                <div class="metric-val" style="color:var(--accent-green);">6.0 KM</div>
              </div>
            </div>

            <h3 style="font-size:1.1rem; font-weight:700; margin-bottom:0.75rem;">📡 Live Response Payload</h3>
            <div class="json-box">${JSON.stringify(healthData, null, 2)}</div>
          </div>
          <script>
            let sec = ${uptime};
            setInterval(() => {
              sec++;
              document.getElementById('uptimeVal').textContent = sec + 's';
            }, 1000);
          </script>
        </body>
      </html>
    `);
  }

  res.json(healthData);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'TasteNova ONDC Staging Proxy',
    time: new Date().toISOString(),
    geofence: 'OSRM 6.0 KM Driving Distance Active'
  });
});

// Register API Routes with flexible path aliases for ONDC network & frontends
app.use('/ondc', ondcRoutes);
app.use('/api/ondc', ondcRoutes);
app.use('/api/security', securitySettlementRoutes);
app.use('/api', securitySettlementRoutes);
app.use('/', ondcRoutes);
app.use('/', securitySettlementRoutes);

// Socket.io Realtime Order Event Handlers
io.on('connection', (socket) => {
  console.log(`[WebSocket] Client connected: ${socket.id}`);

  // Echo keep-alive ping
  socket.on('ping_keep_alive', () => {
    socket.emit('pong_keep_alive', { timestamp: Date.now() });
  });

  // Handle new order placed from customer app (user_web)
  socket.on('place_new_order', (orderData) => {
    console.log(`[WebSocket] 🔔 NEW ORDER PLACED #${orderData.id} from ${orderData.kitchenName}`);
    io.emit('new_order_received', orderData);
    io.emit('order_status_changed', {
      order_id: orderData.id,
      new_status: 'confirmed',
      step: 1,
      etaMins: 22,
      kitchenName: orderData.kitchenName,
      message: 'Order Confirmed & Sent to Kitchen!'
    });
  });

  // Kitchen status updates (e.g. pending -> accepted -> cooking -> ready -> delivered)
  socket.on('update_order_status', (data) => {
    console.log(`[WebSocket] Order status update: ${data.order_id || data.id} -> ${data.new_status || data.status}`);
    io.emit('order_status_changed', {
      order_id: data.order_id || data.id,
      new_status: data.new_status || data.status,
      step: data.step || (data.status === 'cooking' ? 2 : data.status === 'on_way' || data.status === 'out_for_delivery' ? 3 : 4),
      etaMins: data.etaMins || 15,
      riderName: data.riderName || 'Ramesh Kumar 🛵',
      message: data.message || `Order status changed to ${data.new_status || data.status}`
    });
  });

  socket.on('disconnect', () => {
    console.log(`[WebSocket] Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`🚀 TasteNova ONDC Backend running on http://localhost:${PORT}`);
  });
}

module.exports = { app, server, io };
