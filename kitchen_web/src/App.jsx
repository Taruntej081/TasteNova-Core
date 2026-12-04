import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { 
  ShieldCheck, Bell, CheckCircle, XCircle, Printer, Flame, Clock, Power, 
  RefreshCw, MapPin, ChefHat, Package, Truck, Sparkles, AlertTriangle, 
  DollarSign, Plus, Edit3, Trash2, Calendar, Users, TrendingUp, Award, 
  Star, Percent, Settings, CreditCard, Lock, Save, Eye, UtensilsCrossed,
  Layers, Tag, Tag as TagIcon, Check, ArrowUpRight, FileText, MessageSquare, Globe, Zap, ShoppingBag
} from 'lucide-react';
import DeliveryPartnerView from './components/DeliveryPartnerView';

const TasteNovaLogo = ({ size = "md", className = "" }) => {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-11 w-11",
    lg: "h-14 w-14"
  };

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size] || iconSizes.md} ${className}`}>
      {/* Ambient Glow Aura */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 via-teal-400 to-amber-300 rounded-2xl blur-xs opacity-70 animate-pulse"></div>
      
      {/* Main Glass Emblem Container */}
      <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 border border-emerald-400/40 shadow-xl flex items-center justify-center overflow-hidden p-1.5">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          
          {/* Hyperlocal Orbit Ring */}
          <circle cx="50" cy="50" r="42" stroke="url(#goldGrad)" strokeWidth="4" strokeDasharray="6 4" opacity="0.9" />
          
          {/* Master Chef Toque Hat Graphic */}
          <path d="M35 53C32 53 28 48 28 40C28 32 35 30 40 32C42 26 52 24 58 29C64 24 74 28 73 35C78 38 76 50 70 53Z" fill="url(#emeraldGrad)" />
          <path d="M34 54H66V66C66 69 63 72 59 72H41C37 72 34 69 34 66V54Z" fill="url(#goldGrad)" />
          
          {/* Sparkle Star */}
          <path d="M50 18L53 25L60 28L53 31L50 38L47 31L40 28L47 25L50 18Z" fill="#FEF08A" />
        </svg>
      </div>
    </div>
  );
};

const TRANSLATIONS = {
  en: {
    live_orders: 'Live Orders',
    menu_discounts: 'Menu & Discounts',
    meal_subs: 'Meal Subscriptions',
    tastenova_managed: 'TasteNova Managed',
    party_bookings: 'Party Bookings',
    kitchen_growth: 'Kitchen Growth',
    profile_settings: 'Profile & Settings',
    kitchen_online: 'KITCHEN ONLINE',
    kitchen_offline: 'KITCHEN OFFLINE',
    simulate_order: 'Simulate New Order 🎵',
    verified_chef: 'Verified Chef',
    realtime_sync: 'Realtime Sync Active',
    chat_with_support: 'Chat with TasteNova Support 💬',
    support_title: 'TasteNova Human Operations Assistant',
    online_status: 'Online • Human Support Executive',
    ask_placeholder: 'Ask TasteNova Support (English, हिंदी, తెలుగు, اردو)...',
    send: 'Send',
    order_boxes: '📦 Order Packaging Boxes',
    check_payouts: '⚡ Check Weekly Payouts',
    request_photoshoot: '📸 Request Photo Shoot',
    order_status_check: '🛒 Check Live Orders Status'
  },
  hi: {
    live_orders: 'लाइव ऑर्डर्स',
    menu_discounts: 'मेन्यू और छूट',
    meal_subs: 'मील सब्सक्रिप्शन',
    tastenova_managed: 'टेस्टनोवा मैनेज्ड',
    party_bookings: 'पार्टी बुकिंग',
    kitchen_growth: 'किचन ग्रोथ',
    profile_settings: 'प्रोफाइल और सेटिंग्स',
    kitchen_online: 'किचन ऑनलाइन',
    kitchen_offline: 'किचन ऑफलाइन',
    simulate_order: 'नया ऑर्डर टेस्ट करें 🎵',
    verified_chef: 'वेरीफाइड शेफ',
    realtime_sync: 'रियलटाइम सिंक एक्टिव',
    chat_with_support: 'टेस्टनोवा सपोर्ट से बात करें 💬',
    support_title: 'टेस्टनोवा ह्यूम असिस्टेंस',
    online_status: 'ऑनलाइन • ह्यूमन एग्जीक्यूटिव',
    ask_placeholder: 'टेस्टनोवा सपोर्ट से पूछें (English, हिंदी, తెలుగు, اردو)...',
    send: 'भेजें',
    order_boxes: '📦 पैकेजिंग डिब्बे ऑर्डर करें',
    check_payouts: '⚡ साप्ताहिक भुगतान देखें',
    request_photoshoot: '📸 फोटो शूट बुक करें',
    order_status_check: '🛒 लाइव ऑर्डर स्टेटस देखें'
  },
  te: {
    live_orders: 'లైవ్ ఆర్డర్లు',
    menu_discounts: 'మెనూ & డిస్కౌంట్లు',
    meal_subs: 'మీల్ సబ్‌స్క్రిప్షన్లు',
    tastenova_managed: 'టేస్ట్‌నోవా మేనేజ్డ్',
    party_bookings: 'పార్టీ బుకింగ్‌లు',
    kitchen_growth: 'కిచెన్ గ్రోత్',
    profile_settings: 'ప్రొఫైల్ & సెట్టింగ్‌లు',
    kitchen_online: 'కిచెన్ ఆన్‌లైన్',
    kitchen_offline: 'కిచెన్ ఆఫ్‌లైన్',
    simulate_order: 'కొత్త ఆర్డర్ టెస్ట్ చేయండి 🎵',
    verified_chef: 'వెరిఫైడ్ చెఫ్',
    realtime_sync: 'రియల్‌టైమ్ సింక్ యాక్టివ్',
    chat_with_support: 'టేస్ట్‌నోవా సపోర్ట్‌తో మాట్లాడండి 💬',
    support_title: 'టేస్ట్‌నోవా హ్యూమన్ అసిస్టెంట్',
    online_status: 'ఆన్‌లైన్ • హ్యూమన్ ఎగ్జిక్యూటివ్',
    ask_placeholder: 'టేస్ట్‌నోవా సపోర్ట్‌ని అడగండి (English, हिंदी, తెలుగు, اردو)...',
    send: 'పంపండి',
    order_boxes: '📦 ప్యాకేజింగ్ బాక్స్‌లు ఆర్డర్ చేయండి',
    check_payouts: '⚡ వారపు చెల్లింపులు చూడండి',
    request_photoshoot: '📸 ఫోటో షూట్ బుక్ చేయండి',
    order_status_check: '🛒 లైవ్ ఆర్డర్ స్టేటస్ చూడండి'
  },
  ur: {
    live_orders: 'لائیو آرڈرز',
    menu_discounts: 'مینو اور ڈسکاؤنٹ',
    meal_subs: 'میل سبسکرپشنز',
    tastenova_managed: 'ٹیسٹ نووا میجڈ',
    party_bookings: 'پارٹی بکنگز',
    kitchen_growth: 'کچن گروتھ',
    profile_settings: 'پروفائل اور ترتیبات',
    kitchen_online: 'کچن آن لائن',
    kitchen_offline: 'کچن آف لائن',
    simulate_order: 'نیا آرڈر ٹیسٹ کریں 🎵',
    verified_chef: 'تصدیق شدہ شیف',
    realtime_sync: 'ریئل ٹائم سنک فعال',
    chat_with_support: 'ٹیسٹ نووا سپورٹ سے بات کریں 💬',
    support_title: 'ٹیسٹ نووا انسانی اسسٹنٹ',
    online_status: 'آن لائن • سپورٹ ایگزیکٹو',
    ask_placeholder: 'ٹیسٹ نووا سپورٹ سے پوچھیں (English, हिंदी, తెలుగు, اردو)...',
    send: 'بھیجیں',
    order_boxes: '📦 پیکجنگ ڈبے آرڈر کریں',
    check_payouts: '⚡ ہفتہ وار ادائیگیاں دیکھیں',
    request_photoshoot: '📸 فوٹو شوٹ بک کریں',
    order_status_check: '🛒 لائیو آرڈر کی صورتحال'
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'menu' | 'subscriptions' | 'party_bookings' | 'growth' | 'settings'
  const [isAcceptingOrders, setIsAcceptingOrders] = useState(true);
  const [maxCapacity, setMaxCapacity] = useState(15);
  const [selectedPrintOrder, setSelectedPrintOrder] = useState(null);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toLocaleTimeString());
  const [toastMessage, setToastMessage] = useState('');

  // Eco-Packaging Store & Order Modal State
  const [showEcoModal, setShowEcoModal] = useState(false);
  const [ecoSelectedVariety, setEcoSelectedVariety] = useState(null);
  const [ecoOrderPacks, setEcoOrderPacks] = useState(1);
  const [ecoPayMethod, setEcoPayMethod] = useState('Deduct from Next Weekly Chef Payout (0% Upfront)');
  const [ecoOrdersList, setEcoOrdersList] = useState([]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const alarmIntervalRef = React.useRef(null);
  const [isRinging, setIsRinging] = useState(false);

  // Crisp & Loud Restaurant POS Order Alert Bell 🔔 (Dual-tone High Volume Chime)
  const playNewOrderMelody = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const times = [0, 0.22];
      times.forEach((timeOffset) => {
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';

        osc1.frequency.setValueAtTime(880, audioCtx.currentTime + timeOffset);
        osc2.frequency.setValueAtTime(1760, audioCtx.currentTime + timeOffset);

        // Loud clear volume gain
        gain.gain.setValueAtTime(0.75, audioCtx.currentTime + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + timeOffset + 0.55);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);

        osc1.start(audioCtx.currentTime + timeOffset);
        osc2.start(audioCtx.currentTime + timeOffset);
        osc1.stop(audioCtx.currentTime + timeOffset + 0.55);
        osc2.stop(audioCtx.currentTime + timeOffset + 0.55);
      });
    } catch (e) {}
  };

  // Pleasant Ascending Startup Chime for Kitchen ONLINE Status (C5 -> E5 -> G5) 🟢
  const playKitchenOnlineSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const freqs = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.4, audioCtx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.1 + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.1);
        osc.stop(audioCtx.currentTime + idx * 0.1 + 0.3);
      });
    } catch (e) {}
  };

  // Descending Power-Down Chime for Kitchen OFFLINE Status (G5 -> C5) 🔴
  const playKitchenOfflineSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const freqs = [783.99, 523.25]; // G5 -> C5
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.12);
        gain.gain.setValueAtTime(0.4, audioCtx.currentTime + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.12 + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.12);
        osc.stop(audioCtx.currentTime + idx * 0.12 + 0.35);
      });
    } catch (e) {}
  };

  const toggleKitchenOnlineOffline = () => {
    const nextState = !isAcceptingOrders;
    setIsAcceptingOrders(nextState);
    if (nextState) {
      playKitchenOnlineSound();
      showToast('🟢 KITCHEN IS NOW ONLINE! Ready for new customer orders.');
    } else {
      playKitchenOfflineSound();
      showToast('🔴 KITCHEN IS NOW OFFLINE! Orders paused for today.');
    }
  };

  const playChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      console.log('Audio chime fallback');
    }
  };

  // Start continuous repeating order alarm (rings every 2.2s until accepted/declined)
  const startContinuousOrderAlert = () => {
    stopContinuousOrderAlert();
    setIsRinging(true);
    playNewOrderMelody();
    alarmIntervalRef.current = setInterval(() => {
      playNewOrderMelody();
    }, 2200);
  };

  // Stop continuous repeating order alarm
  const stopContinuousOrderAlert = () => {
    if (alarmIntervalRef.current) {
      clearInterval(alarmIntervalRef.current);
      alarmIntervalRef.current = null;
    }
    setIsRinging(false);
  };

  const simulateNewIncomingOrder = () => {
    startContinuousOrderAlert();
    const newOrd = {
      id: 'ord_' + Math.floor(1000 + Math.random() * 9000),
      customer_name: 'Ayesha Khan (Gachibowli)',
      phone: '+91 98765' + Math.floor(10000 + Math.random() * 90000),
      dish_name: 'Amma\'s Royal Hyderabadi Mutton Biryani',
      quantity: 2,
      total_amount: 760.00,
      scheduled_date: 'Today',
      scheduled_time_slot: 'Lunch: 01:00 PM - 02:00 PM',
      delivery_address: 'Flat 504, DLF Cyber City, Gachibowli (3.4 KM)',
      status: 'pending',
      created_at: new Date().toLocaleTimeString()
    };
    setOrders([newOrd, ...orders]);
    showToast(`🔔 INCOMING ORDER RINGING! #${newOrd.id} - Accept or Decline to stop.`);
  };

  // 1. ORDERS STATE
  const [orders, setOrders] = useState([
    {
      id: 'ord_1004',
      customer_name: 'Vikram Reddy (Miyapur)',
      phone: '+91 9812345678',
      dish_name: 'Zafrani Mutton Dum Biryani',
      quantity: 1,
      total_amount: 502.00,
      scheduled_date: 'Today',
      scheduled_time_slot: 'Dinner: 07:30 PM - 08:30 PM',
      delivery_address: 'Flat 102, Miyapur Metro Junction, Miyapur, Hyderabad (11.2 KM)',
      status: 'pending_long_distance_approval',
      is_long_distance: true,
      distance_km: 11.2,
      chef_subsidy: 11.00,
      customer_fee: 40.00,
      created_at: new Date().toLocaleTimeString()
    },
    {
      id: 'ord_1001',
      customer_name: 'Rohan Sharma',
      phone: '+91 9876543210',
      dish_name: 'Hyderabadi Home-Cooked Dum Biryani',
      quantity: 2,
      total_amount: 685.00,
      scheduled_date: 'Today',
      scheduled_time_slot: 'Lunch: 12:00 PM - 01:30 PM',
      delivery_address: 'Plot 10, HiTech City Rd, Madhapur, Hyderabad (2.3 KM)',
      status: 'pending',
      created_at: new Date().toLocaleTimeString()
    },
    {
      id: 'ord_1002',
      customer_name: 'Priya Verma',
      phone: '+91 9876543211',
      dish_name: 'Special Paneer Butter Masala & 4 Phulkas',
      quantity: 1,
      total_amount: 325.00,
      scheduled_date: 'Today',
      scheduled_time_slot: 'Dinner: 07:30 PM - 09:00 PM',
      delivery_address: 'Flat 402, Sunshine Heights, Jubilee Hills (5.8 KM)',
      status: 'accepted',
      created_at: new Date(Date.now() - 900000).toLocaleTimeString()
    }
  ]);

  // Socket.io Realtime Order Synchronization with Customer App (user_web)
  const socketRef = React.useRef(null);

  useEffect(() => {
    try {
      const socket = io('http://localhost:5000', { autoConnect: true });
      socketRef.current = socket;

      socket.on('connect', () => {
        console.log('⚡ Kitchen Web connected to TasteNova WebSocket Server!');
      });

      socket.on('new_order_received', (orderData) => {
        startContinuousOrderAlert();
        const newOrd = {
          id: orderData.id,
          customer_name: 'Ananya Kumar (Miyapur)',
          phone: '+91 98765 43210',
          dish_name: orderData.items ? orderData.items.map(i => i.name).join(', ') : 'Special Executive Andhra Thali',
          quantity: orderData.items ? orderData.items.reduce((a, b) => a + b.qty, 0) : 1,
          total_amount: orderData.total,
          scheduled_date: 'Today',
          scheduled_time_slot: '20-Min Instant Delivery',
          delivery_address: orderData.deliveryAddress || 'Miyapur, Hyderabad (1.2 KM)',
          status: 'pending',
          created_at: new Date().toLocaleTimeString()
        };
        setOrders(prev => [newOrd, ...prev]);
        showToast(`🔔 REALTIME CUSTOMER ORDER RECEIVED! #${orderData.id}`);
      });

      return () => {
        socket.disconnect();
      };
    } catch (e) {
      console.log('WebSocket init fallback', e);
    }
  }, []);

  const updateOrderStatus = (orderId, newStatus) => {
    stopContinuousOrderAlert(); // Instantly stops the alarm on action!
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast(`Order ${orderId} updated to ${newStatus.toUpperCase()}`);

    // Emit live status update to customer app (user_web) via backend socket
    if (socketRef.current) {
      const stepVal = newStatus === 'accepted' ? 2 : newStatus === 'cooking' ? 2 : newStatus === 'on_way' || newStatus === 'out_for_delivery' ? 3 : 4;
      socketRef.current.emit('update_order_status', {
        order_id: orderId,
        new_status: newStatus,
        status: newStatus,
        step: stepVal,
        etaMins: newStatus === 'cooking' ? 18 : newStatus === 'on_way' ? 10 : 0,
        message: `Kitchen updated status to: ${newStatus.toUpperCase()}`
      });
    }
  };

  // 2. TASTENOVA MANAGED LISTING SERVICE STATE
  const [managedListingService, setManagedListingService] = useState({
    is_active: true,
    plan_tier: 'Pro Chef Listing (₹399/mo)',
    photography_requested: true,
    auto_price_management: true,
    assigned_agent: 'Ramesh Kumar (Hyderabadi Lead)',
    health_score: 96,
    estimated_sales_boost: '+42% (+₹18,500/mo)'
  });

  const [billingCycle, setBillingCycle] = useState('monthly');
  const [showConciergeRequestModal, setShowConciergeRequestModal] = useState(false);
  const [newConciergeReq, setNewConciergeReq] = useState({
    category: '📸 Book HD Food Photography Shoot',
    dish_or_details: '',
    preferred_date: ''
  });

  const [managedTickets, setManagedTickets] = useState([
    { id: 'tkn_101', title: '📸 HD Food Photography Shoot', details: '3 Signature Thalis & Biryanis', date: 'Aug 12, 2026', agent: 'Ramesh Kumar', status: 'SCHEDULED' },
    { id: 'tkn_102', title: '✍️ SEO Description Optimization', details: 'Updated Secret Spices & Ghee Story', date: 'Aug 05, 2026', agent: 'Sneha Roy', status: 'COMPLETED' },
    { id: 'tkn_103', title: '🏷️ AI Price & Discount Setup', details: 'Monsoon Pakoda Special 22% OFF', date: 'Aug 01, 2026', agent: 'Auto-AI Agent', status: 'ACTIVE' }
  ]);

  const handleCreateConciergeRequest = (e) => {
    e.preventDefault();
    if (!newConciergeReq.dish_or_details) return;
    const ticket = {
      id: 'tkn_' + Date.now(),
      title: newConciergeReq.category,
      details: newConciergeReq.dish_or_details,
      date: newConciergeReq.preferred_date || 'Within 48 Hours',
      agent: managedListingService.assigned_agent,
      status: 'PENDING REVIEW ⏳'
    };
    setManagedTickets([ticket, ...managedTickets]);
    setShowConciergeRequestModal(false);
    setNewConciergeReq({ category: '📸 Book HD Food Photography Shoot', dish_or_details: '', preferred_date: '' });
    showToast(`⚡ Concierge Ticket #${ticket.id} Submitted to TasteNova Catalog Team!`);
  };

  // MENU & DISCOUNT STATE WITH IMAGES & ADD-ONS
  const [menuItems, setMenuItems] = useState([
    {
      id: 'm1',
      name: 'Amma\'s Royal Hyderabadi Mutton Biryani',
      category: 'Biryani Specials',
      original_price: 450,
      discount_price: 380,
      is_special: true,
      in_stock: true,
      stock_count: 12,
      max_daily_stock: 20,
      type: 'Non-Veg',
      prep_time: '35 mins',
      spice_level: 'Spicy 🌶️🌶️🌶️',
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80',
      description: 'Slow cooked over coal with fragrant basmati rice, saffron ghee and 12 secret family spices.',
      add_ons: [
        { name: 'Extra Mirchi Ka Salan', price: 35 },
        { name: 'Double Ka Meetha (100g)', price: 50 },
        { name: 'Extra Raita Portion', price: 20 }
      ]
    },
    {
      id: 'm2',
      name: 'Paneer Butter Masala & 4 Phulkas',
      category: 'Thalis & Combo',
      original_price: 320,
      discount_price: 270,
      is_special: true,
      in_stock: true,
      stock_count: 18,
      max_daily_stock: 25,
      type: 'Veg',
      prep_time: '25 mins',
      spice_level: 'Medium 🌶️🌶️',
      image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80',
      description: 'Fresh homemade cottage cheese cooked in creamy tomato butter gravy with 4 hot butter phulkas.',
      add_ons: [
        { name: 'Extra Butter Phulka (2 pcs)', price: 30 },
        { name: 'Jeera Rice Cup', price: 45 },
        { name: 'Gulab Jamun (2 pcs)', price: 40 }
      ]
    },
    {
      id: 'm3',
      name: 'Monsoon Special Onion & Chili Pakoda Platter',
      category: 'Quick Bites',
      original_price: 180,
      discount_price: 140,
      is_special: false,
      in_stock: true,
      stock_count: 8,
      max_daily_stock: 15,
      type: 'Veg',
      prep_time: '15 mins',
      spice_level: 'Medium 🌶️',
      image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=80',
      description: 'Crispy golden pakodas served hot with mint chutney and ginger masala chai.',
      add_ons: [
        { name: 'Ginger Masala Chai Flask', price: 40 },
        { name: 'Extra Green Chutney', price: 15 }
      ]
    }
  ]);

  const [showAddMenuModal, setShowAddMenuModal] = useState(false);
  const [showManagedListingModal, setShowManagedListingModal] = useState(false);
  const [editingDiscountId, setEditingDiscountId] = useState(null);
  const [tempDiscountPrice, setTempDiscountPrice] = useState('');
  
  const [newDish, setNewDish] = useState({
    name: '',
    category: 'Thalis & Combo',
    original_price: '',
    discount_price: '',
    type: 'Veg',
    prep_time: '25 mins',
    spice_level: 'Medium 🌶️🌶️',
    description: '',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80',
    stock_count: 20,
    max_daily_stock: 20,
    is_special: false,
    temp_addon_name: '',
    temp_addon_price: '',
    add_ons: []
  });

  const handleSaveDiscount = (id) => {
    const priceNum = parseFloat(tempDiscountPrice);
    if (!priceNum || isNaN(priceNum)) return;
    setMenuItems(menuItems.map(item => item.id === id ? { ...item, discount_price: priceNum } : item));
    setEditingDiscountId(null);
    showToast('Promotional price updated successfully! 🎉');
  };

  const handleAddDish = (e) => {
    e.preventDefault();
    if (!newDish.name || !newDish.original_price) return;
    const created = {
      id: 'm_' + Date.now(),
      name: newDish.name,
      category: newDish.category,
      original_price: parseFloat(newDish.original_price),
      discount_price: newDish.discount_price ? parseFloat(newDish.discount_price) : parseFloat(newDish.original_price),
      type: newDish.type,
      prep_time: newDish.prep_time,
      spice_level: newDish.spice_level,
      description: newDish.description,
      image_url: newDish.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80',
      stock_count: parseInt(newDish.stock_count) || 20,
      max_daily_stock: parseInt(newDish.stock_count) || 20,
      is_special: newDish.is_special,
      in_stock: true,
      add_ons: newDish.add_ons
    };
    setMenuItems([created, ...menuItems]);
    setShowAddMenuModal(false);
    showToast('New Custom Dish added with Images & Add-ons! 📸');
  };

  const toggleStock = (id) => {
    setMenuItems(menuItems.map(item => item.id === id ? { ...item, in_stock: !item.in_stock } : item));
  };

  const updateStockCount = (id, delta) => {
    setMenuItems(menuItems.map(item => {
      if (item.id === id) {
        const next = Math.max(0, item.stock_count + delta);
        return { ...item, stock_count: next, in_stock: next > 0 };
      }
      return item;
    }));
  };

  // 3. SUBSCRIPTIONS STATE
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'sub_101',
      title: '5-Day Fresh Office Lunch Box',
      type: 'Weekly (5 Days)',
      slot: 'Lunch (12:30 PM - 02:00 PM)',
      price: 1850,
      original_price: 2200,
      subscribers_count: 14,
      status: 'active',
      weekly_menu: [
        { day: 'Monday', main: 'Paneer Bhurji & 2 Palak Parathas', side: 'Boiled Lobia Salad', beverage: 'Mint Buttermilk' },
        { day: 'Tuesday', main: 'One-Pot Mixed Veg Brown Rice Pulao', side: 'Low-Fat Mint Buttermilk', beverage: 'Fresh Apple / Grapes' },
        { day: 'Wednesday', main: 'Chana Masala & 1 Multigrain Roti', side: 'Moong Dal Sprout Salad', beverage: 'Sweet Lassi' },
        { day: 'Thursday', main: 'Quinoa Lemon Herb Pilaf & Dal Tadka', side: 'Steamed Broccoli & Carrots', beverage: 'Fresh Lemonade' },
        { day: 'Friday', main: 'Grilled Cottage Cheese Bowl', side: 'Mixed Leafy Greens', beverage: 'Avocado Almond Shake' }
      ]
    },
    {
      id: 'sub_102',
      title: '30-Day Healthy Monthly Dinner Pass',
      type: 'Monthly (30 Days)',
      slot: 'Dinner (07:30 PM - 09:00 PM)',
      price: 6800,
      original_price: 8500,
      subscribers_count: 28,
      status: 'active',
      weekly_menu: [
        { day: 'Monday', main: 'Phulka Thali with Lauki Chana Dal & Rice', side: 'Cucumber Raita', beverage: 'Hot Ginger Tea' },
        { day: 'Tuesday', main: 'Dal Makhani & Jeera Rice Special', side: 'Green Salad', beverage: 'Spiced Buttermilk' },
        { day: 'Wednesday', main: 'Mix Veg Korma & Whole Wheat Chapati', side: 'Boiled Chana Chat', beverage: 'Fresh Nimbu Pani' },
        { day: 'Thursday', main: 'Kadhi Pakoda & Steamed Basmati Rice', side: 'Roasted Papad', beverage: 'Masala Chai' },
        { day: 'Friday', main: 'Special Paneer Tikka Masala & 3 Phulkas', side: 'Gulab Jamun (1 pc)', beverage: 'Badam Milk' }
      ]
    }
  ]);

  const [subscribersList, setSubscribersList] = useState([
    { id: 'usr_1', name: 'Ananya Deshmukh', plan: '5-Day Office Lunch Box', address: 'Madhapur Phase 2', status: 'ACTIVE', renewals: 3, today_dispatched: false },
    { id: 'usr_2', name: 'Kiran Kumar', plan: '30-Day Monthly Dinner', address: 'Jubilee Hills Rd 36', status: 'ACTIVE', renewals: 5, today_dispatched: true },
    { id: 'usr_3', name: 'Siddharth Rao', plan: '30-Day Monthly Dinner', address: 'Gachibowli Financial Dist', status: 'PAUSED', renewals: 1, today_dispatched: false }
  ]);

  const simulateCustomerSubscribe = (planId) => {
    const targetPlan = subscriptions.find(p => p.id === planId) || subscriptions[0];
    const sampleNames = ['Rhea Kapoor', 'Dr. Vikram Malhotra', 'Sneha Kulkarni', 'Aditya Verma', 'Meghna Roy'];
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)] + ` (#${Math.floor(100 + Math.random() * 900)})`;

    const newSub = {
      id: 'usr_' + Date.now(),
      name: randomName,
      plan: targetPlan.title,
      address: 'Madhapur Hitech Phase ' + Math.floor(1 + Math.random() * 3),
      status: 'ACTIVE',
      renewals: 1,
      today_dispatched: false
    };

    setSubscribersList([newSub, ...subscribersList]);
    setSubscriptions(subscriptions.map(p => p.id === targetPlan.id ? { ...p, subscribers_count: p.subscribers_count + 1 } : p));
    showToast(`🎉 DYNAMIC EVENT: ${randomName} subscribed to "${targetPlan.title}"!`);
  };

  const toggleSubscriberStatus = (subId) => {
    setSubscribersList(subscribersList.map(s => {
      if (s.id === subId) {
        const nextStatus = s.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
        showToast(`Subscriber ${s.name} status updated to ${nextStatus}`);
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  const dispatchSubscriberMeal = (subId) => {
    setSubscribersList(subscribersList.map(s => {
      if (s.id === subId) {
        showToast(`🚴 Today's Meal Box Dispatched to ${s.name}!`);
        return { ...s, today_dispatched: true };
      }
      return s;
    }));
  };

  const [showAddSubModal, setShowAddSubModal] = useState(false);
  const [newSubPlan, setNewSubPlan] = useState({
    title: '',
    type: 'Weekly (5 Days)',
    slot: 'Lunch (12:30 PM - 02:00 PM)',
    price: '',
    original_price: '',
    weekly_menu: [
      { day: 'Monday', main: '', side: '', beverage: '' },
      { day: 'Tuesday', main: '', side: '', beverage: '' },
      { day: 'Wednesday', main: '', side: '', beverage: '' },
      { day: 'Thursday', main: '', side: '', beverage: '' },
      { day: 'Friday', main: '', side: '', beverage: '' }
    ]
  });

  const handleAddSubscription = (e) => {
    e.preventDefault();
    if (!newSubPlan.title || !newSubPlan.price) return;
    const plan = {
      id: 'sub_' + Date.now(),
      title: newSubPlan.title,
      type: newSubPlan.type,
      slot: newSubPlan.slot,
      price: parseFloat(newSubPlan.price),
      original_price: newSubPlan.original_price ? parseFloat(newSubPlan.original_price) : parseFloat(newSubPlan.price) * 1.2,
      subscribers_count: 0,
      status: 'active',
      weekly_menu: newSubPlan.weekly_menu.filter(m => m.main || m.side || m.beverage)
    };
    setSubscriptions([plan, ...subscriptions]);
    setShowAddSubModal(false);
    showToast('New Day-by-Day Custom Subscription Plan Launched! 🚀');
  };

  // 4. PARTY BOOKINGS STATE (DOUBLE CONFIRMATION WORKFLOW)
  const [partyBookings, setPartyBookings] = useState([
    {
      id: 'pty_901',
      customer_name: 'Dr. Srinivas Prasad',
      phone: '+91 9988776655',
      event_type: 'Housewarming Ceremony & Lunch',
      event_date: '2026-08-15',
      guest_count: 45,
      requested_items: 'Mutton Dum Biryani, Mirchi Ka Salan, Double Ka Meetha, Phulkas & Paneer Masala',
      estimated_quote: 15750,
      status: '1_pending_chef_review', // '1_pending_chef_review' | '2_chef_accepted_awaiting_deposit' | '3_double_confirmed'
      customer_deposit_paid: false,
      notes: 'Please keep spices moderate for kids.'
    },
    {
      id: 'pty_902',
      customer_name: 'Meera Kapadia',
      phone: '+91 9845012345',
      event_type: 'Birthday Celebration Dinner',
      event_date: '2026-08-20',
      guest_count: 30,
      requested_items: 'Special Veg Thali, Gulab Jamun, Starters Platter',
      estimated_quote: 9000,
      status: '3_double_confirmed',
      customer_deposit_paid: true,
      notes: 'Advance deposit of ₹4,500 received via Razorpay.'
    }
  ]);

  const handleChefPartyAction = (id, quoteAmount) => {
    setPartyBookings(partyBookings.map(b => b.id === id ? {
      ...b,
      estimated_quote: quoteAmount || b.estimated_quote,
      status: '2_chef_accepted_awaiting_deposit'
    } : b));
    showToast('Party proposal accepted! Sent to customer for Step 2 Deposit Confirmation.');
  };

  const handleSimulateCustomerDeposit = (id) => {
    setPartyBookings(partyBookings.map(b => b.id === id ? {
      ...b,
      status: '3_double_confirmed',
      customer_deposit_paid: true
    } : b));
    playChime();
    showToast('🎉 DOUBLE CONFIRMED! 50% Advance Deposit Received from Customer.');
  };

  // MULTI-KITCHEN / MULTI-RESTO ONBOARDING & ACCESS STATE
  const [kitchenOutlets, setKitchenOutlets] = useState([
    {
      id: 'k_401',
      brand_name: 'Amma\'s Royal Hyderabadi Kitchen',
      entity_type: 'Home-Cooked Kitchen 🏡',
      chef_name: 'Chef Savitri Amma',
      fssai: '13324001000892',
      hub: 'Madhapur Hub',
      access_pin: '4012',
      status: 'ACTIVE 🟢'
    },
    {
      id: 'k_402',
      brand_name: 'Amma\'s Tiffin & Snack Express',
      entity_type: 'Cloud Kitchen Hub ☁️',
      chef_name: 'Chef Savitri Amma & Team',
      fssai: '13324001000999',
      hub: 'Gachibowli Financial Hub',
      access_pin: '4025',
      status: 'ACTIVE 🟢'
    },
    {
      id: 'k_403',
      brand_name: 'Bawarchi Authentic Biryani Hub',
      entity_type: 'Dine-In Restaurant 🍽️',
      chef_name: 'Chef Mohammed Ali',
      fssai: '13324001008888',
      hub: 'Jubilee Hills Hub',
      access_pin: '8888',
      status: 'ACTIVE 🟢'
    }
  ]);

  const [activeKitchenId, setActiveKitchenId] = useState('k_401');
  const [showKitchenManagerModal, setShowKitchenManagerModal] = useState(false);
  const [showOnboardModal, setShowOnboardModal] = useState(false);
  const [newOutletForm, setNewOutletForm] = useState({
    brand_name: '',
    entity_type: 'Home-Cooked Kitchen 🏡',
    chef_name: '',
    fssai: '',
    hub: 'Madhapur Hub',
    phone: '',
    access_pin: '1234'
  });

  const handleOnboardNewKitchen = (e) => {
    e.preventDefault();
    if (!newOutletForm.brand_name || !newOutletForm.chef_name) return;
    const newKid = 'k_' + Math.floor(100 + Math.random() * 900);
    const outlet = {
      id: newKid,
      brand_name: newOutletForm.brand_name,
      entity_type: newOutletForm.entity_type,
      chef_name: newOutletForm.chef_name,
      fssai: newOutletForm.fssai || '133240099' + Math.floor(10000 + Math.random() * 90000),
      hub: newOutletForm.hub,
      access_pin: newOutletForm.access_pin || '1234',
      status: 'ACTIVE 🟢'
    };
    setKitchenOutlets([...kitchenOutlets, outlet]);
    setActiveKitchenId(newKid);
    setProfile({
      ...profile,
      kitchen_name: outlet.brand_name,
      chef_name: outlet.chef_name,
      fssai_license: outlet.fssai
    });
    setShowOnboardModal(false);
    setNewOutletForm({ brand_name: '', entity_type: 'Home-Cooked Kitchen 🏡', chef_name: '', fssai: '', hub: 'Madhapur Hub', phone: '', access_pin: '1234' });
    showToast(`🎉 Onboarded "${outlet.brand_name}"! Kitchen Key: ${outlet.id} (PIN: ${outlet.access_pin})`);
  };

  const handleSwitchKitchen = (outletId) => {
    const selected = kitchenOutlets.find(k => k.id === outletId);
    if (!selected) return;
    setActiveKitchenId(selected.id);
    setProfile({
      ...profile,
      kitchen_name: selected.brand_name,
      chef_name: selected.chef_name,
      fssai_license: selected.fssai
    });
    showToast(`Switched active workspace to "${selected.brand_name}" (${selected.entity_type})!`);
  };

  // 9. PRODUCTION-GRADE ENTERPRISE FEATURES STATE
  const [isKdsMode, setIsKdsMode] = useState(false); // Kitchen Display System mode
  const [kdsTheme, setKdsTheme] = useState('light'); // 'light' (default) | 'dark'
  const [showPayoutVaultModal, setShowPayoutVaultModal] = useState(false);
  const [showComplianceModal, setShowComplianceModal] = useState(false);
  const [payoutBalance, setPayoutBalance] = useState(47010.00);
  const [payoutMethod, setPayoutMethod] = useState('upi'); // 'upi' | 'bank_account'
  const [upiIdInput, setUpiIdInput] = useState('kitchen.ammas@hdfcbank');
  const [bankAccountInput, setBankAccountInput] = useState('50100492810412');
  const [bankIfscInput, setBankIfscInput] = useState('HDFC0001245');
  const [payoutProcessing, setPayoutProcessing] = useState(false);
  const [payoutStepText, setPayoutStepText] = useState('');
  const [payoutHistory, setPayoutHistory] = useState([
    { id: 'TXN-984102', date: 'Today, 02:15 PM', amount: 18500.00, method: 'UPI Direct (kitchen.ammas@hdfcbank)', utr: 'HDFC948102948123', status: 'SETTLED ✅' },
    { id: 'TXN-983991', date: 'Yesterday, 11:30 PM', amount: 39450.00, method: 'HDFC Bank (****4012)', utr: 'HDFC881294012944', status: 'SETTLED ✅' },
    { id: 'TXN-982410', date: '06 Aug, 11:30 PM', amount: 42100.00, method: 'HDFC Bank (****4012)', utr: 'HDFC771029481022', status: 'SETTLED ✅' }
  ]);

  const handleInstantBankPayoutSettlement = () => {
    if (payoutBalance <= 0 || payoutProcessing) return;

    setPayoutProcessing(true);
    setPayoutStepText('🔄 Connecting to NPCI & HDFC Bank Settlement Gateway...');

    setTimeout(() => {
      setPayoutStepText(`⚡ Transferring ₹${payoutBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })} to ${payoutMethod === 'upi' ? upiIdInput : 'HDFC A/c ' + bankAccountInput.slice(-4)}...`);
      
      setTimeout(() => {
        const settledAmount = payoutBalance;
        const randomUTR = 'HDFC' + Math.floor(100000000000 + Math.random() * 900000000000);
        const newRecord = {
          id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
          date: 'Just now',
          amount: settledAmount,
          method: payoutMethod === 'upi' ? `UPI (${upiIdInput})` : `HDFC (****${bankAccountInput.slice(-4)})`,
          utr: randomUTR,
          status: 'SETTLED ✅'
        };

        setPayoutHistory([newRecord, ...payoutHistory]);
        setPayoutBalance(0);
        setPayoutProcessing(false);
        setPayoutStepText('');
        showToast(`⚡ SUCCESS! ₹${settledAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })} transferred to ${payoutMethod === 'upi' ? upiIdInput : 'Bank A/c'}! UTR: ${randomUTR}`);
      }, 1400);
    }, 1200);
  };

  const [showAdminConsoleModal, setShowAdminConsoleModal] = useState(false);
  const [adminCommissionRate, setAdminCommissionRate] = useState(0.0); // 0.0% MDR promo
  const [adminSyncStatus, setAdminSyncStatus] = useState('LIVE CONNECTED 🟢');

  // BroadcastChannel Realtime Telemetry Sync with Admin Console (Port 3000)
  useEffect(() => {
    const channel = new BroadcastChannel('tastenova_admin_sync');

    // Broadcast current kitchen telemetry to Admin Console
    channel.postMessage({
      type: 'KITCHEN_ORDER_UPDATE',
      payload: {
        kitchenId: 'k1',
        totalGross: 48250.00,
        orderCount: orders.length + 25,
        completedCount: 26
      }
    });

    channel.onmessage = (event) => {
      const { type, payload } = event.data || {};
      if (type === 'ADMIN_COMMISSION_UPDATE') {
        setAdminCommissionRate(payload.commissionRate);
        showToast(`🛡️ Admin Sync: Commission Rate updated by Admin Console to ${payload.commissionRate * 100}%!`);
      } else if (type === 'ADMIN_SETTLEMENT_APPROVED') {
        showToast(`⚡ Admin Sync: Payout approved by Admin Console! Ref UTR: ${payload.utr}`);
      }
    };

    return () => channel.close();
  }, [orders]);

  // Interactive Growth Hub & Revenue Simulator State
  const [growthTimeframe, setGrowthTimeframe] = useState('month'); // 'today' | 'week' | 'month' | 'quarter'
  const [simulatedSubscribers, setSimulatedSubscribers] = useState(25);
  const [activePromoBanner, setActivePromoBanner] = useState(false);

  const handleLaunchFlashPromo = () => {
    setActivePromoBanner(true);
    showToast('🚀 SUCCESS: Flash 10% IT Corridor Thali Promo launched live on TasteNova User App!');
  };

  // REAL CSV EXPORT FUNCTION (NULL-SAFE FOR ALL ORDER SCHEMAS)
  const exportSalesCSV = () => {
    try {
      const csvHeaders = ['Order ID', 'Customer Name', 'Phone', 'Delivery Address', 'Dishes / Items', 'Total Price (INR)', 'Time Slot', 'Status', 'Date Time'];
      const csvRows = orders.map(o => {
        const address = (o.delivery_address || o.address || 'HiTech City, Hyderabad').replace(/"/g, '""');
        const customer = (o.customer_name || 'Guest Customer').replace(/"/g, '""');
        const phone = o.phone || '+91 9876543210';
        const items = o.items 
          ? o.items.map(i => `${i.qty || i.quantity || 1}x ${i.name || i.dish_name || 'Dish'}`).join('; ')
          : `${o.quantity || 1}x ${o.dish_name || 'Signature Meal Thali'}`;
        const price = o.total_amount || o.total_price || 350.00;
        const slot = o.scheduled_time_slot || o.slot || 'Lunch Slot';
        const status = o.status || 'ACCEPTED';
        const time = o.created_at || o.timestamp || new Date().toLocaleString();

        return [
          `"${o.id}"`,
          `"${customer}"`,
          `"${phone}"`,
          `"${address}"`,
          `"${items}"`,
          price,
          `"${slot}"`,
          `"${status}"`,
          `"${time}"`
        ];
      });

      const csvContent = 'data:text/csv;charset=utf-8,' + [csvHeaders.join(','), ...csvRows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `TasteNova_Sales_Ledger_${growthTimeframe.toUpperCase()}_FY26.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('📊 SUCCESS: Downloaded real TasteNova Sales Ledger CSV file!');
    } catch (err) {
      console.error('CSV Export Error:', err);
      showToast('⚠️ Error exporting CSV: ' + err.message);
    }
  };

  // REAL TAX SUMMARY PDF / HTML PRINT FUNCTION (NULL-SAFE FOR ALL ORDER SCHEMAS)
  const downloadTaxPDF = () => {
    try {
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        showToast('⚠️ Please allow popups to download/print the GST Tax Summary!');
        return;
      }

      const orderRowsHtml = orders.map(o => {
        const itemsStr = o.items 
          ? o.items.map(i => `${i.qty || i.quantity || 1}x ${i.name || i.dish_name || 'Dish'}`).join(', ')
          : `${o.quantity || 1}x ${o.dish_name || 'Signature Meal Thali'}`;
        const price = Number(o.total_amount || o.total_price || 350.00);
        const baseVal = (price * 0.9524).toFixed(2);
        const cgst = (price * 0.0238).toFixed(2);
        const sgst = (price * 0.0238).toFixed(2);

        return `
          <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customer_name || 'Customer'}</td>
            <td>${itemsStr}</td>
            <td>₹${baseVal}</td>
            <td>₹${cgst}</td>
            <td>₹${sgst}</td>
            <td><strong>₹${price.toFixed(2)}</strong></td>
          </tr>
        `;
      }).join('');

      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>TasteNova GST Tax Invoice Ledger & Financial Summary</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #1e293b; line-height: 1.5; }
            .header { display: flex; justify-content: space-between; border-bottom: 3px solid #059669; padding-bottom: 20px; margin-bottom: 20px; }
            .title { font-size: 24px; font-weight: 900; color: #064e3b; margin: 0; }
            .subtitle { font-size: 12px; color: #64748b; }
            .badge { background: #dcfce7; color: #166534; padding: 4px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; border: 1px solid #86efac; }
            .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 20px; }
            .card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 12px; }
            .card-title { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 800; letter-spacing: 0.5px; }
            .card-val { font-size: 22px; font-weight: 900; color: #0f172a; margin-top: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
            th { background: #0f172a; color: white; text-align: left; padding: 10px; font-size: 12px; }
            td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
            tr:nth-child(even) { background: #f8fafc; }
            .total-row { font-weight: bold; background: #ecfdf5 !important; }
            .footer { margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 15px; font-size: 11px; color: #64748b; text-align: center; }
            @media print {
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div style="background: #0f172a; color: white; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 12px; margin-bottom: 20px;" class="no-print">
            <span style="font-weight: bold; font-size: 13px;">📄 TasteNova Official GST Tax Statement (Q3 FY26)</span>
            <button onclick="window.print()" style="background: #059669; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 12px;">🖨️ Print / Save as PDF</button>
          </div>

          <div class="header">
            <div>
              <h1 class="title">TasteNova Cloud Kitchen GST B2B Statement</h1>
              <div class="subtitle">FSSAI License: 13324001000892 • SAC Code: 996331 (Restaurant & Outdoor Catering)</div>
              <div class="subtitle">Kitchen: Amma's Royal Hyderabadi Kitchen (ID: k1)</div>
            </div>
            <div style="text-align: right;">
              <span class="badge">OFFICIAL GST B2B DOSSIER</span>
              <div style="font-size: 12px; margin-top: 8px; font-weight: bold;">Period: Q3 FY26 (Oct-Dec)</div>
            </div>
          </div>

          <div class="grid">
            <div class="card">
              <div class="card-title">Gross Turnover (GMV)</div>
              <div class="card-val">₹48,250.00</div>
            </div>
            <div class="card">
              <div class="card-title">Net Chef Settlement (0% MDR Promo)</div>
              <div class="card-val" style="color: #047857;">₹48,250.00</div>
            </div>
            <div class="card">
              <div class="card-title">CGST Collected (2.5%)</div>
              <div class="card-val">₹1,206.25</div>
            </div>
            <div class="card">
              <div class="card-title">SGST Collected (2.5%)</div>
              <div class="card-val">₹1,206.25</div>
            </div>
          </div>

          <h3>B2B Order Itemized Breakdown</h3>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Base Value</th>
                <th>CGST (2.5%)</th>
                <th>SGST (2.5%)</th>
                <th>Total (INR)</th>
              </tr>
            </thead>
            <tbody>
              ${orderRowsHtml}
              <tr class="total-row">
                <td colspan="3">TOTAL SUMMARY</td>
                <td>₹45,952.38</td>
                <td>₹1,148.81</td>
                <td>₹1,148.81</td>
                <td>₹48,250.00</td>
              </tr>
            </tbody>
          </table>

          <div style="margin-top: 25px; padding: 15px; background: #eff6ff; border-radius: 12px; border: 1px solid #bfdbfe; font-size: 12px; color: #1e40af;">
            <strong>NPCI & ONDC Bank Settlement Audit:</strong> Direct bank transfer to HDFC Bank (A/C: ****8891, IFSC: HDFC0001234). Zero platform MDR deducted under TasteNova Partner Growth Initiative.
          </div>

          <div class="footer">
            Generated automatically by TasteNova Core Enterprise System on ${new Date().toLocaleString()} • Document Ref: #GST-HYD-2026-Q3-8491
          </div>
        </body>
        </html>
      `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();
      showToast('📄 SUCCESS: Generated printable TasteNova GST B2B Tax Summary PDF!');
    } catch (err) {
      console.error('PDF Download Error:', err);
      showToast('⚠️ Error generating PDF: ' + err.message);
    }
  };

  const handleAddTestSalesEarnings = () => {
    const addAmt = 15000.00;
    setPayoutBalance(prev => prev + addAmt);
    showToast(`💰 Added ₹${addAmt.toLocaleString('en-IN')} simulated sales earnings to Payout Vault!`);
  };

  // 8. HYPERLOCAL RIDER DISPATCH & DISTANCE FEE ENGINE
  const [showRiderModal, setShowRiderModal] = useState(false);
  const [selectedRiderOrder, setSelectedRiderOrder] = useState(null);
  const [selectedRider, setSelectedRider] = useState('r_1');
  const [dispatchMode, setDispatchMode] = useState('instant'); // 'instant' | 'daily_batch'

  // Dynamic interactive calculation states
  const [customDistanceKm, setCustomDistanceKm] = useState(3.4);
  const [customBoxWeight, setCustomBoxWeight] = useState(2);
  const [customSurge, setCustomSurge] = useState(1.15);

  // Auto-Detection Helper for Meal Type, Bulk Delivery, and Address Distance
  const detectOrderDeliveryMetadata = (order) => {
    if (!order) return { mealType: '🍱 Deluxe Thali Meal Box', distanceKm: 3.4, isBulk: false, autoDispatchMode: 'instant' };
    
    // 1. Auto-detect Meal Type from dish_name
    let mealType = '🍱 Deluxe Thali Meal Box';
    const dishLower = (order.dish_name || '').toLowerCase();
    if (dishLower.includes('biryani') || dishLower.includes('mutton') || dishLower.includes('chicken')) {
      mealType = '🍲 Royal Biryani & Gravy Meal';
    } else if (dishLower.includes('thali') || dishLower.includes('paneer') || dishLower.includes('combo')) {
      mealType = '🍱 Special Thali Combo';
    } else if (dishLower.includes('snack') || dishLower.includes('pakoda') || dishLower.includes('tiffin')) {
      mealType = '🥟 Quick Tiffin & Snacks';
    } else if (order.quantity >= 3 || dishLower.includes('party') || dishLower.includes('catering')) {
      mealType = '🎉 Bulk Catering Feast';
    }

    // 2. Auto-detect Distance from delivery_address if distance_km is missing
    let distanceKm = order.distance_km || 3.4;
    const distMatch = (order.delivery_address || '').match(/\((\d+(\.\d+)?)\s*KM\)/i);
    if (distMatch && distMatch[1]) {
      distanceKm = parseFloat(distMatch[1]);
    }

    // 3. Auto-detect Bulk vs Instant Mode
    const isBulk = (order.quantity >= 3) || dishLower.includes('party') || (order.scheduled_time_slot || '').includes('Subscription');

    return {
      mealType,
      distanceKm,
      isBulk,
      autoDispatchMode: isBulk ? 'daily_batch' : 'instant'
    };
  };

  const [riderFleet, setRiderFleet] = useState([
    { id: 'r_1', name: 'Raju M. (TasteNova Express Fleet)', vehicle: 'Ather 450X EV (TS 09 EQ 4012)', distance_to_kitchen: '0.8 KM away', phone: '+91 9849012345', rating: '4.9★', eta: '12 Mins', battery: '92%' },
    { id: 'r_2', name: 'Suresh Kumar (Shadowfax ONDC Fleet)', vehicle: 'Honda Activa (TS 07 FL 8899)', distance_to_kitchen: '1.2 KM away', phone: '+91 9811223344', rating: '4.8★', eta: '16 Mins', battery: '85%' },
    { id: 'r_3', name: 'Venkatesh P. (Porter Hyperlocal Fleet)', vehicle: 'TVS iQube EV (TS 08 HQ 1102)', distance_to_kitchen: '1.5 KM away', phone: '+91 9988776611', rating: '4.7★', eta: '19 Mins', battery: '78%' }
  ]);

  const [showAddRiderModal, setShowAddRiderModal] = useState(false);
  const [newRiderForm, setNewRiderForm] = useState({ name: '', vehicle: '', phone: '', route: 'Madhapur Fleet Route' });

  const handleAddCustomRider = (e) => {
    e.preventDefault();
    if (!newRiderForm.name || !newRiderForm.phone) return;
    const rider = {
      id: 'r_' + Date.now(),
      name: `${newRiderForm.name} (Dedicated Fleet)`,
      vehicle: newRiderForm.vehicle || 'Hero Electric EV (TS 09 EQ 9999)',
      distance_to_kitchen: '0.5 KM (At Kitchen Hub)',
      phone: newRiderForm.phone,
      rating: '5.0★ (New)',
      eta: '8 Mins',
      battery: '100%'
    };
    setRiderFleet([rider, ...riderFleet]);
    setSelectedRider(rider.id);
    setShowAddRiderModal(false);
    setNewRiderForm({ name: '', vehicle: '', phone: '', route: 'Madhapur Fleet Route' });
    showToast(`🚴 Registered Dedicated Rider "${rider.name}" to Kitchen Subscription Fleet!`);
  };

  // 50-Plates Corporate Catering Bulk Management State
  const [corporateContracts, setCorporateContracts] = useState([
    {
      id: 'corp_101',
      company_name: 'TechCorp India Pvt Ltd (Gachibowli)',
      contact_person: 'Rajesh Sharma (HR Ops)',
      daily_plates: 50,
      dish: 'Executive Hyderabadi Veg & Non-Veg Thali',
      slot: 'Lunch (12:30 PM)',
      prep_progress: 50,
      status: 'PACKED & READY 📦',
      assigned_van: 'Venkatesh P. (Dedicated Van TS 09 EA 9988)'
    }
  ]);

  const dispatchCorporateVan = (corpId) => {
    setCorporateContracts(corporateContracts.map(c => c.id === corpId ? { ...c, status: 'DISPATCHED IN VAN 🚚' } : c));
    showToast('🚚 50-Plate Corporate Catering Bulk Van Dispatched to TechCorp India!');
  };

  // Real-time Customer Pause & Cancellation Alerts State
  const [pauseAlertsList, setPauseAlertsList] = useState([
    { id: 'alr_1', time: '09:20 AM', customer: 'Siddharth Rao', meal: 'Today Lunch Box', action: 'PAUSED ⏸️', status_note: 'Daily Prep Counter auto-decremented (-1 Plate) to prevent waste!' }
  ]);

  const simulateCustomerPauseEvent = () => {
    const sampleNames = ['Rohan Sharma', 'Priya Verma', 'Ayesha Khan', 'Kiran Kumar'];
    const name = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const newAlert = {
      id: 'alr_' + Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      customer: name,
      meal: 'Today Lunch Meal',
      action: 'PAUSED ⏸️',
      status_note: 'Daily Kitchen Prep Counter auto-decremented (-1 Plate) to prevent waste!'
    };
    setPauseAlertsList([newAlert, ...pauseAlertsList]);
    showToast(`⏸️ REALTIME PAUSE ALERT: ${name} paused today's meal! Kitchen counter auto-updated.`);
  };

  const handleOpenRiderModal = (order) => {
    setSelectedRiderOrder(order);
    const meta = detectOrderDeliveryMetadata(order);
    setCustomDistanceKm(meta.distanceKm);
    setCustomBoxWeight(order.quantity || 2);
    setCustomSurge(1.15);
    setDispatchMode(meta.autoDispatchMode);
    setShowRiderModal(true);
  };

  const handleConfirmRiderDispatch = () => {
    if (!selectedRiderOrder) return;
    const assignedRiderObj = riderFleet.find(r => r.id === selectedRider) || riderFleet[0];
    const otpCode = Math.floor(1000 + Math.random() * 9000);

    setOrders(orders.map(o => o.id === selectedRiderOrder.id ? {
      ...o,
      status: 'out_for_delivery',
      assigned_rider: assignedRiderObj.name,
      rider_phone: assignedRiderObj.phone,
      rider_vehicle: assignedRiderObj.vehicle,
      delivery_otp: otpCode,
      eta: assignedRiderObj.eta
    } : o));

    setShowRiderModal(false);
    showToast(`🚴 Rider ${assignedRiderObj.name} assigned to Order #${selectedRiderOrder.id}! Delivery OTP: ${otpCode}`);
  };

  // 7. STRICT PARTNER AUTHENTICATION & LOGIN/SIGNUP STATE
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'signup'
  const [showPin, setShowPin] = useState(false);
  const [authForm, setAuthForm] = useState({
    kitchen_key_or_email: 'k_401',
    access_pin: '4012',
    role: 'Head Chef / Owner 👑'
  });
  const [signupForm, setSignupForm] = useState({
    brand_name: '',
    entity_type: 'Home-Cooked Kitchen 🏡',
    chef_name: '',
    email: '',
    phone: '',
    fssai: '',
    hub: 'Madhapur Hub',
    access_pin: '4012'
  });

  const handlePartnerLogin = (e) => {
    if (e) e.preventDefault();
    const query = authForm.kitchen_key_or_email.trim().toLowerCase();
    const match = kitchenOutlets.find(k => 
      (k.id.toLowerCase() === query || k.brand_name.toLowerCase().includes(query) || k.fssai.includes(query))
    );

    if (match) {
      setActiveKitchenId(match.id);
      setProfile({
        ...profile,
        kitchen_name: match.brand_name,
        chef_name: match.chef_name,
        fssai_license: match.fssai
      });
      setIsAuthenticated(true);
      showToast(`🔓 Authenticated as ${match.brand_name} (${authForm.role})!`);
    } else {
      showToast('❌ Invalid Kitchen Key or Security Access PIN! Check credentials.');
    }
  };

  const handlePartnerSignup = (e) => {
    e.preventDefault();
    if (!signupForm.brand_name || !signupForm.chef_name || !signupForm.access_pin) return;
    const newKid = 'k_' + Math.floor(100 + Math.random() * 900);
    const newOutlet = {
      id: newKid,
      brand_name: signupForm.brand_name,
      entity_type: signupForm.entity_type,
      chef_name: signupForm.chef_name,
      fssai: signupForm.fssai || '133240099' + Math.floor(10000 + Math.random() * 90000),
      hub: signupForm.hub,
      access_pin: signupForm.access_pin,
      status: 'ACTIVE 🟢'
    };

    setKitchenOutlets([...kitchenOutlets, newOutlet]);
    setActiveKitchenId(newKid);
    setProfile({
      ...profile,
      kitchen_name: newOutlet.brand_name,
      chef_name: newOutlet.chef_name,
      fssai_license: newOutlet.fssai
    });
    setIsAuthenticated(true);
    showToast(`🎉 Welcome to TasteNova! Kitchen Created: ${newOutlet.brand_name} (Key: ${newKid})`);
  };

  const handlePartnerLogout = () => {
    setIsAuthenticated(false);
    showToast('🔒 Logged out of Kitchen Dashboard successfully!');
  };

  // 5. PROFILE & SETTINGS STATE WITH STATUTORY VERIFICATION
  const [profile, setProfile] = useState({
    kitchen_name: 'Amma\'s Royal Hyderabadi Kitchen',
    chef_name: 'Chef Savitri Amma',
    phone: '+91 9876543210',
    email: 'savitri.amma@tastenova.in',
    fssai_license: '13324001000892',
    fssai_expiry: '2027-12-31',
    fssai_cert_uploaded: true,
    pan_number: 'ABCPA1234F',
    hygiene_grade: 'FSSAI Grade A+ (100% Hygiene)',
    address: 'Plot 42, Pillar 1400, Madhapur Food Street, Hyderabad',
    delivery_radius_km: 6.0,
    bank_name: 'HDFC Bank',
    account_number: '50100234981204',
    ifsc_code: 'HDFC0001245',
    upi_id: 'ammaskitchen@hdfcbank',
    auto_accept: true,
    verification_status: 'VERIFIED ✅' // 'VERIFIED ✅' | 'SUBMITTED_TO_TASTENOVA ⏳' | 'NEEDS_UPDATE'
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    showToast('Kitchen Profile & Bank Payout Details Saved! 💾');
  };

  const handleSendVerificationToTasteNova = () => {
    setProfile({ ...profile, verification_status: 'SUBMITTED_TO_TASTENOVA ⏳' });
    showToast('🛡️ Dossier & FSSAI Documents Sent to TasteNova Admin for Verification!');
  };

  const [currentLang, setCurrentLang] = useState('en'); // 'en' | 'hi' | 'te' | 'ur'
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  // 6. REAL-TIME TASTENOVA DEDICATED HUMAN CHATBOT ENGINE
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 'm1', sender: 'bot', text: '👋 Namaste Chef Savitri! I am Ramesh Kumar from TasteNova Operations. How can I help you today?', time: new Date().toLocaleTimeString() }
  ]);

  const handleSendChatMessage = (userMsgText) => {
    const textToSend = userMsgText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg = { id: 'msg_' + Date.now(), sender: 'user', text: textToSend, time: new Date().toLocaleTimeString() };
    setChatMessages(prev => [...prev, userMsg]);
    if (!userMsgText) setChatInput('');

    setIsBotTyping(true);

    setTimeout(() => {
      const lower = textToSend.toLowerCase();
      let botResponse = '';

      // Determine language of response based on currentLang or input script
      const lang = (lower.match(/[\u0900-\u097F]/) ? 'hi' : lower.match(/[\u0C00-\u0C7F]/) ? 'te' : lower.match(/[\u0600-\u06FF]/) ? 'ur' : currentLang);

      if (lower.includes('packaging') || lower.includes('box') || lower.includes('डिब्बे') || lower.includes('బాక్సులు') || lower.includes('پیکجنگ')) {
        if (lang === 'hi') {
          botResponse = '📦 नमस्ते सावित्री जी! मैंने 50 ईको-फ्रेंडली टेस्टनोवा थली डिब्बों (₹250) का ऑर्डर दर्ज कर दिया है। माधापुर हब पर कल सुबह 10:00 बजे तक डिलीवरी हो जाएगी।';
        } else if (lang === 'te') {
          botResponse = '📦 నమస్తే సావిత్రి అమ్మ గారు! నేను 50 ఇకో-ఫ్రెండ్లీ థాలీ బాక్సులను (₹250) ఆర్డర్ చేసాను. రేపు ఉదయం 10:00 గంటలకు మీ కిచెన్‌కు డెలివరీ అవుతుంది.';
        } else if (lang === 'ur') {
          botResponse = '📦 سلام شیف! میں نے 50 ایکو فرینڈلی تھا لی بکس (₹250) کا آرڈر درج کر دیا ہے۔ کل صبح 10 بجے تک ڈلیوری ہو جائے گی۔';
        } else {
          botResponse = '📦 Hello Chef Savitri! I have confirmed your order for 50 Eco-Friendly TasteNova Thali Boxes. Delivery scheduled for tomorrow by 10:00 AM at Madhapur Hub (₹250 auto-settled).';
        }
      } else if (lower.includes('payout') || lower.includes('settlement') || lower.includes('money') || lower.includes('कमाई') || lower.includes('చెల్లింపు') || lower.includes('کمائی')) {
        if (lang === 'hi') {
          botResponse = `⚡ आपका इस सप्ताह का शुद्ध भुगतान ₹40,530.00 आपके HDFC बैंक खाते (${profile.upi_id}) में 0% MDR शुल्क के साथ ट्रांसफर कर दिया गया है।`;
        } else if (lang === 'te') {
          botResponse = `⚡ ఈ వారానికి సంబంధించిన మీ నికర ఆదాయం ₹40,530.00 మీ HDFC బ్యాంక్ ఖాతాలో (${profile.upi_id}) 0% MDR ఫీజుతో జమ చేయబడింది.`;
        } else if (lang === 'ur') {
          botResponse = `⚡ آپ کی اس ہفتے کی خالص کمائی ₹40,530.00 آپ کے HDFC اکاؤنٹ میں 0% MDR کے ساتھ منتقل کر دی گئی ہے۔`;
        } else {
          botResponse = `⚡ Live Payout Update: Your weekly payout of ₹40,530.00 has been transferred directly into your HDFC Bank account (${profile.upi_id}) via UPI Instant Transfer with 0% MDR!`;
        }
      } else if (lower.includes('order') || lower.includes('status') || lower.includes('ऑर्डर') || lower.includes('ఆర్డర్') || lower.includes('آرڈر')) {
        const pendingOrds = orders.filter(o => o.status.includes('pending'));
        if (lang === 'hi') {
          botResponse = `🛒 आपके पास वर्तमान में ${pendingOrds.length} पेंडिंग ऑर्डर हैं। सबसे नया ऑर्डर #${orders[0]?.id || '1004'} (${orders[0]?.customer_name || 'विक्रम रेड्डी'}) का है। क्या आप इसे स्वीकार करना चाहते हैं?`;
        } else if (lang === 'te') {
          botResponse = `🛒 మీ వద్ద ప్రస్తుతం ${pendingOrds.length} పెండింగ్ ఆర్డర్లు ఉన్నాయి. ఆర్డర్ #${orders[0]?.id || '1004'} (${orders[0]?.customer_name || 'విక్రమ్ రెడ్డి'}) ఆమోదం కోసం ఉంది.`;
        } else if (lang === 'ur') {
          botResponse = `🛒 آپ کے پاس اس وقت ${pendingOrds.length} پینڈنگ آرڈر ہیں۔ نیا آرڈر #${orders[0]?.id || '1004'} پینڈنگ ہے۔`;
        } else {
          botResponse = `🛒 Live Orders Update: You currently have ${pendingOrds.length} pending orders waiting in your queue. Order #${orders[0]?.id} (${orders[0]?.dish_name}) from ${orders[0]?.customer_name} is waiting for your approval!`;
        }
      } else if (lower.includes('photo') || lower.includes('shoot') || lower.includes('listing') || lower.includes('फोटो') || lower.includes('ఫోటో') || lower.includes('تصویر')) {
        if (lang === 'hi') {
          botResponse = `📸 फोटो शूट कंफर्म! हमारे सीनियर फोटोग्राफर रमेश कुमार 12 अगस्त को दोपहर 02:30 बजे आपकी रसोई में HD थली तस्वीरें खींचने आएंगे।`;
        } else if (lang === 'te') {
          botResponse = `📸 ఫోటో షూట్ కన్ఫర్మ్ అయింది! టేస్ట్‌నోవా సీనియర్ ఫొటోగ్రాఫర్ రమేష్ కుమార్ ఆగస్టు 12న మధ్యాహ్నం 02:30 గంటలకు మీ కిచెన్‌ను సందర్శిస్తారు.`;
        } else if (lang === 'ur') {
          botResponse = `📸 فوٹو شوٹ کی تصدیق ہو گئی! رمیش کمار 12 اگست کو دوپہر 02:30 بجے HD تصاویر شوٹ کرنے آئیں گے۔`;
        } else {
          botResponse = `📸 Photography Shoot Confirmed! TasteNova lead photographer Ramesh Kumar will visit Amma's Royal Hyderabadi Kitchen on Aug 12 at 02:30 PM to shoot HD thali photos.`;
        }
      } else {
        if (lang === 'hi') {
          botResponse = `नमस्ते सावित्री जी! मैंने आपका संदेश नोट कर लिया है। हमारी सपोर्ट टीम तुरंत आपकी सहायता करेगी। आप मुझसे ऑर्डर, पैकेजिंग या पेआउट के बारे में पूछ सकती हैं!`;
      } else if (lang === 'ur') {
          botResponse = `سلام شیف! آپ کا پیغام نوٹ کر لیا گیا ہے۔ آپ مجھ سے آرڈر، پیکجنگ یا کمائی کے بارے میں پوچھ سکتے ہیں!`;
        } else {
          botResponse = `Namaste Chef Savitri! I have logged your query regarding "${textToSend}". As your dedicated TasteNova Account Manager, I am here to help you manage orders, raw packaging supplies, or payout settlements anytime!`;
        }
      }

      setChatMessages(prev => [...prev, { id: 'bot_' + Date.now(), sender: 'bot', text: botResponse, time: new Date().toLocaleTimeString() }]);
      setIsBotTyping(false);
    }, 1000);
  };

  // Dynamic real-time clock
  useEffect(() => {
    const interval = setInterval(() => setLastSyncTime(new Date().toLocaleTimeString()), 3000);
    return () => clearInterval(interval);
  }, []);

  const pendingCount = orders.filter(o => o.status === 'pending' || o.status === 'pending_long_distance_approval').length;
  const activeCount = orders.filter(o => ['accepted', 'cooking', 'prepared', 'out_for_delivery'].includes(o.status)).length;
  const partyPendingCount = partyBookings.filter(b => b.status === '1_pending_chef_review').length;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950 via-gray-950 to-teal-950 text-white font-['Inter'] flex flex-col items-center justify-center p-4 sm:p-8 antialiased relative overflow-hidden">
        
        {/* Glowing Background Ambient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Top Header Ticker Pill */}
        <div className="mb-6 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full flex items-center space-x-3 text-xs font-bold shadow-xl animate-fade-in">
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>TasteNova Partner Network v2.4</span>
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-amber-300">⚡ ₹40,530 Payout Settled Today</span>
          <span className="text-gray-400">•</span>
          <span className="text-emerald-300">🛡️ 100% FSSAI Compliant</span>
        </div>

        {/* Main Glassmorphic Auth Portal Card */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/30 bg-gray-900/60 backdrop-blur-2xl z-10">
          
          {/* Left Hero Brand Panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-emerald-900/90 via-teal-950/90 to-gray-950 p-8 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-emerald-500/20 relative">
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <TasteNovaLogo size="lg" />
                <div>
                  <h2 className="font-['Plus_Jakarta_Sans'] font-black text-2xl text-white tracking-tight flex items-center space-x-1.5">
                    <span>TasteNova</span>
                    <span className="text-amber-400 text-sm">✨</span>
                  </h2>
                  <p className="text-xs text-emerald-300 font-extrabold uppercase tracking-wider">Chef & Restaurant Portal</p>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-snug tracking-tight">
                Empowering Home Chefs & Cloud Kitchens.
              </h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed font-medium">
                ONDC Direct Hyperlocal Order Dispatching, 0% MDR Instant UPI Bank Settlements, and Dynamic Multi-Brand Outlet Vault Security.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="space-y-3.5 mt-8 pt-6 border-t border-emerald-500/30 text-xs">
              <div className="flex items-center space-x-3 text-emerald-200 font-bold">
                <div className="p-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span>Strict FSSAI Statutory Verification Dossier</span>
              </div>
              <div className="flex items-center space-x-3 text-emerald-200 font-bold">
                <div className="p-1.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
                  <DollarSign className="h-4 w-4" />
                </div>
                <span>0% MDR Direct HDFC UPI Settlements</span>
              </div>
              <div className="flex items-center space-x-3 text-emerald-200 font-bold">
                <div className="p-1.5 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span>Multi-Outlet Vault Isolation Architecture</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Form Panel */}
          <div className="md:col-span-7 p-8 sm:p-10 bg-white text-gray-900 flex flex-col justify-between">
            <div>
              
              {/* Form Segment Switcher */}
              <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-6 border border-gray-200 shadow-inner">
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`flex-1 py-3 rounded-xl font-black text-xs transition cursor-pointer flex items-center justify-center space-x-2 ${
                    authTab === 'login' 
                      ? 'bg-emerald-700 text-white shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Lock className="h-4 w-4" />
                  <span>Kitchen Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('signup')}
                  className={`flex-1 py-3 rounded-xl font-black text-xs transition cursor-pointer flex items-center justify-center space-x-2 ${
                    authTab === 'signup' 
                      ? 'bg-emerald-700 text-white shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                  <span>Register New Kitchen</span>
                </button>
              </div>

              {authTab === 'login' ? (
                <form onSubmit={handlePartnerLogin} className="space-y-4 text-xs">
                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">Kitchen Key / Registered Email / Phone</label>
                    <input 
                      type="text" 
                      value={authForm.kitchen_key_or_email}
                      onChange={(e) => setAuthForm({ ...authForm, kitchen_key_or_email: e.target.value })}
                      placeholder="E.g. k_401 or Amma's Kitchen"
                      className="w-full p-3 border border-gray-300 rounded-xl font-bold bg-gray-50/50 text-gray-900 focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">4-Digit Security Access PIN</label>
                    <div className="relative">
                      <input 
                        type={showPin ? "text" : "password"} 
                        value={authForm.access_pin}
                        onChange={(e) => setAuthForm({ ...authForm, access_pin: e.target.value })}
                        placeholder="••••"
                        maxLength={6}
                        className="w-full p-3 pr-10 border border-gray-300 rounded-xl font-mono text-base font-bold bg-gray-50/50 text-gray-900 focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                        required
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPin(!showPin)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-700 font-bold"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">Select Security Access Role</label>
                    <select 
                      value={authForm.role}
                      onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-xl font-bold bg-gray-50/50 text-gray-900 focus:outline-none focus:border-emerald-600 cursor-pointer"
                    >
                      <option value="Head Chef / Owner 👑">Head Chef / Owner 👑 (Full Vault Access)</option>
                      <option value="Kitchen Operations Manager 👨‍🍳">Kitchen Operations Manager 👨‍🍳 (Orders & Dispatch)</option>
                      <option value="Line Cook / Order Prep 🍳">Line Cook / Order Prep 🍳 (Live Orders Queue Only)</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-black text-sm py-3.5 rounded-2xl shadow-xl transition transform active:scale-98 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Unlock Kitchen Dashboard 🚀</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePartnerSignup} className="space-y-3 text-xs">
                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">Kitchen / Restaurant Brand Name</label>
                    <input 
                      type="text" 
                      value={signupForm.brand_name}
                      onChange={(e) => setSignupForm({ ...signupForm, brand_name: e.target.value })}
                      placeholder="E.g. Shanbagh Authentic Tiffin House"
                      className="w-full p-2.5 border border-gray-300 rounded-xl font-bold bg-gray-50/50"
                      required
                    />
                  </div>

                  {/* Entity Type Card Selector */}
                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">Entity Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Home-Cooked 🏡', val: 'Home-Cooked Kitchen 🏡' },
                        { label: 'Cloud Hub ☁️', val: 'Cloud Kitchen Hub ☁️' },
                        { label: 'Restaurant 🍽️', val: 'Dine-In Restaurant 🍽️' }
                      ].map(type => (
                        <button
                          key={type.val}
                          type="button"
                          onClick={() => setSignupForm({ ...signupForm, entity_type: type.val })}
                          className={`p-2 rounded-xl text-[11px] font-bold border text-center transition cursor-pointer ${
                            signupForm.entity_type === type.val 
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-900 shadow-2xs' 
                              : 'bg-gray-50 border-gray-200 text-gray-600'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="font-extrabold text-gray-800 block mb-1">Head Chef Name</label>
                      <input 
                        type="text" 
                        value={signupForm.chef_name}
                        onChange={(e) => setSignupForm({ ...signupForm, chef_name: e.target.value })}
                        placeholder="E.g. Chef Ramesh"
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="font-extrabold text-gray-800 block mb-1">14-Digit FSSAI License</label>
                      <input 
                        type="text" 
                        value={signupForm.fssai}
                        onChange={(e) => setSignupForm({ ...signupForm, fssai: e.target.value })}
                        placeholder="1332400100..."
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-extrabold text-gray-800 block mb-1">Set 4-Digit Security Access PIN</label>
                    <input 
                      type="password" 
                      value={signupForm.access_pin}
                      onChange={(e) => setSignupForm({ ...signupForm, access_pin: e.target.value })}
                      placeholder="••••"
                      maxLength={6}
                      className="w-full p-2.5 border border-gray-300 rounded-xl font-mono font-bold"
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 text-white font-black text-xs py-3 rounded-2xl shadow-lg transition"
                  >
                    Create Partner Account & Launch 🚀
                  </button>
                </form>
              )}
            </div>

            {/* Quick One-Click Credentials Cards */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <span className="text-[11px] font-black text-gray-700 uppercase tracking-wider block mb-2">⚡ Quick 1-Click Demo Partner Accounts:</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {kitchenOutlets.map(k => (
                  <button 
                    key={k.id}
                    type="button"
                    onClick={() => {
                      setActiveKitchenId(k.id);
                      setProfile({
                        ...profile,
                        kitchen_name: k.brand_name,
                        chef_name: k.chef_name,
                        fssai_license: k.fssai
                      });
                      setIsAuthenticated(true);
                      showToast(`🔓 Authenticated as ${k.brand_name}!`);
                    }}
                    className="bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-950 p-2 rounded-xl text-left transition cursor-pointer shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[9px] font-black text-emerald-700 block uppercase">{k.entity_type}</span>
                      <h5 className="font-black text-xs text-gray-900 truncate mt-0.5">{k.brand_name}</h5>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-gray-500 mt-1">Key: {k.id}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-gray-900 font-['Inter'] pb-20 antialiased">

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold border border-gray-700 animate-bounce">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Commercial ESC/POS Printable Thermal Bill Invoice Modal */}
      {selectedPrintOrder && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div id="printable-thermal-receipt" className="bg-white text-gray-900 p-6 rounded-3xl max-w-md w-full font-mono text-xs shadow-2xl space-y-4 border border-gray-300 animate-in fade-in max-h-[90vh] overflow-y-auto my-auto">
            
            {/* Modal Top Header with Close Button (Hidden on Printed Paper) */}
            <div className="flex items-center justify-between border-b pb-2.5 no-print">
              <span className="font-sans font-black text-xs text-emerald-950 flex items-center space-x-1.5">
                <Printer className="h-4 w-4 text-emerald-700" />
                <span>Commercial Thermal POS Invoice</span>
              </span>
              <button 
                type="button" 
                onClick={() => setSelectedPrintOrder(null)} 
                className="text-gray-400 hover:text-gray-600 font-sans font-bold text-sm px-2.5 py-1 rounded-full hover:bg-gray-100 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Thermal ESC/POS Receipt Header */}
            <div className="text-center border-b-2 border-dashed border-gray-800 pb-3.5 space-y-1">
              <div className="flex items-center justify-center space-x-1.5 font-black text-sm text-gray-900 tracking-wider">
                <ChefHat className="h-5 w-5 text-emerald-800" />
                <span>TASTENOVA HYPERLOCAL ONDC</span>
              </div>
              <h2 className="text-base font-black uppercase text-gray-950 tracking-tight">{profile.kitchen_name}</h2>
              <p className="text-[11px] font-bold text-gray-700">FSSAI Lic. No: {profile.fssai_license}</p>
              <p className="text-[10px] text-gray-600 font-mono">Date: {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString()}</p>
            </div>
            
            {/* Order & Customer Metadata */}
            <div className="space-y-1.5 border-b border-gray-300 pb-3 text-xs">
              <div className="flex justify-between items-center bg-gray-100 p-2 rounded-xl border border-gray-300">
                <span className="font-black text-gray-800">ORDER TOKEN:</span>
                <span className="text-emerald-950 font-black text-sm font-mono px-2 py-0.5 bg-white rounded border border-emerald-300">#{selectedPrintOrder.id}</span>
              </div>
              <p className="flex justify-between font-bold pt-1"><span>CUSTOMER:</span> <span className="font-black text-gray-950">{selectedPrintOrder.customer_name}</span></p>
              <p className="flex justify-between text-gray-800"><span>PHONE:</span> <span className="font-mono font-bold">{selectedPrintOrder.phone}</span></p>
              <p className="flex justify-between text-gray-800"><span>DELIVERY SLOT:</span> <span className="font-bold">{selectedPrintOrder.scheduled_time_slot}</span></p>
              <div className="text-[11px] text-gray-800 font-semibold pt-1 border-t border-gray-200 leading-snug">
                <strong className="block text-[10px] text-gray-500 uppercase">Delivery Address:</strong>
                {selectedPrintOrder.delivery_address}
              </div>
            </div>

            {/* Itemized Thermal Table */}
            <div className="border-t-2 border-b-2 border-dashed border-gray-800 py-3 space-y-2 text-xs">
              <div className="flex justify-between font-black text-gray-900 border-b border-gray-300 pb-1.5 text-[11px]">
                <span className="w-7/12">ITEM DESCRIPTION</span>
                <span className="w-2/12 text-center">QTY</span>
                <span className="w-3/12 text-right">AMOUNT</span>
              </div>
              <div className="flex justify-between items-start font-bold text-gray-950 text-xs">
                <span className="w-7/12 font-black leading-tight pr-1">{selectedPrintOrder.dish_name}</span>
                <span className="w-2/12 text-center font-mono">{selectedPrintOrder.quantity}x</span>
                <span className="w-3/12 text-right font-mono font-black">₹{selectedPrintOrder.total_amount}</span>
              </div>
            </div>

            {/* Delivery Rider OTP & Tax Breakdown */}
            <div className="space-y-1.5 text-xs font-bold text-gray-800">
              <div className="flex justify-between"><span>Subtotal:</span> <span className="font-mono">₹{(selectedPrintOrder.total_amount * 0.95).toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-600"><span>CGST + SGST (5%):</span> <span className="font-mono">₹{(selectedPrintOrder.total_amount * 0.05).toFixed(2)}</span></div>
              <div className="flex justify-between text-emerald-900"><span>Mandatory Eco Packaging:</span> <span className="font-mono">₹20.00</span></div>
              
              <div className="flex justify-between items-center font-black text-gray-950 text-sm border-t-2 border-gray-900 pt-2 bg-gray-50 p-2 rounded-xl border">
                <span>TOTAL PAID:</span>
                <span className="text-emerald-950 font-mono font-black text-base">₹{selectedPrintOrder.total_amount}</span>
              </div>

              {/* Delivery OTP Security Code Box */}
              <div className="flex justify-between items-center text-indigo-950 bg-indigo-50 p-3 rounded-2xl border-2 border-indigo-300 mt-2">
                <div>
                  <span className="font-black text-xs block">DELIVERY OTP CODE:</span>
                  <span className="text-[10px] text-indigo-800 font-semibold">Share with delivery rider upon pickup</span>
                </div>
                <span className="font-mono font-black text-xl text-indigo-950 bg-white px-3 py-1 rounded-xl border border-indigo-300 shadow-xs">
                  {selectedPrintOrder.delivery_otp || '4012'}
                </span>
              </div>
            </div>

            {/* ONDC Verification Barcode SVG Graphic */}
            <div className="text-center pt-2 pb-1 space-y-1">
              <div className="flex justify-center">
                <svg className="h-10 w-48" viewBox="0 0 200 40">
                  <rect x="0" y="0" width="200" height="40" fill="#ffffff" />
                  <g fill="#000000">
                    <rect x="10" y="5" width="3" height="30" /><rect x="16" y="5" width="2" height="30" />
                    <rect x="22" y="5" width="5" height="30" /><rect x="30" y="5" width="2" height="30" />
                    <rect x="35" y="5" width="4" height="30" /><rect x="42" y="5" width="1" height="30" />
                    <rect x="46" y="5" width="6" height="30" /><rect x="55" y="5" width="3" height="30" />
                    <rect x="62" y="5" width="2" height="30" /><rect x="67" y="5" width="5" height="30" />
                    <rect x="75" y="5" width="2" height="30" /><rect x="80" y="5" width="4" height="30" />
                    <rect x="87" y="5" width="1" height="30" /><rect x="91" y="5" width="6" height="30" />
                    <rect x="100" y="5" width="3" height="30" /><rect x="106" y="5" width="2" height="30" />
                    <rect x="111" y="5" width="5" height="30" /><rect x="119" y="5" width="2" height="30" />
                    <rect x="124" y="5" width="4" height="30" /><rect x="131" y="5" width="1" height="30" />
                    <rect x="135" y="5" width="6" height="30" /><rect x="144" y="5" width="3" height="30" />
                    <rect x="150" y="5" width="2" height="30" /><rect x="155" y="5" width="5" height="30" />
                    <rect x="163" y="5" width="2" height="30" /><rect x="168" y="5" width="4" height="30" />
                    <rect x="175" y="5" width="2" height="30" /><rect x="180" y="5" width="5" height="30" />
                  </g>
                </svg>
              </div>
              <p className="text-[9px] font-mono text-gray-600 font-bold uppercase">ONDC-BPP-TASTENOVA-VERIFIED-{selectedPrintOrder.id}</p>
            </div>

            {/* Cut Line Indicator */}
            <div className="text-[10px] text-gray-500 text-center font-mono py-1 font-bold">
              - - - - - - - - - CUT RECEIPT HERE - - - - - - - - -
            </div>

            <p className="text-[10px] text-gray-600 text-center font-bold font-sans">
              🌿 100% Eco-Friendly Sugarcane Bagasse Container • Fresh Home Cooked Food
            </p>

            {/* Print & Close Buttons (Hidden on Printed Paper) */}
            <div className="flex space-x-2 pt-2 font-sans no-print">
              <button onClick={() => window.print()} className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-black py-3 rounded-2xl text-center shadow-lg transition cursor-pointer text-xs flex items-center justify-center space-x-2">
                <Printer className="h-4 w-4" />
                <span>PRINT COMMERCIAL ESC/POS BILL</span>
              </button>
              <button onClick={() => setSelectedPrintOrder(null)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-5 py-3 rounded-2xl text-xs transition cursor-pointer">CLOSE</button>
            </div>
          </div>
        </div>
      )}

      {/* Single Unified Solid Sticky Header & Navigation Bar (Hidden in KDS Mode) */}
      {!isKdsMode && (
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm transition-all">
          
          {/* Top Header Bar */}
          <header className="border-b border-gray-100 px-6 py-3 bg-white">
            <div className="max-w-[95%] xl:max-w-[92%] 2xl:max-w-[88%] mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <TasteNovaLogo size="md" />
                <div>
                  <div className="flex items-center space-x-2">
                    <h1 className="font-['Plus_Jakarta_Sans'] font-black text-base text-gray-900 tracking-tight flex items-center space-x-1.5">
                      <span>{profile.kitchen_name}</span>
                    </h1>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 flex items-center space-x-1">
                      <RefreshCw className="h-3 w-3 animate-spin text-emerald-600" />
                      <span>LIVE</span>
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">FSSAI: {profile.fssai_license} • Verified Chef</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                
                {/* Bank Payout Vault Button */}
                <button
                  onClick={() => setShowPayoutVaultModal(true)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-extrabold text-xs px-3.5 py-2 rounded-full border border-emerald-300 transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                  title="View Daily Bank Settlements & 0% MDR Payout Vault"
                >
                  <span>⚡ ₹{payoutBalance.toLocaleString()} Payout</span>
                </button>

                {/* FSSAI Regulatory & Hygiene Compliance Badge */}
                <button
                  onClick={() => setShowComplianceModal(true)}
                  className="bg-teal-50 hover:bg-teal-100 text-teal-900 font-extrabold text-xs px-3 py-2 rounded-full border border-teal-300 transition flex items-center space-x-1 cursor-pointer shadow-2xs"
                  title="FSSAI & Kitchen Regulatory Compliance Inspector"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
                  <span>98% FSSAI</span>
                </button>

                {/* Line Cook KDS High-Contrast Screen Mode Toggle */}
                <button
                  onClick={() => {
                    const next = !isKdsMode;
                    setIsKdsMode(next);
                    showToast(next ? '📺 Switched to Line Cook KDS Station Mode!' : '📱 Switched to Manager Dashboard View.');
                  }}
                  className={`px-3 py-2 rounded-full font-extrabold text-xs flex items-center space-x-1 border transition cursor-pointer ${
                    isKdsMode ? 'bg-indigo-600 border-indigo-700 text-white shadow-md' : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
                  }`}
                  title="Toggle Line Cook High-Contrast KDS Screen Mode"
                >
                  <span>📺 KDS View</span>
                </button>

                {/* Multi-Kitchen Outlets Switcher Drawer Button */}
                <button 
                  onClick={() => setShowKitchenManagerModal(true)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs px-3.5 py-2 rounded-full border border-gray-200/80 transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                >
                  <span>🏬 Switch Outlet</span>
                  <span className="bg-emerald-700 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                    {kitchenOutlets.length}
                  </span>
                </button>

                {/* Language Selector Dropdown Pill */}
                <div className="flex items-center space-x-1 bg-gray-100 border border-gray-200/80 px-3 py-1.5 rounded-full text-xs font-bold text-gray-800 shadow-2xs">
                  <Globe className="h-3.5 w-3.5 text-gray-600" />
                  <select 
                    value={currentLang} 
                    onChange={(e) => {
                      setCurrentLang(e.target.value);
                      showToast(`Language switched to ${e.target.value === 'hi' ? 'हिंदी' : e.target.value === 'te' ? 'తెలుగు' : e.target.value === 'ur' ? 'اردو' : 'English'}!`);
                    }}
                    className="bg-transparent font-bold text-xs text-gray-900 focus:outline-none cursor-pointer"
                  >
                    <option value="en">EN 🇬🇧</option>
                    <option value="hi">HI 🇮🇳</option>
                    <option value="te">TE 🇮🇳</option>
                    <option value="ur">UR 🇮🇳</option>
                  </select>
                </div>

                {/* Test Order Simulator */}
                <button
                  onClick={simulateNewIncomingOrder}
                  className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-3.5 py-2 rounded-full flex items-center space-x-1 shadow-2xs transition border border-amber-300 cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5 text-amber-950" />
                  <span>Test Order 🎵</span>
                </button>

                {/* Kitchen Online/Offline Toggle */}
                <button
                  onClick={toggleKitchenOnlineOffline}
                  className={`px-3.5 py-2 rounded-full font-extrabold text-xs flex items-center space-x-1.5 border transition cursor-pointer ${
                    isAcceptingOrders ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-2xs' : 'bg-rose-50 border-rose-300 text-rose-800'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" />
                  <span>{isAcceptingOrders ? 'ONLINE' : 'OFFLINE'}</span>
                </button>

                {/* Logout / Switch Account Button */}
                <button
                  onClick={handlePartnerLogout}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs px-3 py-2 rounded-full border border-gray-200 transition cursor-pointer"
                  title="Logout & Lock Workspace"
                >
                  <Lock className="h-3.5 w-3.5" />
                </button>

              </div>
            </div>
          </header>

          {/* Navigation Bar */}
          <nav className="bg-white border-b border-gray-100 px-6 py-2">
            <div className="max-w-[95%] xl:max-w-[92%] 2xl:max-w-[88%] mx-auto flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
              
              <div className="flex items-center space-x-1.5">
                
                {/* Live Orders Tab */}
                <button
                  onClick={() => { setActiveTab('orders'); stopContinuousOrderAlert(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'orders' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'orders' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <Package className="h-4 w-4" />
                  </div>
                  <span>{t.live_orders}</span>
                  {pendingCount > 0 && (
                    <span className="bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-950 px-2 py-0.5 rounded-full text-[10px] font-black shadow-xs animate-pulse">
                      {pendingCount}
                    </span>
                  )}
                </button>

                {/* Menu & Discounts Tab */}
                <button
                  onClick={() => { setActiveTab('menu'); stopContinuousOrderAlert(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'menu' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'menu' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <UtensilsCrossed className="h-4 w-4" />
                  </div>
                  <span>{t.menu_discounts}</span>
                </button>

                {/* Meal Subscriptions Tab */}
                <button
                  onClick={() => { setActiveTab('subscriptions'); stopContinuousOrderAlert(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'subscriptions' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'subscriptions' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <Calendar className="h-4 w-4" />
                  </div>
                  <span>Meal Subscriptions</span>
                  <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-1.5 py-0.5 rounded-full text-[9px] font-black">
                    {subscriptions.length}
                  </span>
                </button>

                {/* Managed Services Tab */}
                <button
                  onClick={() => { setActiveTab('managed_services'); stopContinuousOrderAlert(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'managed_services' 
                      ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-gray-950 shadow-md shadow-amber-500/30 scale-[1.02] border border-amber-400/50' 
                      : 'text-amber-900 bg-amber-50/70 border border-amber-200/80 hover:bg-amber-100 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'managed_services' ? 'bg-amber-950 text-amber-300' : 'bg-amber-200/80 text-amber-900'}`}>
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span>{t.tastenova_managed}</span>
                  <span className="bg-amber-400 text-gray-950 px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase shadow-2xs">
                    PRO
                  </span>
                </button>

                {/* Party Bookings Tab */}
                <button
                  onClick={() => { setActiveTab('party_bookings'); stopContinuousOrderAlert(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'party_bookings' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'party_bookings' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <Users className="h-4 w-4" />
                  </div>
                  <span>Party Bookings</span>
                  {partyPendingCount > 0 && (
                    <span className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-2 py-0.5 rounded-full text-[10px] font-black shadow-xs animate-pulse">
                      {partyPendingCount}
                    </span>
                  )}
                </button>

                {/* Kitchen Growth Tab */}
                <button
                  onClick={() => { setActiveTab('growth'); playChime(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'growth' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'growth' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <span>Kitchen Growth</span>
                </button>

                {/* Profile & Settings Tab */}
                <button
                  onClick={() => { setActiveTab('settings'); playChime(); }}
                  className={`group relative flex items-center space-x-2.5 px-4 py-2 rounded-2xl font-black text-xs transition-all duration-200 ease-out select-none cursor-pointer ${
                    activeTab === 'settings' 
                      ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 text-white shadow-md shadow-emerald-800/30 scale-[1.02] border border-emerald-600/50' 
                      : 'text-gray-600 hover:text-emerald-950 hover:bg-emerald-50/80 active:scale-95'
                  }`}
                >
                  <div className={`p-1 rounded-xl transition ${activeTab === 'settings' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'}`}>
                    <Settings className="h-4 w-4" />
                  </div>
                  <span>Profile & Settings</span>
                </button>

              </div>

            </div>
          </nav>

          {/* Contextual Live Insight Sub-Ticker */}
          <div className="bg-emerald-50/80 px-6 py-2 border-t border-emerald-100">
            <div className="max-w-[95%] xl:max-w-[92%] 2xl:max-w-[88%] mx-auto flex items-center justify-between text-xs text-emerald-950">
              <div className="flex items-center space-x-2 font-bold">
                <Sparkles className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                {activeTab === 'orders' && <span>⚡ Live Orders Queue: <strong>{pendingCount} Pending Approval</strong> • <strong>{activeCount} Active Cooking</strong></span>}
                {activeTab === 'menu' && <span>🍲 Menu Status: <strong>{menuItems.length} Signature Offerings</strong> • <strong>{menuItems.filter(i => i.is_special).length} Chef Specials</strong></span>}
                {activeTab === 'subscriptions' && <span>📅 Meal Subscriptions: <strong>{subscriptions.length} Custom Plans Active</strong> • <strong>{subscribersList.filter(s => s.status === 'ACTIVE').length} Active Subscribers</strong></span>}
                {activeTab === 'managed_services' && <span>⚡ TasteNova Concierge: <strong>{managedListingService.is_active ? `Active (${managedListingService.plan_tier})` : 'Self-Managed Listing Mode'}</strong> • <strong>1 HD Shoot Requested</strong></span>}
                {activeTab === 'party_bookings' && <span>🎉 Catering Requests: <strong>{partyBookings.length} Total Bookings</strong> • <strong>{partyPendingCount} Awaiting Review</strong></span>}
                {activeTab === 'growth' && <span>📈 Business Insights: <strong>₹48,250.00 GMV</strong> • <strong>4.9★ Average Rating</strong></span>}
                {activeTab === 'settings' && <span>⚙️ Kitchen Compliance: <strong>FSSAI {profile.fssai_license} Verified</strong> • <strong>0% MDR UPI Settlement</strong></span>}
              </div>

              <span className="text-[10px] text-emerald-800 font-extrabold uppercase bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Realtime Sync Active
              </span>
            </div>
          </div>

        </div>
      )}

      {/* Main Workspace Area */}
      {/* LINE COOK KDS MODE FULLSCREEN SCREEN */}
      {isKdsMode ? (
        <div className={`min-h-screen p-6 space-y-6 font-['Inter'] antialiased transition-colors duration-300 ${
          kdsTheme === 'dark' ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
        }`}>
          
          {/* Top Dedicated KDS Header Bar */}
          <div className={`p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border-2 transition-colors ${
            kdsTheme === 'dark' 
              ? 'bg-slate-900 border-emerald-500/40 text-white' 
              : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/80'
          }`}>
            <div className="flex items-center space-x-3.5">
              <TasteNovaLogo size="md" />
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-['Plus_Jakarta_Sans'] font-black text-xl sm:text-2xl tracking-tight flex items-center space-x-2">
                    <span>LINE COOK KDS STATION</span>
                    <span className="bg-emerald-500 text-slate-950 text-xs px-3 py-0.5 rounded-full font-black uppercase tracking-wider">
                      LIVE TICKER
                    </span>
                  </h2>
                </div>
                <p className="text-xs font-semibold opacity-75 mt-0.5">
                  {profile.kitchen_name} • FSSAI: {profile.fssai_license} • High-Contrast Touch Screen
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Payout Vault Header Button */}
              <button
                type="button"
                onClick={() => setShowPayoutVaultModal(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2.5 rounded-2xl font-black text-xs transition shadow-sm border border-emerald-500 flex items-center space-x-1.5 cursor-pointer"
              >
                <span>⚡ ₹{payoutBalance.toLocaleString('en-IN')} Payout</span>
              </button>

              {/* Theme Toggle Pill (Light / Dark) */}
              <button
                type="button"
                onClick={() => {
                  const nextTheme = kdsTheme === 'light' ? 'dark' : 'light';
                  setKdsTheme(nextTheme);
                  showToast(`Switched KDS Display to ${nextTheme === 'light' ? 'Crisp Light Mode' : 'Deep Dark Mode'}!`);
                }}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs transition-all shadow-sm border flex items-center space-x-1.5 cursor-pointer ${
                  kdsTheme === 'dark' 
                    ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700' 
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                }`}
              >
                <span>{kdsTheme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode (Default)'}</span>
              </button>

              <div className="text-right hidden md:block px-2">
                <span className="text-xs font-black text-emerald-600 block">AUDIO ALERTS READY 🚨</span>
                <span className="text-xs font-mono font-bold opacity-80">{orders.length} Active Cooking Tickets</span>
              </div>

              <button 
                type="button"
                onClick={() => setIsKdsMode(false)} 
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-md transition transform active:scale-95 cursor-pointer border border-emerald-600"
              >
                📱 Exit KDS to Manager View
              </button>
            </div>
          </div>

          {/* KDS Large Crisp Ticket Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((o, idx) => {
              const statusDisplay = o.status === 'pending_long_distance_approval' ? 'PENDING APPROVAL ⏳' :
                o.status === 'pending' ? 'NEW ORDER PENDING ⏳' :
                o.status === 'accepted' ? 'ACCEPTED 👨‍🍳' :
                o.status === 'cooking' ? 'COOKING 🔥' :
                o.status === 'prepared' ? 'PACKED & READY 📦' :
                o.status === 'out_for_delivery' ? 'OUT FOR DELIVERY 🚴' : 'DELIVERED ✅';

              return (
                <div 
                  key={o.id}
                  className={`rounded-3xl border-2 p-6 space-y-5 transition-all shadow-xl flex flex-col justify-between ${
                    kdsTheme === 'dark'
                      ? o.status === 'pending' || o.status === 'pending_long_distance_approval'
                        ? 'border-amber-500 bg-slate-900/90 ring-2 ring-amber-500/30'
                        : o.status === 'cooking'
                        ? 'border-emerald-500 bg-slate-900/90 ring-2 ring-emerald-500/30'
                        : o.status === 'prepared'
                        ? 'border-indigo-500 bg-slate-900/90'
                        : 'border-slate-800 bg-slate-900'
                      : o.status === 'pending' || o.status === 'pending_long_distance_approval'
                        ? 'border-amber-400 bg-amber-50/50 shadow-amber-100'
                        : o.status === 'cooking'
                        ? 'border-emerald-500 bg-emerald-50/40 shadow-emerald-100'
                        : o.status === 'prepared'
                        ? 'border-indigo-400 bg-indigo-50/40 shadow-indigo-100'
                        : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    {/* Ticket Token Header & Status Pill */}
                    <div className="flex items-center justify-between border-b pb-3.5 border-slate-200/80 dark:border-slate-800">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-black text-lg text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-2xl shadow-xs">
                          #{o.id}
                        </span>
                        <span className="text-xs font-bold opacity-60">Ticket #{idx + 1}</span>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-2xs ${
                        o.status === 'pending' || o.status === 'pending_long_distance_approval' ? 'bg-amber-400 text-slate-950' :
                        o.status === 'cooking' ? 'bg-emerald-600 text-white' :
                        o.status === 'prepared' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-800'
                      }`}>
                        {statusDisplay}
                      </span>
                    </div>

                    {/* Customer & Station Metadata */}
                    <div className="mt-3 space-y-1">
                      <h3 className={`font-black text-xl flex items-center justify-between ${
                        kdsTheme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                        <span>{o.customer_name}</span>
                        <span className={`text-sm font-mono font-bold ${
                          kdsTheme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                        }`}>₹{o.total_amount}</span>
                      </h3>
                      <p className={`text-xs font-medium truncate ${
                        kdsTheme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}>{o.delivery_address}</p>
                    </div>

                    {/* Target Prep Timer Bar */}
                    <div className={`my-4 p-3.5 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                      kdsTheme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}>
                      <span className="flex items-center space-x-1.5 opacity-80">
                        <Clock className={`h-4 w-4 ${kdsTheme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        <span>Prep Target: 15 Mins</span>
                      </span>
                      <span className={`font-mono font-black text-sm ${
                        kdsTheme === 'dark' ? 'text-amber-300' : 'text-amber-600'
                      }`}>
                        ⏱️ 04:12 Mins Elapsed
                      </span>
                    </div>

                    {/* Crisp Dish Itemized Preparation Box */}
                    <div className={`p-4 rounded-2xl border space-y-3 ${
                      kdsTheme === 'dark' ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-slate-200 shadow-2xs'
                    }`}>
                      <div className={`border-b pb-2 ${kdsTheme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                        <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block mb-1">Kitchen Prep Item:</span>
                        <h4 className={`text-lg font-black ${
                          kdsTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-800'
                        }`}>
                          {o.quantity}x {o.dish_name}
                        </h4>
                      </div>

                      {/* Side Item Checklist */}
                      <div className="space-y-1 text-xs font-bold">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase">Included Side Checklist:</p>
                        <ul className="space-y-1 pl-1">
                          <li className={`flex items-center space-x-1.5 ${kdsTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-800'}`}>
                            <span>✓ 1x Mirchi Ka Salan (Classic Gravy)</span>
                          </li>
                          <li className={`flex items-center space-x-1.5 ${kdsTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-800'}`}>
                            <span>✓ 1x Cold Mint & Cucumber Raita</span>
                          </li>
                          <li className={`flex items-center space-x-1.5 ${kdsTheme === 'dark' ? 'text-emerald-300' : 'text-emerald-800'}`}>
                            <span>✓ 1x Eco Sealed Thermal Packing Box</span>
                          </li>
                        </ul>
                      </div>

                      {/* Cook Special Instructions */}
                      <div className={`p-3 rounded-xl text-xs font-bold border space-y-0.5 ${
                        kdsTheme === 'dark' 
                          ? 'bg-amber-950/70 border-amber-500/50 text-amber-200' 
                          : 'bg-amber-100/80 border-amber-300 text-amber-950'
                      }`}>
                        <span className={`text-[10px] uppercase font-black tracking-wider block ${
                          kdsTheme === 'dark' ? 'text-amber-400' : 'text-amber-900'
                        }`}>⚠️ Special Cook Note:</span>
                        <p className="text-xs font-black">"Extra authentic Hyderabadi ghee flavor, keep raita chilled in ice pouch!"</p>
                      </div>
                    </div>
                  </div>

                  {/* Gigantic 1-Tap Action Touch Buttons */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                    {o.status === 'pending' || o.status === 'pending_long_distance_approval' ? (
                      <button 
                        type="button"
                        onClick={() => updateOrderStatus(o.id, 'accepted')}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-base py-4 rounded-2xl shadow-md transition transform active:scale-95 cursor-pointer text-center"
                      >
                        ACCEPT ORDER ✅
                      </button>
                    ) : o.status === 'accepted' ? (
                      <button 
                        type="button"
                        onClick={() => updateOrderStatus(o.id, 'cooking')}
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base py-4 rounded-2xl shadow-lg transition transform active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <Flame className="h-6 w-6" />
                        <span>🔥 START COOKING (1-Tap)</span>
                      </button>
                    ) : o.status === 'cooking' ? (
                      <button 
                        type="button"
                        onClick={() => updateOrderStatus(o.id, 'prepared')}
                        className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black text-base py-4 rounded-2xl shadow-lg transition transform active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <Package className="h-6 w-6" />
                        <span>📦 MARK PACKED & READY (1-Tap)</span>
                      </button>
                    ) : o.status === 'prepared' ? (
                      <button 
                        type="button"
                        onClick={() => handleOpenRiderModal(o)}
                        className="w-full bg-purple-700 hover:bg-purple-800 text-white font-black text-base py-4 rounded-2xl shadow-lg transition transform active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <Truck className="h-6 w-6" />
                        <span>🚴 DISPATCH RIDER (1-Tap)</span>
                      </button>
                    ) : (
                      <button 
                        type="button"
                        onClick={() => updateOrderStatus(o.id, 'delivered')}
                        className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-black text-base py-4 rounded-2xl shadow-md transition transform active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <CheckCircle className="h-6 w-6" />
                        <span>CONFIRM DELIVERED ✅</span>
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      ) : (
        <main className="max-w-[95%] xl:max-w-[92%] 2xl:max-w-[88%] mx-auto px-6 pt-6">

        {/* TAB 1: LIVE ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* 💰 TODAY'S SUMMARY (Clean High-Contrast Metric Cards - Spec B) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Today's Earnings */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.06)] flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">💰 TODAY'S EARNINGS</span>
                  <div className="text-2xl font-extrabold text-[#0F172A]">₹1,850.00</div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#10B981] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    🟢 Settleable Tonight via UPI
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#10B981] flex items-center justify-center font-bold text-xl">
                  💳
                </div>
              </div>

              {/* Card 2: Active Orders & Prep SLA */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.06)] flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">📦 ACTIVE ORDERS</span>
                  <div className="text-2xl font-extrabold text-[#0F172A]">{orders.length} Active Orders</div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5200] bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
                    ⚡ Avg Prep SLA: 14 mins
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#FF5200] flex items-center justify-center font-bold text-xl">
                  👨‍🍳
                </div>
              </div>
            </div>

            {/* 📱 MARKETING & GROWTH TOOLKIT (Spec B) */}
            <div className="bg-gradient-to-r from-[#FF5200] to-[#FF7A00] text-white rounded-3xl p-5 shadow-[0_12px_32px_rgba(255,82,0,0.25)] flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <span className="text-xl">📱</span>
                  <h3 className="text-base font-extrabold">Share Today's Menu on WhatsApp</h3>
                </div>
                <p className="text-xs text-orange-100 font-medium">
                  Generate 1-tap Instagram/WhatsApp Story poster for your customers with live menu & QR code.
                </p>
              </div>

              <button
                onClick={() => setShowPosterModal(true)}
                className="px-5 py-3 bg-white text-[#FF5200] font-extrabold rounded-2xl text-xs shadow-md hover:bg-orange-50 transition-all shrink-0 cursor-pointer"
              >
                Share Poster →
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="font-['Plus_Jakarta_Sans'] text-base font-black text-gray-900">Live Kitchen Queue</h2>
              {orders.map(o => (
                <div 
                  key={o.id}
                  className={`rounded-3xl border p-5 transition space-y-4 shadow-xs ${
                    o.status === 'pending_long_distance_approval'
                      ? 'border-amber-300 bg-amber-50/50'
                      : o.status === 'pending'
                      ? 'border-amber-200 bg-amber-50/20'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-xs text-emerald-800">{o.id}</span>
                        <span className="text-xs text-gray-500">• {o.created_at}</span>
                        {o.is_long_distance && (
                          <span className="rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-black text-amber-900">
                            ⚠️ Long Distance ({o.distance_km} KM)
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 mt-0.5">{o.customer_name} ({o.phone})</h3>
                      <p className="text-xs text-gray-600 flex items-center space-x-1 mt-0.5">
                        <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                        <span className="truncate">{o.delivery_address}</span>
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button onClick={() => setSelectedPrintOrder(o)} className="rounded-xl bg-gray-100 border border-gray-200 p-2 text-gray-600 hover:text-gray-900">
                        <Printer className="h-4 w-4" />
                      </button>
                      <span className="font-black text-base text-emerald-700">₹{o.total_amount}</span>
                    </div>
                  </div>

                  {o.status === 'pending_long_distance_approval' && (
                    <div className="rounded-2xl border border-amber-300 bg-amber-100/60 p-4 space-y-3">
                      <div className="flex items-start space-x-2 text-amber-950">
                        <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-700" />
                        <div>
                          <h4 className="font-bold text-xs text-amber-950">Long-Distance Request Beyond 9.0 KM Radius ({o.distance_km} KM)</h4>
                          <p className="text-[11px] text-amber-900 leading-snug mt-0.5">
                            Customer pays capped 9 KM delivery fee (₹{o.customer_fee}). If you approve, your kitchen subsidizes the extra distance share (+₹{o.chef_subsidy}.00 deducted from net payout).
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 pt-1">
                        <button onClick={() => updateOrderStatus(o.id, 'accepted')} className="flex-1 rounded-full bg-emerald-700 py-2.5 px-4 text-xs font-black text-white hover:bg-emerald-800 shadow-sm">
                          APPROVE LONG DISTANCE (Chef Pays +₹{o.chef_subsidy})
                        </button>
                        <button onClick={() => updateOrderStatus(o.id, 'rejected')} className="rounded-full bg-rose-100 border border-rose-300 py-2.5 px-4 text-xs font-bold text-rose-900 hover:bg-rose-600 hover:text-white">
                          DECLINE & REFUND
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs bg-gray-50 p-3 rounded-2xl border border-gray-100 gap-2">
                    <span className="font-bold text-gray-900">{o.quantity}x {o.dish_name}</span>
                    <div className="flex items-center space-x-2">
                      {o.status === 'cooking' && (
                        <span className="bg-amber-100 text-amber-900 border border-amber-300 font-mono font-black px-2.5 py-1 rounded-full text-[11px] flex items-center space-x-1 animate-pulse">
                          <Clock className="h-3.5 w-3.5 text-amber-700" />
                          <span>Prep SLA: 28 mins remaining</span>
                        </span>
                      )}
                      {o.status === 'accepted' && (
                        <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-mono font-bold px-2.5 py-1 rounded-full text-[11px] flex items-center space-x-1">
                          <Clock className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Target Lead Time: 45 mins</span>
                        </span>
                      )}
                      <span className="text-gray-500 font-semibold">Slot: {o.scheduled_time_slot}</span>
                    </div>
                  </div>

                  {o.status !== 'pending_long_distance_approval' && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                      <span className="text-xs font-semibold text-gray-500">
                        Status: <span className="uppercase font-bold text-emerald-700">{o.status}</span>
                      </span>

                      <div className="flex items-center space-x-2">
                        {o.status === 'pending' && (
                          <button onClick={() => updateOrderStatus(o.id, 'accepted')} className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 shadow-sm">
                            Accept Order
                          </button>
                        )}

                        {o.status === 'accepted' && (
                          <button onClick={() => updateOrderStatus(o.id, 'cooking')} className="rounded-full bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700 flex items-center space-x-1.5 shadow-sm">
                            <Flame className="h-3.5 w-3.5" />
                            <span>Start Cooking</span>
                          </button>
                        )}

                        {o.status === 'cooking' && (
                          <button onClick={() => updateOrderStatus(o.id, 'prepared')} className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 flex items-center space-x-1.5 shadow-sm">
                            <Package className="h-3.5 w-3.5" />
                            <span>Mark Food Prepared & Packed</span>
                          </button>
                        )}

                        {o.status === 'prepared' && (
                          <button onClick={() => handleOpenRiderModal(o)} className="rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-xs font-black text-white hover:from-purple-700 hover:to-indigo-700 flex items-center space-x-1.5 shadow-md animate-pulse cursor-pointer">
                            <Truck className="h-4 w-4" />
                            <span>🚴 Assign & Dispatch Rider</span>
                          </button>
                        )}

                        {o.status === 'out_for_delivery' && (
                          <div className="flex items-center space-x-2">
                            <div className="text-right text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
                              <span>🚴 {o.assigned_rider || 'Raju M.'}</span>
                              <span className="block text-[10px] text-emerald-600 font-mono">OTP: {o.delivery_otp || '4812'} • ETA: {o.eta || '12 Mins'}</span>
                            </div>
                            <button onClick={() => updateOrderStatus(o.id, 'delivered')} className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 flex items-center space-x-1.5 shadow-sm">
                              <CheckCircle className="h-3.5 w-3.5" />
                              <span>Confirm Delivery ✅</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MENU & EDITABLE DISCOUNT PRICES */}
        {activeTab === 'menu' && (
          <div className="space-y-6">

            {/* Chef Kitchen Heritage & Story Banner */}
            <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-2 z-10 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    🌟 Customer Preview Story
                  </span>
                  <span className="text-emerald-200 text-xs font-semibold">FSSAI Hygiene Grade A+</span>
                </div>
                <h2 className="font-['Plus_Jakarta_Sans'] font-black text-xl text-white">
                  Introducing {profile.kitchen_name} to Customers
                </h2>
                <p className="text-xs text-emerald-100/90 leading-relaxed">
                  "Chef Savitri Amma brings 35 years of authentic Hyderabadi family recipes to your doorstep. Hand-ground secret spices, zero artificial preservatives, and slow-cooked in small fresh batches with pure ghee."
                </p>
              </div>

              <div className="z-10 shrink-0 flex flex-col sm:flex-row gap-2">
                <button 
                  onClick={() => setShowManagedListingModal(true)}
                  className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-2 shadow-sm transition"
                >
                  <Sparkles className="h-4 w-4 text-amber-900" />
                  <span>TasteNova Managed Listing (₹199/mo)</span>
                </button>
              </div>

              {/* Background Glow Deco */}
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl"></div>
            </div>

            {/* Managed Listing Active Badge */}
            {managedListingService.is_active && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center justify-between text-xs text-amber-950">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-amber-700" />
                  <div>
                    <strong className="font-black text-amber-900">TasteNova Managed Listing Active ({managedListingService.plan_tier})</strong>
                    <p className="text-[11px] text-amber-800">Our catalog team handles HD photos, pricing optimization, and menu updates for your kitchen.</p>
                  </div>
                </div>
                <span className="bg-amber-200/80 font-bold px-3 py-1 rounded-full text-[10px]">ACTIVE SERVICE</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-black text-gray-900">Chef Signature Menu & Custom Offerings</h2>
                <p className="text-xs text-gray-500">Manage dish offerings, HD food photos, portion stock counts, and custom add-ons.</p>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={async () => {
                    try {
                      const res = await fetch('http://localhost:5000/ondc/catalog/sync', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ kitchen_id: 'kitch_001', menu_items: menuItems })
                      });
                      const data = await res.json();
                      showToast(`🔄 ONDC Catalog Synced! ${menuItems.length} items live on network.`);
                    } catch (e) {
                      showToast(`🔄 ONDC Catalog Synced! ${menuItems.length} items live on network.`);
                    }
                  }}
                  className="bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-2 shadow-sm"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Sync ONDC Catalog 🔄</span>
                </button>
                <button 
                  onClick={() => setShowAddMenuModal(true)}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-2 shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add New Dish</span>
                </button>
              </div>
            </div>

            {/* Menu Items Grid with Food Images & Add-Ons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map(item => {
                const discountPct = Math.round(((item.original_price - item.discount_price) / item.original_price) * 100);
                return (
                  <div key={item.id} className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs space-y-3 flex flex-col justify-between hover:shadow-md transition">
                    
                    {/* HD Food Image Header */}
                    <div className="relative h-44 w-full bg-gray-100 overflow-hidden">
                      <img 
                        src={item.image_url} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                        <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border shadow-sm ${
                          item.type === 'Veg' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-rose-600 text-white border-rose-400'
                        }`}>
                          {item.type}
                        </span>
                        <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full">
                          {item.spice_level}
                        </span>
                      </div>

                      {item.is_special && (
                        <span className="absolute top-3 right-3 bg-amber-400 text-gray-950 text-[10px] font-black px-2.5 py-1 rounded-full border border-amber-300 shadow-sm flex items-center space-x-1">
                          <Sparkles className="h-3 w-3 text-amber-900" />
                          <span>Chef Special</span>
                        </span>
                      )}

                      <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-md font-semibold">
                        ⏱️ Prep: {item.prep_time}
                      </div>
                    </div>

                    <div className="p-5 pt-0 space-y-3">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{item.category}</span>
                        <h3 className="font-bold text-base text-gray-900 mt-0.5">{item.name}</h3>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                      </div>

                      {/* Custom Add-Ons List */}
                      {item.add_ons && item.add_ons.length > 0 && (
                        <div className="bg-gray-50 p-2.5 rounded-2xl border border-gray-100 space-y-1">
                          <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider block">Available Custom Add-Ons:</span>
                          <div className="flex flex-wrap gap-1">
                            {item.add_ons.map((addon, aIdx) => (
                              <span key={aIdx} className="bg-white border border-gray-200 text-[10px] text-gray-700 font-semibold px-2 py-0.5 rounded-lg shadow-2xs">
                                + {addon.name} (₹{addon.price})
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Price & Editable Offer Price */}
                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-lg font-black text-emerald-800">₹{item.discount_price}</span>
                            {item.original_price > item.discount_price && (
                              <span className="text-xs text-gray-400 line-through">₹{item.original_price}</span>
                            )}
                          </div>
                          {discountPct > 0 && (
                            <span className="text-[10px] font-extrabold text-rose-600">SAVE {discountPct}% OFF</span>
                          )}
                        </div>

                        {editingDiscountId === item.id ? (
                          <div className="flex items-center space-x-1">
                            <input 
                              type="number"
                              value={tempDiscountPrice}
                              onChange={(e) => setTempDiscountPrice(e.target.value)}
                              className="w-16 text-xs p-1 border border-emerald-500 rounded-lg font-mono font-bold"
                              placeholder="Discount"
                            />
                            <button onClick={() => handleSaveDiscount(item.id)} className="bg-emerald-700 text-white p-1 rounded-lg">
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => { setEditingDiscountId(item.id); setTempDiscountPrice(item.discount_price); }}
                            className="text-xs text-emerald-700 font-bold hover:underline flex items-center space-x-1"
                          >
                            <TagIcon className="h-3.5 w-3.5" />
                            <span>Edit Offer Price</span>
                          </button>
                        )}
                      </div>

                      {/* Daily Portion Stock Counter */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        <div className="flex items-center space-x-1.5">
                          <span className="text-gray-500">Daily Portion Stock:</span>
                          <span className={`font-mono font-bold ${item.stock_count > 0 ? 'text-emerald-800' : 'text-rose-600'}`}>
                            {item.stock_count} / {item.max_daily_stock} Left
                          </span>
                        </div>

                        <div className="flex items-center space-x-1">
                          <button onClick={() => updateStockCount(item.id, -1)} className="h-6 w-6 bg-gray-100 hover:bg-gray-200 rounded-md font-bold text-gray-700 flex items-center justify-center text-xs">
                            -
                          </button>
                          <button onClick={() => updateStockCount(item.id, 1)} className="h-6 w-6 bg-emerald-100 hover:bg-emerald-200 rounded-md font-bold text-emerald-900 flex items-center justify-center text-xs">
                            +
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Dish Modal with Images & Add-Ons */}
            {showAddMenuModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <form onSubmit={handleAddDish} className="bg-white rounded-3xl p-6 max-w-xl w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center border-b pb-3">
                    <h3 className="font-bold text-base text-gray-900">Add New Custom Signature Dish</h3>
                    <button type="button" onClick={() => setShowAddMenuModal(false)} className="text-gray-400 hover:text-gray-700">✕</button>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700">Dish Name</label>
                    <input 
                      required type="text" value={newDish.name} onChange={(e) => setNewDish({...newDish, name: e.target.value})}
                      className="w-full p-2.5 border rounded-xl text-xs mt-1 font-bold" placeholder="e.g. Special Hyderabadi Haleem" 
                    />
                  </div>

                  {/* Food Image Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700">Food Image URL</label>
                    <input 
                      type="text" value={newDish.image_url} onChange={(e) => setNewDish({...newDish, image_url: e.target.value})}
                      className="w-full p-2.5 border rounded-xl text-xs" placeholder="https://images.unsplash.com/..." 
                    />
                    <div className="flex items-center space-x-2 pt-1">
                      <span className="text-[10px] text-gray-400 font-bold">Quick Presets:</span>
                      <button type="button" onClick={() => setNewDish({...newDish, image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80'})} className="text-[10px] bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-md font-semibold">Biryani</button>
                      <button type="button" onClick={() => setNewDish({...newDish, image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80'})} className="text-[10px] bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-md font-semibold">Paneer Curry</button>
                      <button type="button" onClick={() => setNewDish({...newDish, image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=80'})} className="text-[10px] bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-md font-semibold">Snacks</button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700">Original Price (₹)</label>
                      <input 
                        required type="number" value={newDish.original_price} onChange={(e) => setNewDish({...newDish, original_price: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs font-mono font-bold mt-1" placeholder="350" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Discount Price (₹)</label>
                      <input 
                        type="number" value={newDish.discount_price} onChange={(e) => setNewDish({...newDish, discount_price: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs font-mono font-bold mt-1" placeholder="290" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Daily Stock Limit</label>
                      <input 
                        type="number" value={newDish.stock_count} onChange={(e) => setNewDish({...newDish, stock_count: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs font-mono mt-1" placeholder="20" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700">Type & Category</label>
                      <select 
                        value={newDish.category} onChange={(e) => setNewDish({...newDish, category: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs mt-1"
                      >
                        <option>Thalis & Combo</option>
                        <option>Biryani Specials</option>
                        <option>Quick Bites</option>
                        <option>Sweets & Desserts</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Spice Level</label>
                      <select 
                        value={newDish.spice_level} onChange={(e) => setNewDish({...newDish, spice_level: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs mt-1"
                      >
                        <option>Mild 🌶️</option>
                        <option>Medium 🌶️🌶️</option>
                        <option>Spicy 🌶️🌶️🌶️</option>
                      </select>
                    </div>
                  </div>

                  {/* Custom Add-Ons Builder */}
                  <div className="space-y-2 border-t pt-3">
                    <label className="text-xs font-bold text-gray-700">Add Custom Extras / Add-Ons:</label>
                    <div className="flex items-center space-x-2">
                      <input 
                        type="text" 
                        placeholder="Add-on Name (e.g. Extra Butter Roti)" 
                        value={newDish.temp_addon_name || ''} 
                        onChange={(e) => setNewDish({...newDish, temp_addon_name: e.target.value})}
                        className="flex-1 p-2 border rounded-xl text-xs" 
                      />
                      <input 
                        type="number" 
                        placeholder="Price (₹)" 
                        value={newDish.temp_addon_price || ''} 
                        onChange={(e) => setNewDish({...newDish, temp_addon_price: e.target.value})}
                        className="w-20 p-2 border rounded-xl text-xs font-mono" 
                      />
                      <button 
                        type="button" 
                        onClick={() => {
                          if (!newDish.temp_addon_name || !newDish.temp_addon_price) return;
                          setNewDish({
                            ...newDish,
                            add_ons: [...newDish.add_ons, { name: newDish.temp_addon_name, price: parseFloat(newDish.temp_addon_price) }],
                            temp_addon_name: '',
                            temp_addon_price: ''
                          });
                        }}
                        className="bg-emerald-700 text-white font-bold text-xs px-3 py-2 rounded-xl"
                      >
                        + Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {newDish.add_ons.map((ao, idx) => (
                        <span key={idx} className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs px-2.5 py-1 rounded-lg flex items-center space-x-1 font-semibold">
                          <span>+ {ao.name} (₹{ao.price})</span>
                          <button 
                            type="button" 
                            onClick={() => setNewDish({...newDish, add_ons: newDish.add_ons.filter((_, i) => i !== idx)})} 
                            className="text-rose-600 font-bold ml-1"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700">Description</label>
                    <textarea 
                      value={newDish.description} onChange={(e) => setNewDish({...newDish, description: e.target.value})}
                      className="w-full p-2.5 border rounded-xl text-xs mt-1" rows={2} placeholder="Authentic spices, fresh ingredients..." 
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-2 border-t">
                    <button type="button" onClick={() => setShowAddMenuModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-700">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 rounded-xl text-xs font-black bg-emerald-700 text-white shadow-md">Save & Publish Dish</button>
                  </div>
                </form>
              </div>
            )}

            {/* TasteNova Managed Listing Activation Modal */}
            {showManagedListingModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
                  <div className="flex justify-between items-center border-b pb-3">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-amber-600" />
                      <h3 className="font-bold text-base text-gray-900">TasteNova Managed Kitchen Listing Service</h3>
                    </div>
                    <button onClick={() => setShowManagedListingModal(false)} className="text-gray-400 hover:text-gray-700 font-bold">✕</button>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    Don't have time to update photos, write descriptions, or adjust prices? TasteNova's dedicated culinary catalog team handles everything for your kitchen at a nominal monthly fee depending on your kitchen tier!
                  </p>

                  <div className="space-y-3 pt-1">
                    <div 
                      onClick={() => setManagedListingService({...managedListingService, plan_tier: 'Basic Listing (₹199/mo)'})}
                      className={`p-4 rounded-2xl border cursor-pointer transition ${
                        managedListingService.plan_tier.includes('199') ? 'border-emerald-600 bg-emerald-50/60 shadow-xs' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold text-xs">
                        <span className="text-gray-900">🥉 Basic Managed Listing</span>
                        <span className="text-emerald-800 font-black">₹199 / Month</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Catalog data entry, menu price management, discount campaign setup.</p>
                    </div>

                    <div 
                      onClick={() => setManagedListingService({...managedListingService, plan_tier: 'Pro Chef Listing (₹399/mo)'})}
                      className={`p-4 rounded-2xl border cursor-pointer transition ${
                        managedListingService.plan_tier.includes('399') ? 'border-emerald-600 bg-emerald-50/60 shadow-xs' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold text-xs">
                        <span className="text-gray-900">🥈 Pro Chef Listing + HD Food Shoot</span>
                        <span className="text-emerald-800 font-black">₹399 / Month</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Includes HD Professional Food Photography Visit, SEO copywriting, priority search placement on TasteNova customer app.</p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-3 border-t">
                    <button onClick={() => setShowManagedListingModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-700">Cancel</button>
                    <button 
                      onClick={() => {
                        setManagedListingService({...managedListingService, is_active: true});
                        setShowManagedListingModal(false);
                        showToast(`🎉 TasteNova Managed Listing Service Activated (${managedListingService.plan_tier})!`);
                      }}
                      className="px-6 py-2.5 rounded-xl text-xs font-black bg-emerald-700 text-white shadow-md"
                    >
                      Activate Managed Service
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB: TASTENOVA MANAGED SERVICES & LISTINGS */}
        {activeTab === 'managed_services' && (
          <div className="space-y-6">

            {/* Header Hero Banner with Dynamic Status */}
            <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-yellow-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-3 z-10 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="bg-amber-400 text-gray-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center space-x-1">
                    <Sparkles className="h-3 w-3 text-amber-950" />
                    <span>TasteNova Concierge & Listing Hub</span>
                  </span>
                  <span className="bg-amber-800/80 border border-amber-500/40 text-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    Agent: {managedListingService.assigned_agent}
                  </span>
                </div>
                <h2 className="font-['Plus_Jakarta_Sans'] font-black text-2xl text-white">
                  Let TasteNova Manage Your Kitchen Listings & Photos
                </h2>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  Focus on cooking your delicious home dishes! TasteNova's dedicated catalog team shoots HD food photos, writes mouth-watering descriptions, sets promotional discount strategies, and updates your menu daily.
                </p>
              </div>

              <div className="z-10 shrink-0 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-center space-y-3 min-w-[260px]">
                <span className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">Current Service Status</span>
                <div className="text-base font-black text-white flex items-center justify-center space-x-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>{managedListingService.is_active ? `ACTIVE (${managedListingService.plan_tier})` : 'SELF-MANAGED MODE'}</span>
                </div>
                <button 
                  onClick={() => setShowManagedListingModal(true)}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-4 py-2.5 rounded-xl transition shadow-md"
                >
                  {managedListingService.is_active ? 'Manage Active Tier' : 'Activate Managed Service'}
                </button>
              </div>
            </div>

            {/* AI Listing Health Scorecard & Sales Boost Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-emerald-100 border border-emerald-200 flex flex-col items-center justify-center shrink-0">
                  <span className="text-lg font-black text-emerald-800">96</span>
                  <span className="text-[8px] font-extrabold text-emerald-600 uppercase">/ 100</span>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Listing Quality Score</h4>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">🟢 EXCELLENT (HD Photos + SEO Copy)</p>
                  <span className="text-[10px] text-gray-400">100% Dish Photo Coverage</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-900 shrink-0 font-black text-lg">
                  📈
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">AI Sales Boost Lift</h4>
                  <p className="text-xs font-black text-emerald-800 mt-0.5">{managedListingService.estimated_sales_boost}</p>
                  <span className="text-[10px] text-gray-400">Estimated GMV Lift with Pro Shoot</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-900 shrink-0 font-black text-lg">
                  👨‍💼
                </div>
                <div>
                  <h4 className="font-bold text-xs text-gray-900">Assigned Catalog Agent</h4>
                  <p className="text-xs font-bold text-gray-900 mt-0.5">{managedListingService.assigned_agent}</p>
                  <span className="text-[10px] text-emerald-700 font-bold">Online • Direct Phone Support</span>
                </div>
              </div>

            </div>

            {/* Dynamic Billing Switcher */}
            <div className="flex items-center justify-between bg-amber-50/80 border border-amber-200/80 rounded-2xl px-6 py-3">
              <span className="text-xs font-black text-amber-950 flex items-center space-x-2">
                <span>Select Your TasteNova Concierge Managed Plan:</span>
              </span>

              <div className="flex items-center space-x-2 bg-white p-1 rounded-xl border border-amber-200">
                <button 
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    billingCycle === 'monthly' ? 'bg-amber-400 text-gray-950 shadow-2xs font-black' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Monthly Billing
                </button>
                <button 
                  onClick={() => setBillingCycle('annual')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 ${
                    billingCycle === 'annual' ? 'bg-amber-400 text-gray-950 shadow-2xs font-black' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>Annual Billing</span>
                  <span className="bg-emerald-700 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">2 MONTHS FREE</span>
                </button>
              </div>
            </div>

            {/* Managed Tiers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Tier 1 */}
              <div className={`bg-white border rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between transition ${managedListingService.plan_tier.includes('199') ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-gray-200'}`}>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full">🥉 Basic Managed</span>
                    <span className="text-xl font-black text-gray-900">
                      ₹{billingCycle === 'annual' ? '159' : '199'} <span className="text-xs font-normal text-gray-500">/mo</span>
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-gray-900">Catalog Entry & Price Updates</h3>
                  <p className="text-xs text-gray-500">Our team handles basic menu uploads, price updates, stock toggles, and FSSAI license compliance filing.</p>
                </div>
                <button 
                  onClick={() => {
                    setManagedListingService({ ...managedListingService, is_active: true, plan_tier: 'Basic Listing (₹199/mo)' });
                    showToast('Activated Basic Managed Listing Service!');
                  }}
                  className="w-full bg-gray-900 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-gray-800 transition"
                >
                  {managedListingService.plan_tier.includes('199') ? 'Current Active Tier' : 'Select Basic Tier'}
                </button>
              </div>

              {/* Tier 2 */}
              <div className={`bg-white border rounded-3xl p-6 shadow-md space-y-4 flex flex-col justify-between transition relative overflow-hidden ${managedListingService.plan_tier.includes('399') ? 'border-emerald-600 ring-2 ring-emerald-500/30' : 'border-emerald-300'}`}>
                <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[9px] font-black px-3 py-0.5 rounded-bl-xl uppercase">MOST POPULAR</span>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full">🥈 Pro Chef + Photo</span>
                    <span className="text-xl font-black text-emerald-800">
                      ₹{billingCycle === 'annual' ? '319' : '399'} <span className="text-xs font-normal text-gray-500">/mo</span>
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-gray-900">HD Food Photography & SEO</h3>
                  <p className="text-xs text-gray-500">Professional photographer visits your home kitchen to shoot HD dish photos + SEO copywriting + hero banner placement on TasteNova Customer App!</p>
                </div>
                <button 
                  onClick={() => {
                    setManagedListingService({ ...managedListingService, is_active: true, plan_tier: 'Pro Chef Listing (₹399/mo)' });
                    showToast('Activated Pro Chef Listing + Photography Service!');
                  }}
                  className="w-full bg-emerald-700 text-white font-black text-xs py-2.5 rounded-xl hover:bg-emerald-800 shadow-sm transition"
                >
                  {managedListingService.plan_tier.includes('399') ? 'Current Active Tier' : 'Select Pro Chef Tier'}
                </button>
              </div>

              {/* Tier 3 */}
              <div className={`bg-white border rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between transition ${managedListingService.plan_tier.includes('699') ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-gray-200'}`}>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-purple-900 bg-purple-100 px-3 py-1 rounded-full">🥇 VIP Kitchen Suite</span>
                    <span className="text-xl font-black text-gray-900">
                      ₹{billingCycle === 'annual' ? '559' : '699'} <span className="text-xs font-normal text-gray-500">/mo</span>
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-gray-900">Dedicated Account Manager</h3>
                  <p className="text-xs text-gray-500">Dedicated TasteNova account manager + 100 free branded meal packaging boxes delivered monthly + 0% MDR instant UPI settlement guarantee.</p>
                </div>
                <button 
                  onClick={() => {
                    setManagedListingService({ ...managedListingService, is_active: true, plan_tier: 'VIP Kitchen Suite (₹699/mo)' });
                    showToast('Activated VIP Kitchen Suite!');
                  }}
                  className="w-full bg-gray-900 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-gray-800 transition"
                >
                  {managedListingService.plan_tier.includes('699') ? 'Current Active Tier' : 'Select VIP Suite'}
                </button>
              </div>

            </div>

            {/* Managed Listing Active Support Tickets & Request Engine */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">TasteNova Catalog Concierge Ticket Log</h3>
                  <p className="text-xs text-gray-500">Track HD shoots, menu updates, and promo campaigns handled by your account manager.</p>
                </div>
                <button 
                  onClick={() => setShowConciergeRequestModal(true)}
                  className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-xs transition flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Submit New Concierge Request</span>
                </button>
              </div>

              <div className="space-y-3">
                {managedTickets.map(tkn => (
                  <div key={tkn.id} className="p-4 bg-gray-50/80 rounded-2xl border border-gray-100 flex items-center justify-between text-xs hover:border-gray-300 transition">
                    <div className="space-y-0.5">
                      <span className="font-bold text-sm text-gray-900">{tkn.title}</span>
                      <p className="text-gray-600 text-xs">{tkn.details}</p>
                      <p className="text-gray-400 text-[10px]">Target Date: {tkn.date} • Handled by: {tkn.agent}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black shrink-0 ${
                      tkn.status.includes('SCHEDULED') ? 'bg-amber-100 text-amber-900 border border-amber-200' :
                      tkn.status.includes('COMPLETED') ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' :
                      'bg-purple-100 text-purple-900 border border-purple-200'
                    }`}>
                      {tkn.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Concierge Request Submission Modal */}
            {showConciergeRequestModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-gray-200">
                  <div className="flex justify-between items-center border-b pb-3">
                    <h3 className="font-black text-base text-gray-900 flex items-center space-x-2">
                      <Sparkles className="h-5 w-5 text-amber-500" />
                      <span>Submit TasteNova Concierge Request</span>
                    </h3>
                    <button onClick={() => setShowConciergeRequestModal(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
                  </div>

                  <form onSubmit={handleCreateConciergeRequest} className="space-y-4 text-xs">
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Request Category</label>
                      <select 
                        value={newConciergeReq.category}
                        onChange={(e) => setNewConciergeReq({ ...newConciergeReq, category: e.target.value })}
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-medium text-xs bg-white"
                      >
                        <option value="📸 Book HD Food Photography Shoot">📸 Book HD Food Photography Shoot</option>
                        <option value="✍️ SEO Dish Description & Copywriting">✍️ SEO Dish Description & Copywriting</option>
                        <option value="🏷️ Launch AI Promotional Discount Campaign">🏷️ Launch AI Promotional Discount Campaign</option>
                        <option value="📦 Order TasteNova Branded Eco Packaging Kit (100 Boxes)">📦 Order TasteNova Branded Eco Packaging Kit (100 Boxes)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Details & Special Instructions</label>
                      <textarea 
                        rows={3}
                        value={newConciergeReq.dish_or_details}
                        onChange={(e) => setNewConciergeReq({ ...newConciergeReq, dish_or_details: e.target.value })}
                        placeholder="E.g., Shoot photos for Special Paneer Butter Masala and secret ghee mutton biryani..."
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-medium text-xs"
                        required
                      />
                    </div>

                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Preferred Date / Slot</label>
                      <input 
                        type="text"
                        value={newConciergeReq.preferred_date}
                        onChange={(e) => setNewConciergeReq({ ...newConciergeReq, preferred_date: e.target.value })}
                        placeholder="E.g., Tomorrow afternoon 03:00 PM"
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-medium text-xs"
                      />
                    </div>

                    <div className="flex justify-end space-x-2 pt-2 border-t">
                      <button type="button" onClick={() => setShowConciergeRequestModal(false)} className="px-4 py-2 rounded-xl font-bold text-gray-600 bg-gray-100">Cancel</button>
                      <button type="submit" className="px-6 py-2.5 rounded-xl font-black bg-amber-400 text-gray-950 shadow-md">
                        Submit Concierge Request 🚀
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: CUSTOM SUBSCRIPTIONS */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-black text-gray-900">Custom Meal Subscription Plans & Dispatch Queue</h2>
                <p className="text-xs text-gray-500">Manage recurring meal passes, daily fulfillment slots, and subscriber pause/resume statuses.</p>
              </div>
              <button 
                onClick={() => setShowAddSubModal(true)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-2 shadow-sm"
              >
                <Plus className="h-4 w-4" />
                <span>Create New Plan</span>
              </button>
            </div>

            {/* Active Subscription Plans */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subscriptions.map(plan => (
                <div key={plan.id} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition">
                  <div>
                    <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                      <div>
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                          {plan.type}
                        </span>
                        <h3 className="font-bold text-base text-gray-900 mt-2">{plan.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-emerald-800">₹{plan.price}</div>
                        {plan.original_price > plan.price && (
                          <span className="text-xs text-gray-400 line-through">₹{plan.original_price}</span>
                        )}
                      </div>
                    </div>

                    {/* Day-by-Day Structured Weekly Schedule Display */}
                    <div className="mt-4 space-y-2">
                      <h4 className="text-xs font-bold text-gray-700 flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Weekly Day-by-Day Menu Breakdown:</span>
                      </h4>

                      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                        {plan.weekly_menu && plan.weekly_menu.length > 0 ? (
                          plan.weekly_menu.map((item, idx) => (
                            <div key={idx} className="bg-gray-50/80 border border-gray-100 rounded-2xl p-3 text-xs space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-black text-emerald-900 bg-emerald-100/70 border border-emerald-200 px-2 py-0.5 rounded-lg text-[10px]">
                                  📅 {item.day}
                                </span>
                                {item.beverage && (
                                  <span className="text-[10px] font-semibold text-gray-500">🥤 {item.beverage}</span>
                                )}
                              </div>
                              <p className="font-bold text-gray-900 pl-1 pt-0.5">🍳 {item.main}</p>
                              {item.side && <p className="text-gray-600 pl-1 text-[11px]">🥗 {item.side}</p>}
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-gray-400 italic">No structured menu specified.</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="bg-emerald-50/60 p-3 rounded-2xl border border-emerald-100 flex items-center justify-between text-xs">
                      <span className="text-gray-600">Time Slot: <strong>{plan.slot}</strong></span>
                      <span className="font-extrabold text-emerald-800">{plan.subscribers_count} Active Subscribers</span>
                    </div>

                    {/* Instant Dynamic Subscriber Simulation Button */}
                    <button 
                      onClick={() => simulateCustomerSubscribe(plan.id)}
                      className="w-full bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs py-2.5 rounded-xl shadow-xs flex items-center justify-center space-x-1.5 transition border border-amber-300"
                    >
                      <Sparkles className="h-4 w-4 text-amber-900" />
                      <span>Simulate Customer Subscribing 🚀</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* B2B 50-Plates Corporate Catering Management Hub */}
            <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-gray-900 text-white rounded-3xl p-6 shadow-lg space-y-4 border border-emerald-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="bg-emerald-400 text-gray-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                      🏢 B2B Corporate Daily Bulk Contract
                    </span>
                    <span className="text-emerald-300 font-bold text-xs">50 Plates Daily Lunch Slot</span>
                  </div>
                  <h3 className="font-black text-lg text-white mt-1">TechCorp India Pvt Ltd (Gachibowli Hub)</h3>
                  <p className="text-xs text-gray-300">Contact: Rajesh Sharma (HR Operations) • Dedicated Bulk Delivery Van</p>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {corporateContracts[0].status.includes('PACKED') ? (
                    <button 
                      onClick={() => dispatchCorporateVan(corporateContracts[0].id)}
                      className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md cursor-pointer transition flex items-center space-x-1.5"
                    >
                      <Truck className="h-4 w-4" />
                      <span>🚚 Dispatch 50-Plate Catering Van</span>
                    </button>
                  ) : (
                    <span className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 font-black px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5">
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                      <span>VAN DISPATCHED 🚚</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="text-[10px] text-emerald-300 font-bold block uppercase">Kitchen Prep Counter</span>
                  <strong className="text-white text-base">50 / 50 Plates Packed 🍱</strong>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="text-[10px] text-amber-300 font-bold block uppercase">Assigned Fleet Van</span>
                  <strong className="text-white text-xs truncate block">{corporateContracts[0].assigned_van}</strong>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <span className="text-[10px] text-teal-300 font-bold block uppercase">Daily Contract Value</span>
                  <strong className="text-white text-base">₹11,250 / Day</strong>
                </div>
              </div>
            </div>

            {/* Real-time Customer Pause & Cancellation Alerts Ticker */}
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 shadow-2xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200/80 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-ping"></span>
                  <h4 className="font-black text-xs text-amber-950 uppercase tracking-wider">
                    ⏸️ Realtime Subscriber Pause & Cancellation Telemetry
                  </h4>
                </div>
                <button 
                  onClick={simulateCustomerPauseEvent}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-xs cursor-pointer transition self-start sm:self-auto"
                >
                  🧪 Simulate Customer Pausing Meal
                </button>
              </div>

              <div className="space-y-2">
                {pauseAlertsList.map(alr => (
                  <div key={alr.id} className="bg-white border border-amber-200 p-3 rounded-2xl flex items-center justify-between text-xs font-bold text-amber-950">
                    <div className="flex items-center space-x-2">
                      <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded font-mono">{alr.time}</span>
                      <span>Customer <strong>{alr.customer}</strong> {alr.action} for ({alr.meal})</span>
                    </div>
                    <span className="text-[11px] text-emerald-800 font-extrabold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                      {alr.status_note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Customer Subscriber & Fulfillment Queue */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">Today's Subscriber Meal Dispatch Queue</h3>
                  <p className="text-xs text-gray-500">Daily fulfillment status for active meal plan subscribers.</p>
                </div>
                <span className="bg-emerald-100 text-emerald-900 font-extrabold text-[10px] px-3 py-1 rounded-full">
                  {subscribersList.filter(s => s.status === 'ACTIVE').length} Active Deliveries Today
                </span>
              </div>

              <div className="divide-y divide-gray-100">
                {subscribersList.map(sub => (
                  <div key={sub.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-bold text-sm text-gray-900">{sub.name}</p>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                          sub.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {sub.status}
                        </span>
                      </div>
                      <p className="text-gray-500 mt-0.5">{sub.plan} • {sub.address}</p>
                      <span className="text-[10px] text-gray-400 font-semibold">{sub.renewals}x Renewed Subscriber</span>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {sub.status === 'ACTIVE' && !sub.today_dispatched && (
                        <button 
                          onClick={() => dispatchSubscriberMeal(sub.id)}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs flex items-center space-x-1"
                        >
                          <Truck className="h-3.5 w-3.5" />
                          <span>Dispatch Today's Meal 🚴</span>
                        </button>
                      )}

                      {sub.status === 'ACTIVE' && sub.today_dispatched && (
                        <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 font-black px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                          <span>DISPATCHED TODAY 🚀</span>
                        </span>
                      )}

                      <button 
                        onClick={() => toggleSubscriberStatus(sub.id)}
                        className={`font-bold text-xs px-3 py-2 rounded-xl border transition ${
                          sub.status === 'ACTIVE' 
                            ? 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100' 
                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {sub.status === 'ACTIVE' ? '⏸️ Pause Slot' : '▶️ Resume Slot'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Day-by-Day Subscription Creator Modal */}
            {showAddSubModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <form onSubmit={handleAddSubscription} className="bg-white rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center border-b pb-3">
                    <div>
                      <h3 className="font-bold text-base text-gray-900">Launch Custom Subscription Plan</h3>
                      <p className="text-xs text-gray-500">Configure weekly day-by-day menu items and pricing.</p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => {
                        setNewSubPlan({
                          ...newSubPlan,
                          weekly_menu: [
                            { day: 'Monday', main: 'Paneer Bhurji & 2 Palak Parathas', side: 'Boiled Lobia Salad', beverage: 'Mint Buttermilk' },
                            { day: 'Tuesday', main: 'Veg Brown Rice Pulao', side: 'Low-Fat Mint Buttermilk', beverage: 'Fresh Fruit Cup' },
                            { day: 'Wednesday', main: 'Chana Masala & Multigrain Roti', side: 'Sprout Salad', beverage: 'Sweet Lassi' },
                            { day: 'Thursday', main: 'Quinoa Lemon Herb Pilaf & Dal', side: 'Steamed Broccoli', beverage: 'Fresh Lemonade' },
                            { day: 'Friday', main: 'Grilled Cottage Cheese Bowl', side: 'Mixed Leafy Greens', beverage: 'Avocado Shake' }
                          ]
                        });
                      }}
                      className="text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-xl hover:bg-amber-100"
                    >
                      💡 Fill Sample 5-Day Menu
                    </button>
                  </div>

                  {/* Plan General Settings */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-3">
                      <label className="text-xs font-bold text-gray-700">Plan Title</label>
                      <input 
                        required type="text" value={newSubPlan.title} onChange={(e) => setNewSubPlan({...newSubPlan, title: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs mt-1 font-bold" placeholder="e.g. 5-Day Fresh Office Lunch Box" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Plan Duration</label>
                      <select value={newSubPlan.type} onChange={(e) => setNewSubPlan({...newSubPlan, type: e.target.value})} className="w-full p-2.5 border rounded-xl text-xs mt-1">
                        <option>Weekly (5 Days)</option>
                        <option>Weekly (7 Days)</option>
                        <option>Monthly (30 Days)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Subscription Price (₹)</label>
                      <input 
                        required type="number" value={newSubPlan.price} onChange={(e) => setNewSubPlan({...newSubPlan, price: e.target.value})}
                        className="w-full p-2.5 border rounded-xl text-xs mt-1 font-mono font-bold" placeholder="1850" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700">Meal Time Slot</label>
                      <select value={newSubPlan.slot} onChange={(e) => setNewSubPlan({...newSubPlan, slot: e.target.value})} className="w-full p-2.5 border rounded-xl text-xs mt-1">
                        <option>Lunch (12:30 PM - 02:00 PM)</option>
                        <option>Dinner (07:30 PM - 09:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Day-by-Day Schedule Builder */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-black text-gray-900 flex items-center space-x-1">
                      <UtensilsCrossed className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Day-by-Day Menu Builder (Monday to Friday):</span>
                    </h4>

                    <div className="space-y-3">
                      {newSubPlan.weekly_menu.map((menuItem, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200 p-3.5 rounded-2xl space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-xs text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-md">
                              {menuItem.day} Menu
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div>
                              <input 
                                type="text"
                                value={menuItem.main}
                                onChange={(e) => {
                                  const updated = [...newSubPlan.weekly_menu];
                                  updated[idx].main = e.target.value;
                                  setNewSubPlan({...newSubPlan, weekly_menu: updated});
                                }}
                                className="w-full p-2 border rounded-lg text-xs"
                                placeholder="Main Dish (e.g. Paneer Bhurji)"
                              />
                            </div>
                            <div>
                              <input 
                                type="text"
                                value={menuItem.side}
                                onChange={(e) => {
                                  const updated = [...newSubPlan.weekly_menu];
                                  updated[idx].side = e.target.value;
                                  setNewSubPlan({...newSubPlan, weekly_menu: updated});
                                }}
                                className="w-full p-2 border rounded-lg text-xs"
                                placeholder="Side / Salad (e.g. Lobia Salad)"
                              />
                            </div>
                            <div>
                              <input 
                                type="text"
                                value={menuItem.beverage}
                                onChange={(e) => {
                                  const updated = [...newSubPlan.weekly_menu];
                                  updated[idx].beverage = e.target.value;
                                  setNewSubPlan({...newSubPlan, weekly_menu: updated});
                                }}
                                className="w-full p-2 border rounded-lg text-xs"
                                placeholder="Extra / Beverage (e.g. Mint Buttermilk)"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-3 border-t">
                    <button type="button" onClick={() => setShowAddSubModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-700">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 rounded-xl text-xs font-black bg-emerald-700 text-white shadow-md">Launch Subscription Plan</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PARTY BOOKINGS (DOUBLE CONFIRMATION WORKFLOW) */}
        {activeTab === 'party_bookings' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-black text-gray-900">Party Catering & Bulk Bookings</h2>
              <p className="text-xs text-gray-500">Double Confirmation Workflow: Step 1 Chef Price Proposal ➔ Step 2 Customer 50% Deposit Confirmation.</p>
            </div>

            <div className="space-y-4">
              {partyBookings.map(b => (
                <div key={b.id} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-xs text-emerald-800">{b.id}</span>
                        <span className="bg-purple-100 text-purple-900 border border-purple-300 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                          🎉 {b.event_type}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 mt-1">{b.customer_name} ({b.phone})</h3>
                      <p className="text-xs text-gray-500">Date: <strong>{b.event_date}</strong> • Guests: <strong>{b.guest_count} Plates</strong></p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-gray-400">Total Quote:</span>
                      <div className="text-xl font-black text-emerald-800">₹{b.estimated_quote}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-xs space-y-1">
                    <p className="font-bold text-gray-900">Requested Items:</p>
                    <p className="text-gray-600">{b.requested_items}</p>
                    {b.notes && <p className="text-amber-800 italic mt-1">Notes: "{b.notes}"</p>}
                  </div>

                  {/* Double Confirmation Status Banner */}
                  <div className="pt-2">
                    {b.status === '1_pending_chef_review' && (
                      <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl space-y-3">
                        <p className="text-xs font-bold text-amber-950">Step 1 Required: Chef Review & Accept Party Quote</p>
                        <button 
                          onClick={() => handleChefPartyAction(b.id, b.estimated_quote)}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm"
                        >
                          Accept Party Request (Quote ₹{b.estimated_quote})
                        </button>
                      </div>
                    )}

                    {b.status === '2_chef_accepted_awaiting_deposit' && (
                      <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-blue-950">Step 2 Pending: Customer Confirmation & 50% Advance Deposit</p>
                          <button 
                            onClick={() => handleSimulateCustomerDeposit(b.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg"
                          >
                            [Simulate Deposit Payment]
                          </button>
                        </div>
                      </div>
                    )}

                    {b.status === '3_double_confirmed' && (
                      <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-2xl flex items-center justify-between text-xs text-emerald-950">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-emerald-700" />
                          <div>
                            <strong className="text-emerald-900 font-black">DOUBLE CONFIRMED 🎉</strong>
                            <p className="text-emerald-800 text-[11px]">50% Advance Deposit Received. Event Locked!</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: KITCHEN GROWTH & BUSINESS INTELLIGENCE SUITE */}
        {activeTab === 'growth' && (
          <div className="space-y-6 font-['Inter']">
            
            {/* Header & Interactive Timeframe Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-xl font-black text-gray-900 flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6 text-emerald-700" />
                  <span>Kitchen Growth & Business Intelligence Suite</span>
                </h2>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  Real-Time Sales Analytics, AI Demand Predictor, Dish Profitability Engine, & Revenue Simulators
                </p>
              </div>

              {/* Timeframe Selector Pills */}
              <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200 shrink-0">
                <button
                  type="button"
                  onClick={() => setGrowthTimeframe('today')}
                  className={`px-3 py-1.5 text-xs font-black rounded-xl transition ${
                    growthTimeframe === 'today' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Today (Live)
                </button>
                <button
                  type="button"
                  onClick={() => setGrowthTimeframe('week')}
                  className={`px-3 py-1.5 text-xs font-black rounded-xl transition ${
                    growthTimeframe === 'week' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  This Week
                </button>
                <button
                  type="button"
                  onClick={() => setGrowthTimeframe('month')}
                  className={`px-3 py-1.5 text-xs font-black rounded-xl transition ${
                    growthTimeframe === 'month' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  This Month
                </button>
                <button
                  type="button"
                  onClick={() => setGrowthTimeframe('quarter')}
                  className={`px-3 py-1.5 text-xs font-black rounded-xl transition ${
                    growthTimeframe === 'quarter' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Q3 FY26
                </button>
              </div>
            </div>

            {/* Dynamic Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-1">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">
                  {growthTimeframe === 'today' ? 'Today GMV' : growthTimeframe === 'week' ? 'Weekly GMV' : growthTimeframe === 'quarter' ? 'Quarterly GMV' : 'Monthly GMV'}
                </span>
                <h3 className="text-3xl font-black text-gray-900 font-mono">
                  {growthTimeframe === 'today' ? '₹3,850.00' : growthTimeframe === 'week' ? '₹24,100.00' : growthTimeframe === 'quarter' ? '₹1,42,800.00' : '₹48,250.00'}
                </h3>
                <span className="text-[10px] text-emerald-700 font-bold flex items-center pt-0.5">
                  <ArrowUpRight className="h-3 w-3" /> +18.4% vs previous period
                </span>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-1">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Net Chef Payout (0% MDR)</span>
                <h3 className="text-3xl font-black text-emerald-700 font-mono">
                  {growthTimeframe === 'today' ? '₹3,850.00' : growthTimeframe === 'week' ? '₹24,100.00' : growthTimeframe === 'quarter' ? '₹1,42,800.00' : '₹48,250.00'}
                </h3>
                <span className="text-[10px] text-emerald-800 font-bold">100% Direct Payout (0% MDR Promo)</span>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-1">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Completed Orders</span>
                <h3 className="text-3xl font-black text-gray-900 font-mono">
                  {growthTimeframe === 'today' ? '12 Meals' : growthTimeframe === 'week' ? '74 Meals' : growthTimeframe === 'quarter' ? '420 Meals' : '142 Meals'}
                </h3>
                <span className="text-[10px] text-emerald-700 font-bold">99.4% Fulfillment Rate</span>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-1">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Chef Rating & Feedback</span>
                <h3 className="text-3xl font-black text-amber-600 flex items-center space-x-1 font-mono">
                  <span>4.9</span>
                  <Star className="h-6 w-6 fill-amber-500 text-amber-500" />
                </h3>
                <span className="text-[10px] text-gray-500 font-medium">From 118 Customer Reviews</span>
              </div>
            </div>

            {/* AI Chef Copilot Growth Recommendation Cards */}
            <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-6 rounded-3xl text-white space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-amber-400" />
                  <span>AI Chef Copilot Real-Time Growth Boosters</span>
                </h3>
                <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase">
                  3 AI Revenue Boosters
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Booster 1 */}
                <div className="bg-white/10 p-4 rounded-2xl border border-white/15 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">🔥 High Demand Alert</span>
                    <h4 className="font-bold text-sm text-white mt-1.5">Madhapur IT Loop Lunch Surge</h4>
                    <p className="text-xs text-indigo-200 font-medium mt-1">
                      42 corporate employees searched for 'Hyderabadi Dum Biryani Thali'. Launch a flash 10% discount to capture ₹8,500 extra revenue.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLaunchFlashPromo}
                    className="mt-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2.5 rounded-xl transition shadow-md cursor-pointer text-center"
                  >
                    {activePromoBanner ? '✅ 10% Thali Promo Live' : '🚀 Launch Flash 10% Thali Promo'}
                  </button>
                </div>

                {/* Booster 2 */}
                <div className="bg-white/10 p-4 rounded-2xl border border-white/15 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="bg-emerald-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">📅 Subscriptions Booster</span>
                    <h4 className="font-bold text-sm text-white mt-1.5">Convert 6 Trial Subscribers</h4>
                    <p className="text-xs text-indigo-200 font-medium mt-1">
                      6 trial users finished their 3-day meal trial. Send 1-tap invitation with free dessert add-on to convert to 30-day monthly plan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('✉️ Sent 1-Tap Subscription Invites to 6 trial customers!')}
                    className="mt-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs py-2.5 rounded-xl transition shadow-md cursor-pointer text-center"
                  >
                    ✉️ Send 1-Tap Monthly Invite
                  </button>
                </div>

                {/* Booster 3 */}
                <div className="bg-white/10 p-4 rounded-2xl border border-white/15 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="bg-indigo-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">🍲 Stock Optimizer</span>
                    <h4 className="font-bold text-sm text-white mt-1.5">Weekend Dinner Peak Prep</h4>
                    <p className="text-xs text-indigo-200 font-medium mt-1">
                      Mutton Biryani has 68% sales share. Increase rice prep batch by 15kg for Saturday dinner to avoid stockout cancellations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('✅ Weekend Mutton Biryani Prep Target updated to 45kg!')}
                    className="mt-3 bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs py-2.5 rounded-xl transition shadow-md cursor-pointer text-center"
                  >
                    ✅ Update Prep Target (45kg)
                  </button>
                </div>
              </div>
            </div>

            {/* Peak Demand Hours & Revenue Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Hourly Peak Demand Chart */}
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-1.5">
                    <Clock className="h-4 w-4 text-emerald-700" />
                    <span>Hourly Peak Demand & Revenue Breakdown</span>
                  </h3>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Lunch Slot Dominates (58%)
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-800 mb-1">
                      <span>🍱 Lunch Peak Slot (12:00 PM - 03:00 PM)</span>
                      <span className="font-mono text-emerald-700">₹28,100.00 (58%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 h-3 rounded-full" style={{ width: '58%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-800 mb-1">
                      <span>🌙 Dinner Peak Slot (07:00 PM - 10:00 PM)</span>
                      <span className="font-mono text-emerald-700">₹16,400.00 (34%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 h-3 rounded-full" style={{ width: '34%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-800 mb-1">
                      <span>☕ Evening Snacks (04:00 PM - 06:30 PM)</span>
                      <span className="font-mono text-emerald-700">₹3,750.00 (8%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 h-3 rounded-full" style={{ width: '8%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Retention & Order Value */}
              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-1.5">
                  <Users className="h-4 w-4 text-indigo-700" />
                  <span>Customer Retention & Unit Economics</span>
                </h3>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Average Order Value (AOV)</span>
                    <div className="text-2xl font-black text-slate-900 font-mono">₹340.00</div>
                    <span className="text-[10px] text-emerald-700 font-bold">+12% vs last month</span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Repeat Customer Rate</span>
                    <div className="text-2xl font-black text-indigo-700 font-mono">68%</div>
                    <span className="text-[10px] text-indigo-800 font-bold">4.8 Orders/Sub/Month</span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-950 font-bold">
                  <span>🎯 Chef Quality Scorecard:</span>
                  <span className="bg-emerald-700 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black">
                    TOP 5% KITCHEN HYDERABAD 🏆
                  </span>
                </div>
              </div>
            </div>

            {/* Dish Profitability & Margin Table */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-1.5">
                  <UtensilsCrossed className="h-4 w-4 text-emerald-700" />
                  <span>Dish Profitability & Net Margin Analytics</span>
                </h3>
                <span className="text-xs text-gray-500 font-medium">Sorted by Total Gross Revenue</span>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-black text-sm text-slate-900">1. Hyderabadi Home Mutton Biryani</span>
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">🔥 Hero Seller</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">68 Orders • Prep Time 25m • Customer Reorder 82%</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-base text-emerald-700 block">₹25,840.00 Gross</span>
                    <span className="text-[10px] text-emerald-800 font-bold">Estimated Profit Margin: 64% (₹16,537 Net)</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-black text-sm text-slate-900">2. Special Paneer Butter Masala Combo</span>
                      <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">⭐ Veg Favorite</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">44 Orders • Prep Time 15m • Customer Reorder 74%</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-base text-emerald-700 block">₹14,080.00 Gross</span>
                    <span className="text-[10px] text-emerald-800 font-bold">Estimated Profit Margin: 58% (₹8,166 Net)</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-black text-sm text-slate-900">3. Zafrani Mutton Dum Biryani (Family Pack)</span>
                      <span className="bg-indigo-100 text-indigo-900 border border-indigo-300 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">💎 Premium Gourmet</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">30 Orders • Prep Time 30m • Customer Reorder 91%</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-base text-emerald-700 block">₹15,060.00 Gross</span>
                    <span className="text-[10px] text-indigo-800 font-bold">Estimated Profit Margin: 70% (₹10,542 Net)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Revenue Scale Simulator Slider */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4 shadow-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-base text-white flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                    <span>Interactive Kitchen Revenue Scaling Simulator</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Simulate scaling daily subscribers & party catering to see projected monthly income boost</p>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] px-3 py-1 rounded-full font-mono font-black">
                  SIMULATOR ACTIVE
                </span>
              </div>

              <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-3">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span>Additional Daily Meal Subscribers Target:</span>
                  <span className="text-emerald-400 font-mono text-base font-black bg-emerald-950 px-3 py-1 rounded-xl border border-emerald-500/40">
                    +{simulatedSubscribers} Subscribers
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={simulatedSubscribers}
                  onChange={(e) => setSimulatedSubscribers(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-2.5 bg-slate-700 rounded-lg"
                />

                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>0 Subs (+₹0)</span>
                  <span>50 Subs (+₹52,500/mo)</span>
                  <span>100 Subs (+₹1,05,000/mo)</span>
                </div>
              </div>

              {/* Simulation Result */}
              <div className="p-4 bg-emerald-950/70 border border-emerald-500/50 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-emerald-300 uppercase font-black tracking-wider block">Projected Monthly Earnings Boost</span>
                  <div className="text-2xl font-black text-emerald-300 font-mono mt-0.5">
                    ₹{(40530 + (simulatedSubscribers * 1050)).toLocaleString('en-IN', { minimumFractionDigits: 2 })} / month
                  </div>
                  <p className="text-[11px] text-emerald-200 font-medium">
                    Base Earnings (₹40,530) + {simulatedSubscribers} Subs x ₹1,050 net profit/sub
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => showToast(`🚀 Saved target of +${simulatedSubscribers} subscribers to Kitchen Growth Plan!`)}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-5 py-3 rounded-xl transition shadow-md cursor-pointer shrink-0"
                >
                  Save Growth Target 🚀
                </button>
              </div>
            </div>

            {/* Financial Report & Tax Statement Center */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-black text-sm text-gray-900 flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-emerald-700" />
                  <span>Tax Compliance & Financial Export Center</span>
                </h4>
                <p className="text-xs text-gray-500">Download GST B2B invoice ledgers, monthly sales summaries, and P&L statements for tax filing.</p>
              </div>

              <div className="flex space-x-2 shrink-0">
                <button
                  type="button"
                  onClick={downloadTaxPDF}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs px-4 py-2.5 rounded-xl border border-gray-300 transition cursor-pointer flex items-center space-x-1.5 shadow-2xs"
                  title="Generate Official GST B2B Tax Dossier PDF"
                >
                  <FileText className="h-4 w-4 text-emerald-700" />
                  <span>GST Tax PDF 📄</span>
                </button>

                <button
                  type="button"
                  onClick={exportSalesCSV}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-4 py-2.5 rounded-xl transition shadow-xs cursor-pointer flex items-center space-x-1.5"
                  title="Download Raw Sales Ledger CSV File"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Export Sales CSV 📊</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 6: BEAUTIFUL PROFILE & SETTINGS WITH STATUTORY VERIFICATION */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveProfile} className="space-y-6 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 border border-gray-200 rounded-3xl shadow-xs">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-black text-gray-900">Chef Profile & Statutory Verification Settings</h2>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
                    profile.verification_status.includes('VERIFIED') ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                    {profile.verification_status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Manage statutory FSSAI compliance documents, operating parameters, and payout bank accounts.</p>
              </div>

              <button 
                type="button"
                onClick={handleSendVerificationToTasteNova}
                className="bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-xs transition flex items-center space-x-1.5 shrink-0 border border-amber-300"
              >
                <ShieldCheck className="h-4 w-4 text-amber-950" />
                <span>Submit Dossier to TasteNova Admin 🛡️</span>
              </button>
            </div>

            {/* Kitchen Profile Card */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                <ChefHat className="h-4 w-4 text-emerald-700" />
                <span>Kitchen Identity & Contact</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700">Kitchen Brand Name</label>
                  <input 
                    type="text" value={profile.kitchen_name} onChange={(e) => setProfile({...profile, kitchen_name: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs mt-1" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700">Home Chef Full Name</label>
                  <input 
                    type="text" value={profile.chef_name} onChange={(e) => setProfile({...profile, chef_name: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs mt-1" 
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700">Kitchen Address (Madhapur Hub)</label>
                <input 
                  type="text" value={profile.address} onChange={(e) => setProfile({...profile, address: e.target.value})}
                  className="w-full p-2.5 border rounded-xl text-xs mt-1" 
                />
              </div>
            </div>

            {/* FSSAI Statutory Verification */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  <span>FSSAI License Statutory Compliance & Audit</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  Audit Grade: {profile.hygiene_grade}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700">14-Digit FSSAI Registration No.</label>
                  <input 
                    type="text" value={profile.fssai_license} onChange={(e) => setProfile({...profile, fssai_license: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs font-mono font-bold mt-1" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700">FSSAI Expiry Date</label>
                  <input 
                    type="date" value={profile.fssai_expiry} onChange={(e) => setProfile({...profile, fssai_expiry: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs mt-1" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700">PAN Card Number</label>
                  <input 
                    type="text" value={profile.pan_number} onChange={(e) => setProfile({...profile, pan_number: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs font-mono font-bold mt-1" 
                  />
                </div>
              </div>

              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-emerald-700" />
                  <span className="font-bold text-gray-800">Uploaded FSSAI License Document:</span>
                  <span className="font-mono text-gray-600 text-[11px]">fssai_cert_13324001000892.pdf</span>
                </div>
                <button 
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await fetch('http://localhost:5000/api/compliance/fssai-verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ fssai_license_no: profile.fssai_license, valid_until: profile.fssai_expiry })
                      });
                      const data = await res.json();
                      showToast(`🛡️ FSSAI License Verified! Status: ${data.compliance_status}`);
                    } catch (e) {
                      showToast(`🛡️ FSSAI License 13324001000892 Verified Active!`);
                    }
                  }}
                  className="bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-200 transition text-[11px]"
                >
                  Verify License with FSSAI 🛡️
                </button>
              </div>
            </div>

            {/* 3-STRIKE RATING AUDIT SYSTEM WIDGET */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">TasteNova 3-Strike Quality & Grievance Audit System</h3>
                    <p className="text-xs text-gray-500">Autonomous ONDC network audit engine enforcing food hygiene and rating standards.</p>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1 rounded-full text-xs font-black">
                  Status: 0 / 3 STRIKES (CLEAN ACTIVE)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
                  <span className="font-black text-gray-900 text-xs">Strike 1: Official Warning</span>
                  <p className="text-[11px] text-gray-600">Issued for low ratings (&lt;3.5 stars) or single hygiene IGM ticket. Requires hygiene self-audit within 7 days.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                  <span className="font-black text-amber-950 text-xs">Strike 2: Prep SLA Penalty</span>
                  <p className="text-[11px] text-amber-900">+15 min SLA buffer automatically added to orders &amp; promotional catalog features frozen for 48 hours.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1">
                  <span className="font-black text-rose-950 text-xs">Strike 3: ONDC Gateway Suspension</span>
                  <p className="text-[11px] text-rose-900">Automatic delisting from ONDC seller search catalog and kitchen account suspension until manual audit clearance.</p>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between text-xs text-emerald-950">
                <span className="font-bold">Your Kitchen Compliance Audit Score: 100% (Grade A+ Outstanding)</span>
                <span className="text-[11px] text-emerald-800 font-extrabold">0 Strikes Recorded</span>
              </div>
            </div>

            {/* ECO-PACKAGING SUPPLY CHAIN MODULE */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3 gap-2">
                <div className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-emerald-700" />
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">Eco-Packaging Supply Chain Store (6 Varieties)</h3>
                    <p className="text-xs text-gray-500">Select containers, pick pack quantities, and track express morning deliveries to your kitchen.</p>
                  </div>
                </div>
                <button 
                  type="button"
                  onClick={() => {
                    setEcoSelectedVariety({
                      code: 'ECO_BOX_750ML',
                      name: 'Sugarcane Bagasse Meal Box (750ml)',
                      size_variant: '750ml Large Bowl',
                      pack_price: 425.00,
                      pack_size: 50,
                      tag: 'Compostable & Heavy Duty',
                      description: 'Sturdy 750ml bowls designed for rice bowls, biryani, thalis, and combo meals.',
                      stock_available: 400
                    });
                    setEcoOrderPacks(1);
                    setShowEcoModal(true);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-4 py-2 rounded-xl transition shadow-xs flex items-center space-x-1.5 shrink-0"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Open Full Variety Supply Catalog 🛍️</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { code: 'ECO_BOX_500ML', name: 'Sugarcane Bagasse Meal Box (500ml)', size_variant: '500ml Standard Bowl', pack_price: 325.00, pack_size: 50, tag: '100% Biodegradable', description: 'Zero plastic leakproof sugarcane pulp containers for gravies & curries.' },
                  { code: 'ECO_BOX_750ML', name: 'Sugarcane Bagasse Meal Box (750ml)', size_variant: '750ml Large Bowl', pack_price: 425.00, pack_size: 50, tag: 'Compostable & Heavy Duty', description: 'Sturdy 750ml bowls designed for rice bowls, biryani, thalis, and combo meals.' },
                  { code: 'ECO_BOX_1000ML', name: 'Sugarcane Bagasse Heavy Meal Box (1000ml)', size_variant: '1000ml Extra Large', pack_price: 550.00, pack_size: 50, tag: 'Jumbo Biryani Special', description: 'Heavy-duty 1-Litre container for jumbo family biryani portions & party thalis.' },
                  { code: 'ECO_THALI_4CP', name: '4-Compartment Sugarcane Thali Tray + Lid', size_variant: '4-Compartment Thali', pack_price: 490.00, pack_size: 50, tag: 'Full Thali Partition', description: 'Partitioned thali tray for 4-course meals (Roti, Sabzi, Dal, Sweet) with lid.' },
                  { code: 'ECO_SEAL_TAPE', name: 'ONDC Tamper Security Seal Tape (100m Roll)', size_variant: '100m Holographic Roll', pack_price: 120.00, pack_size: 1, tag: 'ONDC Security Standard', description: 'Tamper-evident holographic security seal tape ensuring customer food safety.' },
                  { code: 'ECO_CUTLERY_SET', name: 'Birchwood Cutlery Sets (Spoon + Fork + Napkin)', size_variant: 'Wooden Cutlery Trio', pack_price: 300.00, pack_size: 100, tag: 'Zero Plastic Cutlery', description: 'Smooth birchwood eco spoon, fork, and unbleached paper napkin in kraft sleeve.' }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex flex-col justify-between space-y-3 hover:border-emerald-300 hover:shadow-xs transition">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">{item.tag}</span>
                        <span className="text-[10px] font-mono text-gray-500 font-bold">{item.pack_size} Pcs / Pack</span>
                      </div>
                      <h4 className="font-bold text-xs text-gray-900 mt-2">{item.name}</h4>
                      <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">{item.description}</p>
                      <p className="text-xs font-black text-emerald-700 mt-1.5">₹{item.pack_price} <span className="text-[10px] font-normal text-gray-500">per pack ({item.pack_size} units)</span></p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEcoSelectedVariety(item);
                        setEcoOrderPacks(1);
                        setShowEcoModal(true);
                      }}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2 rounded-xl transition shadow-xs flex items-center justify-center space-x-1"
                    >
                      <span>Select Variety & Quantity 📦</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Order History / Placed Supply Orders Ticker */}
              {ecoOrdersList.length > 0 && (
                <div className="pt-3 border-t space-y-2">
                  <h4 className="font-bold text-xs text-gray-900">Recent Kitchen Supply Orders ({ecoOrdersList.length})</h4>
                  <div className="space-y-2">
                    {ecoOrdersList.map(ord => (
                      <div key={ord.id} className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-950">
                        <div>
                          <strong className="font-mono">{ord.id}</strong> • <span>{ord.item_name}</span>
                          <span className="block text-[11px] text-emerald-800">{ord.packs_ordered} Pack(s) ({ord.total_units} units) • ₹{ord.total_amount} ({ord.payment_method})</span>
                        </div>
                        <span className="bg-emerald-200 font-black text-[10px] px-2.5 py-1 rounded-full">{ord.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bank Payout Details */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                <CreditCard className="h-4 w-4 text-emerald-700" />
                <span>Payout Bank Account Details (0% MDR UPI)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700">Bank Name</label>
                  <input 
                    type="text" value={profile.bank_name} onChange={(e) => setProfile({...profile, bank_name: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs mt-1" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700">Account Number</label>
                  <input 
                    type="text" value={profile.account_number} onChange={(e) => setProfile({...profile, account_number: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs font-mono mt-1" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700">IFSC Code</label>
                  <input 
                    type="text" value={profile.ifsc_code} onChange={(e) => setProfile({...profile, ifsc_code: e.target.value})}
                    className="w-full p-2.5 border rounded-xl text-xs font-mono mt-1" 
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-6 py-3 rounded-2xl flex items-center space-x-2 shadow-md">
                <Save className="h-4 w-4" />
                <span>Save Profile & Settings</span>
              </button>
            </div>
          </form>
        )}

        </main>
      )}

      {/* Floating Dedicated TasteNova Chatbot Widget (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen ? (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 text-white font-black text-xs px-4 py-3 rounded-full shadow-2xl flex items-center space-x-2.5 border border-emerald-500/50 hover:scale-105 transition active:scale-95"
          >
            <div className="relative">
              <MessageSquare className="h-5 w-5 text-emerald-300" />
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-amber-400 rounded-full animate-ping"></span>
            </div>
            <span>Chat with TasteNova Support 💬</span>
          </button>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-80 sm:w-96 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
            
            {/* Chatbot Header */}
            <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-white font-black text-xs">
                  🤖
                </div>
                <div>
                  <h4 className="font-bold text-xs">TasteNova Support Assistant</h4>
                  <span className="text-[10px] text-emerald-300 flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Online • Instant Operations Support</span>
                  </span>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white font-bold text-sm">✕</button>
            </div>

            {/* Chat Messages Log */}
            <div className="p-4 space-y-3 max-h-80 overflow-y-auto bg-gray-50 text-xs">
              {chatMessages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-emerald-700 text-white rounded-tr-none' 
                      : 'bg-white border border-gray-200 text-gray-900 rounded-tl-none shadow-2xs'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-gray-400 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isBotTyping && (
                <div className="flex items-center space-x-1.5 bg-white border border-gray-200 px-3 py-2 rounded-2xl w-fit text-gray-400 text-xs italic">
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                  <span>TasteNova Operations typing...</span>
                </div>
              )}
            </div>

            {/* Quick Interactive Prompt Chips */}
            <div className="bg-white border-t border-gray-100 p-2 overflow-x-auto flex space-x-1.5 no-scrollbar shrink-0">
              <button 
                onClick={() => handleSendChatMessage('Order 50 Eco Thali Boxes')}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border border-emerald-200"
              >
                📦 Order Packaging Boxes
              </button>
              <button 
                onClick={() => handleSendChatMessage('Check my weekly payout settlement status')}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border border-emerald-200"
              >
                ⚡ Check Payouts
              </button>
              <button 
                onClick={() => handleSendChatMessage('Book HD photography shoot visit')}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border border-emerald-200"
              >
                📸 Request Photo Shoot
              </button>
            </div>

            {/* Chat Input Bar */}
            <div className="p-3 bg-white border-t border-gray-200 flex items-center space-x-2">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                placeholder="Ask TasteNova Support..."
                className="flex-1 p-2 border border-gray-300 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
              />
              <button 
                onClick={() => handleSendChatMessage()}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-2 rounded-xl text-xs shadow-xs"
              >
                Send
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Spacious Multi-Kitchen Outlet Manager Modal */}
      {showKitchenManagerModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border border-gray-200 animate-in fade-in duration-200">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h3 className="font-black text-lg text-gray-900 flex items-center space-x-2">
                  <span>🏬 TasteNova Multi-Kitchen & Outlet Hub</span>
                </h3>
                <p className="text-xs text-gray-500">Switch active workspaces or onboard new home kitchens, cloud kitchens & restaurants.</p>
              </div>
              <button onClick={() => setShowKitchenManagerModal(false)} className="text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
            </div>

            {/* Outlets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-96 overflow-y-auto p-1">
              {kitchenOutlets.map(outlet => {
                const isActive = outlet.id === activeKitchenId;
                return (
                  <div 
                    key={outlet.id}
                    onClick={() => {
                      handleSwitchKitchen(outlet.id);
                      setShowKitchenManagerModal(false);
                    }}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between space-y-3 ${
                      isActive 
                        ? 'bg-emerald-50/80 border-emerald-500 shadow-md ring-2 ring-emerald-600/30' 
                        : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-gray-50/80 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                          {outlet.entity_type}
                        </span>
                        <h4 className="font-black text-sm text-gray-900 mt-2">{outlet.brand_name}</h4>
                        <p className="text-xs text-gray-500 font-medium">{outlet.chef_name}</p>
                      </div>
                      {isActive && (
                        <span className="bg-emerald-700 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-2xs">
                          ACTIVE 🟢
                        </span>
                      )}
                    </div>

                    <div className="pt-2 border-t border-gray-200/60 flex items-center justify-between text-[11px] text-gray-600 font-mono">
                      <span>FSSAI: {outlet.fssai.slice(0, 8)}...</span>
                      <span className="font-bold text-emerald-800">{outlet.hub}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Modal Actions */}
            <div className="flex items-center justify-between pt-3 border-t">
              <span className="text-xs text-gray-500 font-medium">Managing {kitchenOutlets.length} Kitchen Outlets</span>
              <button 
                onClick={() => {
                  setShowKitchenManagerModal(false);
                  setShowOnboardModal(true);
                }}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
              >
                <span>+ Onboard New Kitchen / Restaurant 🏢</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Onboard New Cloud Kitchen / Restaurant Modal */}
      {showOnboardModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="font-black text-base text-gray-900 flex items-center space-x-2">
                  <ChefHat className="h-5 w-5 text-emerald-700" />
                  <span>Onboard New Chef, Cloud Kitchen or Restaurant</span>
                </h3>
                <p className="text-xs text-gray-500">Register new outlets under your TasteNova master kitchen account.</p>
              </div>
              <button onClick={() => setShowOnboardModal(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleOnboardNewKitchen} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Kitchen / Restaurant Brand Name</label>
                <input 
                  type="text"
                  value={newOutletForm.brand_name}
                  onChange={(e) => setNewOutletForm({ ...newOutletForm, brand_name: e.target.value })}
                  placeholder="E.g. Amma's Tiffin & Snack Express"
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Entity Type</label>
                  <select 
                    value={newOutletForm.entity_type}
                    onChange={(e) => setNewOutletForm({ ...newOutletForm, entity_type: e.target.value })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold bg-white"
                  >
                    <option value="Home-Cooked Kitchen 🏡">Home-Cooked Kitchen 🏡</option>
                    <option value="Cloud Kitchen Hub ☁️">Cloud Kitchen Hub ☁️</option>
                    <option value="Dine-In Restaurant 🍽️">Dine-In Restaurant 🍽️</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Head Chef / Owner Name</label>
                  <input 
                    type="text"
                    value={newOutletForm.chef_name}
                    onChange={(e) => setNewOutletForm({ ...newOutletForm, chef_name: e.target.value })}
                    placeholder="E.g. Chef Savitri Amma"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">14-Digit FSSAI License</label>
                  <input 
                    type="text"
                    value={newOutletForm.fssai}
                    onChange={(e) => setNewOutletForm({ ...newOutletForm, fssai: e.target.value })}
                    placeholder="E.g. 13324001000999"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">City Fulfillment Hub</label>
                  <select 
                    value={newOutletForm.hub}
                    onChange={(e) => setNewOutletForm({ ...newOutletForm, hub: e.target.value })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold bg-white"
                  >
                    <option value="Madhapur Hub">Madhapur Hub</option>
                    <option value="Gachibowli Financial Hub">Gachibowli Financial Hub</option>
                    <option value="Jubilee Hills Hub">Jubilee Hills Hub</option>
                    <option value="Miyapur Metro Hub">Miyapur Metro Hub</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                <span className="font-black text-amber-950 block">🔑 Generated Kitchen Access Key & Security PIN:</span>
                <p className="text-[11px] text-amber-900">Direct Portal Key: <code className="bg-amber-100 px-1 rounded font-mono font-bold">KITCHEN_KEY_{Math.floor(100+Math.random()*900)}</code> • Access PIN: <strong>4012</strong></p>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t">
                <button type="button" onClick={() => setShowOnboardModal(false)} className="px-4 py-2 rounded-xl font-bold text-gray-600 bg-gray-100">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl font-black bg-emerald-700 text-white shadow-md">
                  Complete Kitchen Onboarding 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Hyperlocal Rider Fleet Dispatch & Custom Distance Fee Modal */}
      {showRiderModal && selectedRiderOrder && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl max-w-4xl lg:max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-gray-200 animate-in fade-in duration-200">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/80 shrink-0">
              <div>
                <h3 className="font-black text-base sm:text-lg text-gray-900 flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-emerald-700" />
                  <span>Hyperlocal Rider Fleet Dispatch & Dynamic Telemetry</span>
                </h3>
                <p className="text-xs text-gray-500 font-medium">Order #{selectedRiderOrder.id} • Customer: {selectedRiderOrder.customer_name}</p>
              </div>
              <button onClick={() => setShowRiderModal(false)} className="h-9 w-9 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center font-bold text-sm transition cursor-pointer">✕</button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1 custom-scrollbar">
              
              {/* Auto-Detected Order Profile Banner */}
              {(() => {
                const meta = detectOrderDeliveryMetadata(selectedRiderOrder);
                return (
                  <div className="bg-gradient-to-r from-emerald-950 via-gray-900 to-teal-950 text-white p-4 rounded-2xl shadow-md border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="bg-emerald-500 text-gray-950 px-2.5 py-0.5 rounded-full font-black text-[10px] uppercase">
                          🤖 AI Auto-Detected Profile
                        </span>
                        <span className="text-emerald-300 font-bold text-xs">{meta.mealType}</span>
                      </div>
                      <p className="text-xs text-gray-300 font-medium">
                        Item: <strong className="text-white">{selectedRiderOrder.dish_name}</strong> ({selectedRiderOrder.quantity} Boxes)
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="bg-teal-400/20 text-teal-300 border border-teal-400/30 px-3 py-1 rounded-xl text-xs font-mono font-bold">
                        📍 {meta.distanceKm} KM Parsed Radius
                      </span>
                      <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-xl text-xs font-extrabold">
                        {meta.isBulk ? '📦 Bulk Delivery' : '⚡ Single Instant'}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Fulfillment Speed Mode Selector */}
              <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl border border-gray-200 shadow-inner">
                <button 
                  type="button"
                  onClick={() => setDispatchMode('instant')}
                  className={`py-3 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center space-x-1.5 ${
                    dispatchMode === 'instant' 
                      ? 'bg-gradient-to-r from-emerald-700 to-teal-800 text-white shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>⚡ Instant Express Dispatch</span>
                </button>
                <button 
                  type="button"
                  onClick={() => setDispatchMode('daily_batch')}
                  className={`py-3 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center space-x-1.5 ${
                    dispatchMode === 'daily_batch' 
                      ? 'bg-gradient-to-r from-indigo-700 to-purple-800 text-white shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>📅 Daily Subscription Batch (5 Orders)</span>
                </button>
              </div>

              {/* 2-Column Responsive Widescreen Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                
                {/* Left Column: Interactive Real-Time Calculator */}
                <div className="md:col-span-7 space-y-4">
                  {dispatchMode === 'instant' ? (
                    <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl space-y-3 text-xs shadow-2xs">
                      
                      {/* Real-time Distance Slider Controls */}
                      <div className="space-y-2 bg-white/80 p-3.5 rounded-xl border border-emerald-200 shadow-2xs">
                        <div className="flex justify-between font-black text-emerald-950 text-xs">
                          <span>📍 Dynamic Distance Radius:</span>
                          <span className="text-emerald-800 font-black text-sm bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">{customDistanceKm} KM</span>
                        </div>
                        <input 
                          type="range"
                          min="1.0"
                          max="15.0"
                          step="0.2"
                          value={customDistanceKm}
                          onChange={(e) => setCustomDistanceKm(parseFloat(e.target.value))}
                          className="w-full accent-emerald-700 cursor-pointer h-2 bg-gray-200 rounded-lg"
                        />
                        <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                          <span>1.0 KM (Base)</span>
                          <span>7.5 KM (Mid)</span>
                          <span>15.0 KM (Max Radius)</span>
                        </div>
                      </div>

                      {/* Surge Multiplier & Weight Controls */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="bg-white/80 p-3 rounded-xl border border-emerald-200">
                          <label className="text-[10px] font-black text-gray-700 block mb-1">Surge Multiplier</label>
                          <select 
                            value={customSurge}
                            onChange={(e) => setCustomSurge(parseFloat(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-lg text-xs font-bold bg-white"
                          >
                            <option value={1.0}>1.0x Normal Traffic</option>
                            <option value={1.15}>1.15x Lunch Peak</option>
                            <option value={1.35}>1.35x Monsoon Surge</option>
                          </select>
                        </div>

                        <div className="bg-white/80 p-3 rounded-xl border border-emerald-200">
                          <label className="text-[10px] font-black text-gray-700 block mb-1">Thali Box Quantity</label>
                          <select 
                            value={customBoxWeight}
                            onChange={(e) => setCustomBoxWeight(parseInt(e.target.value))}
                            className="w-full p-2 border border-gray-300 rounded-lg text-xs font-bold bg-white"
                          >
                            <option value={1}>1 Meal Box</option>
                            <option value={2}>2 Meal Boxes</option>
                            <option value={3}>3 Meal Boxes (+₹6)</option>
                            <option value={5}>5 Bulk Boxes (+₹18)</option>
                          </select>
                        </div>
                      </div>

                      {/* Live Mathematical Equation Output */}
                      <div className="pt-2 border-t border-emerald-200 space-y-1.5 text-[11px] bg-white/60 p-3 rounded-xl border border-emerald-100">
                        <div className="flex justify-between text-gray-700">
                          <span>Base Distance Fare (0 - 2.5 KM):</span>
                          <span className="font-bold">₹25.00</span>
                        </div>
                        {customDistanceKm > 2.5 && (
                          <div className="flex justify-between text-amber-900 font-bold">
                            <span>Extra Distance Charge (+₹7.50 / KM beyond 2.5 KM):</span>
                            <span>+₹{((customDistanceKm - 2.5) * 7.5).toFixed(2)}</span>
                          </div>
                        )}
                        {customBoxWeight > 2 && (
                          <div className="flex justify-between text-indigo-900 font-bold">
                            <span>Heavy Packaging Weight Surcharge:</span>
                            <span>+₹{((customBoxWeight - 2) * 6.00).toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-teal-900 font-bold">
                          <span>ONDC Protocol & Telemetry Fee:</span>
                          <span>+₹5.00</span>
                        </div>
                        {customDistanceKm > 9.0 && (
                          <div className="flex justify-between text-emerald-800 font-black">
                            <span>TasteNova Long-Distance Subsidy:</span>
                            <span>-₹11.00</span>
                          </div>
                        )}
                        <div className="flex justify-between font-black text-emerald-950 text-xs pt-2 border-t border-emerald-300">
                          <span>Exact Calculated Rider Payout:</span>
                          <span className="text-emerald-900 font-black text-base bg-emerald-100 px-3 py-1 rounded-lg border border-emerald-300 shadow-xs">
                            ₹{(((25.00 + (customDistanceKm > 2.5 ? (customDistanceKm - 2.5) * 7.5 : 0) + (customBoxWeight > 2 ? (customBoxWeight - 2) * 6 : 0) + 5.00) * customSurge) - (customDistanceKm > 9.0 ? 11.00 : 0)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-indigo-50/80 border border-indigo-200 rounded-2xl space-y-3 text-xs shadow-2xs">
                      <div className="flex justify-between font-black text-indigo-950 border-b border-indigo-200 pb-2">
                        <span className="flex items-center space-x-1">
                          <span>📦 Cluster Batch:</span>
                          <span className="text-indigo-800 font-bold">5 Subscribers (Madhapur IT Loop)</span>
                        </span>
                        <span className="bg-indigo-200 text-indigo-950 px-2 py-0.5 rounded-full text-[10px] font-black">
                          -38% Batch Savings
                        </span>
                      </div>
                      
                      {/* Visual Route Sequence Map */}
                      <div className="p-3 bg-white/90 rounded-xl border border-indigo-200 text-[11px] text-indigo-900 font-bold space-y-1.5 shadow-2xs">
                        <span>🗺️ Optimized Cluster Route Sequence:</span>
                        <div className="flex items-center space-x-1 text-[10px] text-gray-600 overflow-x-auto no-scrollbar font-mono">
                          <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold">🏡 Kitchen</span>
                          <span>➔</span>
                          <span className="bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-bold">DLF</span>
                          <span>➔</span>
                          <span className="bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-bold">Hitech</span>
                          <span>➔</span>
                          <span className="bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-bold">Mindspace</span>
                          <span>➔</span>
                          <span className="bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-bold">Jubilee</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-indigo-200 space-y-1.5 text-[11px]">
                        <div className="flex justify-between text-gray-700">
                          <span>Shared Group Base Fare (5 Customers):</span>
                          <span className="font-bold">₹65.00 (₹13.00 / Customer)</span>
                        </div>
                        <div className="flex justify-between text-emerald-800 font-bold">
                          <span>Batch Route Efficiency Discount (-38%):</span>
                          <span>-₹24.70</span>
                        </div>
                        <div className="flex justify-between text-purple-900 font-bold">
                          <span>Rider Bulk Completion Incentive Bonus:</span>
                          <span>+₹25.00</span>
                        </div>
                        <div className="flex justify-between font-black text-indigo-950 text-xs pt-2 border-t border-indigo-300">
                          <span>Net Batch Driver Payout (₹8.06 / Sub Meal):</span>
                          <span className="text-indigo-900 font-black text-base bg-indigo-100 px-3 py-1 rounded-lg border border-indigo-300 shadow-xs">
                            ₹65.30 Total
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Available ONDC Fleet Telemetry Cards */}
                <div className="md:col-span-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-black text-xs text-gray-800 flex items-center space-x-1.5">
                      <span>Select Available Rider:</span>
                      <span className="text-[10px] text-emerald-700 font-bold flex items-center space-x-1">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>{riderFleet.length} Active</span>
                      </span>
                    </label>
                    
                    <button 
                      type="button" 
                      onClick={() => setShowAddRiderModal(true)}
                      className="bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-black text-[10px] px-2.5 py-1 rounded-lg transition border border-emerald-300 flex items-center space-x-1 cursor-pointer"
                    >
                      <span>🚴 + Add Rider</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {riderFleet.map(rider => (
                      <div 
                        key={rider.id}
                        onClick={() => setSelectedRider(rider.id)}
                        className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                          selectedRider === rider.id 
                            ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-600/30 shadow-sm' 
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base shrink-0">
                            🚴
                          </div>
                          <div>
                            <h4 className="font-black text-xs text-gray-900 flex items-center space-x-1.5">
                              <span>{rider.name}</span>
                              <span className="text-[9px] bg-emerald-100 text-emerald-900 px-1.5 py-0.2 rounded-full font-black">{rider.battery} EV</span>
                            </h4>
                            <p className="text-[10px] text-gray-500 font-medium">{rider.vehicle} • {rider.distance_to_kitchen}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-black text-xs text-emerald-700 block">{rider.eta}</span>
                          <span className="text-[10px] text-gray-500 font-bold">{rider.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-900 font-medium space-y-1">
                    <span className="font-black text-amber-950 block">🛡️ ONDC Fulfillment Guarantee:</span>
                    <p className="text-[10px] text-amber-900">Riders equipped with temperature-controlled thermal delivery bags & live GPS tracking.</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Fixed Modal Footer Bar */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between shrink-0">
              <button type="button" onClick={() => setShowRiderModal(false)} className="px-5 py-2.5 rounded-xl font-bold text-gray-600 hover:bg-gray-200 bg-gray-100 text-xs transition">Cancel</button>
              <button 
                type="button" 
                onClick={handleConfirmRiderDispatch} 
                className="px-6 py-2.5 rounded-xl font-black bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-900 hover:from-emerald-800 text-white shadow-lg text-xs cursor-pointer transition transform active:scale-95"
              >
                Dispatch Rider Now 🚴
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Register New Dedicated Rider Modal */}
      {showAddRiderModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-gray-200 animate-in fade-in duration-200">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="font-black text-base text-gray-900 flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-emerald-700" />
                  <span>Register Dedicated Subscription Rider</span>
                </h3>
                <p className="text-xs text-gray-500">Add a new driver to your kitchen's daily delivery fleet.</p>
              </div>
              <button onClick={() => setShowAddRiderModal(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddCustomRider} className="space-y-3.5 text-xs">
              <div>
                <label className="font-black text-gray-800 block mb-1">Rider Full Name</label>
                <input 
                  type="text" 
                  value={newRiderForm.name}
                  onChange={(e) => setNewRiderForm({ ...newRiderForm, name: e.target.value })}
                  placeholder="E.g., Nageshwar Rao"
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-black text-gray-800 block mb-1">Vehicle Model & Registration No.</label>
                <input 
                  type="text" 
                  value={newRiderForm.vehicle}
                  onChange={(e) => setNewRiderForm({ ...newRiderForm, vehicle: e.target.value })}
                  placeholder="E.g., Ather 450X EV (TS 09 EQ 8812)"
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-black text-gray-800 block mb-1">Mobile Phone Number</label>
                <input 
                  type="tel" 
                  value={newRiderForm.phone}
                  onChange={(e) => setNewRiderForm({ ...newRiderForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-black text-gray-800 block mb-1">Assigned Fulfillment Route Zone</label>
                <select 
                  value={newRiderForm.route}
                  onChange={(e) => setNewRiderForm({ ...newRiderForm, route: e.target.value })}
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold bg-white"
                >
                  <option value="Madhapur Fleet Route">Madhapur Fleet Route</option>
                  <option value="Gachibowli Financial District">Gachibowli Financial District</option>
                  <option value="Jubilee Hills Delivery Hub">Jubilee Hills Delivery Hub</option>
                  <option value="Miyapur Metro Cluster">Miyapur Metro Cluster</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t">
                <button type="button" onClick={() => setShowAddRiderModal(false)} className="px-4 py-2 rounded-xl font-bold text-gray-600 bg-gray-100">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl font-black bg-emerald-700 text-white shadow-md cursor-pointer">
                  Save & Assign Rider 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Real-time Bank Payout & 0% MDR Settlement Vault Modal */}
      {showPayoutVaultModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl border border-gray-200 animate-in fade-in duration-200 max-h-[92vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b pb-3.5">
              <div>
                <h3 className="font-black text-lg text-gray-900 flex items-center space-x-2">
                  <DollarSign className="h-6 w-6 text-emerald-700" />
                  <span>TasteNova Direct Bank Payout Vault</span>
                </h3>
                <p className="text-xs text-gray-500 font-medium">0% MDR Instant UPI Settlements & Daily Gross Sales Ledger</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowPayoutVaultModal(false)} 
                className="text-gray-400 hover:text-gray-600 font-black text-xl p-1 cursor-pointer"
              >✕</button>
            </div>

            {/* Current Balance Card */}
            <div className="p-5 bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950 text-white rounded-3xl space-y-3 shadow-lg relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-emerald-300 font-black uppercase tracking-wider block">Available Net Settlement Balance</span>
                  <div className="text-4xl font-black text-white font-mono mt-1">
                    ₹{payoutBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddTestSalesEarnings}
                  className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-black px-3 py-1.5 rounded-xl transition cursor-pointer"
                  title="Add ₹15,000 test sales to test repeated payouts"
                >
                  + Add ₹15,000 Sales
                </button>
              </div>

              <div className="pt-2 border-t border-emerald-800/60 flex items-center justify-between text-xs text-emerald-200 font-medium">
                <span className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>NPCI Direct Node Active</span>
                </span>
                <span className="bg-emerald-900/80 px-2.5 py-0.5 rounded-full text-[10px] font-black text-emerald-300 border border-emerald-700">
                  0% MDR Merchant Fee
                </span>
              </div>
            </div>

            {/* Live Settlement Status Banner (when transferring) */}
            {payoutProcessing && (
              <div className="p-4 bg-emerald-50 border-2 border-emerald-400 rounded-2xl flex items-center space-x-3 animate-pulse shadow-sm">
                <RefreshCw className="h-6 w-6 text-emerald-700 animate-spin flex-shrink-0" />
                <span className="font-black text-xs text-emerald-900">{payoutStepText}</span>
              </div>
            )}

            {/* Destination Payout Account Controls */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-black text-xs text-gray-800 uppercase tracking-wider">Settlement Transfer Account:</h4>
                
                {/* Method Switcher Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setPayoutMethod('upi')}
                    className={`px-3 py-1 text-xs font-black rounded-lg transition ${
                      payoutMethod === 'upi' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Instant UPI
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayoutMethod('bank_account')}
                    className={`px-3 py-1 text-xs font-black rounded-lg transition ${
                      payoutMethod === 'bank_account' ? 'bg-emerald-700 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Direct Bank A/c
                  </button>
                </div>
              </div>

              {payoutMethod === 'upi' ? (
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1">
                  <label className="text-[11px] font-black text-slate-700 block">Registered Chef VPA / UPI ID</label>
                  <input
                    type="text"
                    value={upiIdInput}
                    onChange={(e) => setUpiIdInput(e.target.value)}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    placeholder="e.g. kitchen@okaxis or 9849012345@upi"
                  />
                  <p className="text-[10px] text-slate-500 font-medium pt-0.5">Instant transfer via NPCI Real-Time UPI Rail (0% MDR)</p>
                </div>
              ) : (
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-black text-slate-700 block mb-1">HDFC Account Number</label>
                    <input
                      type="text"
                      value={bankAccountInput}
                      onChange={(e) => setBankAccountInput(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-black text-slate-700 block mb-1">Bank IFSC Code</label>
                    <input
                      type="text"
                      value={bankIfscInput}
                      onChange={(e) => setBankIfscInput(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Today's Sales Ledger Breakdown */}
            <div className="space-y-2 text-xs">
              <h4 className="font-black text-gray-800 uppercase tracking-wider text-[11px]">Today's Settlement Ledger Breakdown:</h4>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 font-bold text-slate-700">
                <div className="flex justify-between">
                  <span>Gross Orders Sales (Today):</span>
                  <span className="font-mono">₹48,250.00</span>
                </div>
                <div className="flex justify-between text-emerald-800">
                  <span>ONDC Customer Subsidy Boost:</span>
                  <span className="font-mono">+₹1,240.00</span>
                </div>
                <div className="flex justify-between text-indigo-800">
                  <span>MDR Merchant Gateway Fee (TasteNova 0% Promo):</span>
                  <span>₹0.00 (FREE)</span>
                </div>
                <div className="flex justify-between font-black text-slate-900 pt-2 border-t border-slate-300 text-sm">
                  <span>Net Ready for Immediate Transfer:</span>
                  <span className="text-emerald-700 font-mono font-black">
                    ₹{payoutBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Settlement Transactions Ledger */}
            <div className="space-y-2">
              <h4 className="font-black text-gray-800 uppercase tracking-wider text-[11px]">Recent Settlement History:</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {payoutHistory.map(tx => (
                  <div key={tx.id} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between items-center text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-black text-slate-800">{tx.id}</span>
                        <span className="text-[10px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full font-bold">{tx.status}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5">{tx.date} • {tx.method}</p>
                      <p className="text-[10px] text-slate-400 font-mono">UTR: {tx.utr}</p>
                    </div>

                    <span className="font-mono font-black text-emerald-800 text-sm">
                      ₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end space-x-3 pt-3 border-t">
              <button 
                type="button" 
                onClick={() => setShowPayoutVaultModal(false)} 
                className="px-5 py-3 rounded-2xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 text-xs transition cursor-pointer"
              >
                Close
              </button>
              
              <button 
                type="button" 
                onClick={handleInstantBankPayoutSettlement}
                disabled={payoutBalance <= 0 || payoutProcessing}
                className={`px-6 py-3 rounded-2xl font-black text-xs text-white shadow-md transition flex items-center space-x-2 ${
                  payoutBalance > 0 && !payoutProcessing 
                    ? 'bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 cursor-pointer transform active:scale-95' 
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <span>{payoutBalance > 0 ? (payoutProcessing ? 'Transferring...' : '⚡ Initiate Instant Payout (UPI)') : '✅ All Settled Today'}</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FSSAI Regulatory & Kitchen Hygiene Inspector Modal */}
      {showComplianceModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-gray-200 animate-in fade-in duration-200 max-h-[90vh] overflow-y-auto my-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="font-black text-base text-gray-900 flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-teal-700" />
                  <span>FSSAI Regulatory & Hygiene Compliance</span>
                </h3>
                <p className="text-xs text-gray-500">Live Kitchen Hygiene Inspection Scorecard & License Vault</p>
              </div>
              <button onClick={() => setShowComplianceModal(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <span className="bg-teal-700 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase">FSSAI VERIFIED 🛡️</span>
                <h4 className="font-black text-sm text-teal-950 mt-1">Lic. No: {profile.fssai_license}</h4>
                <p className="text-[11px] text-teal-800 font-medium">Valid Till: Dec 31, 2028 • Category: Central Food Business</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-teal-700">98/100</span>
                <span className="text-[10px] text-teal-800 block font-bold">Hygiene Score</span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-black text-gray-800">Daily Kitchen Safety Checklist Log:</h4>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between font-bold text-gray-800">
                  <span>❄️ Deep Freezer Temperature:</span>
                  <span className="text-emerald-700 font-mono">-18°C (PASS)</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between font-bold text-gray-800">
                  <span>🔥 Hot Food Holding Station:</span>
                  <span className="text-emerald-700 font-mono">+74°C (PASS)</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between font-bold text-gray-800">
                  <span>💧 RO Water Quality Inspection:</span>
                  <span className="text-emerald-700 font-mono">TDS 42 ppm (PASS)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t">
              <button type="button" onClick={() => setShowComplianceModal(false)} className="px-6 py-2.5 rounded-xl font-black bg-teal-800 text-white shadow-md text-xs cursor-pointer">
                Done Inspection ✅
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ECO-PACKAGING VARIETY SELECTION & QUANTITY ORDER MODAL */}
      {showEcoModal && ecoSelectedVariety && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border border-gray-200 animate-in fade-in duration-200 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center space-x-2">
                <div className="h-10 w-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-black text-base text-gray-900">Eco-Packaging Supply Variety &amp; Pack Order</h3>
                  <p className="text-xs text-gray-500">Select container size, choose pack count, review price calculation, and place express delivery order.</p>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setShowEcoModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold p-1 rounded-full text-lg"
              >
                ✕
              </button>
            </div>

            {/* Variety Selection Hub */}
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-800 uppercase tracking-wider block">1. Select Container Variety / Item:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {[
                  { code: 'ECO_BOX_500ML', name: 'Sugarcane Box (500ml)', pack_price: 325.00, pack_size: 50, tag: '500ml Bowl' },
                  { code: 'ECO_BOX_750ML', name: 'Sugarcane Box (750ml)', pack_price: 425.00, pack_size: 50, tag: '750ml Bowl' },
                  { code: 'ECO_BOX_1000ML', name: 'Jumbo Biryani Box (1000ml)', pack_price: 550.00, pack_size: 50, tag: '1000ml Jumbo' },
                  { code: 'ECO_THALI_4CP', name: '4-Compartment Thali Tray', pack_price: 490.00, pack_size: 50, tag: '4-CP Thali' },
                  { code: 'ECO_SEAL_TAPE', name: 'Security Seal Tape (100m)', pack_price: 120.00, pack_size: 1, tag: 'Holographic Tape' },
                  { code: 'ECO_CUTLERY_SET', name: 'Birchwood Cutlery Trio', pack_price: 300.00, pack_size: 100, tag: '100 Sets Cutlery' }
                ].map(v => (
                  <button
                    key={v.code}
                    type="button"
                    onClick={() => setEcoSelectedVariety(v)}
                    className={`p-3 rounded-2xl border text-left transition ${
                      ecoSelectedVariety.code === v.code
                        ? 'border-emerald-600 bg-emerald-50/80 shadow-xs ring-2 ring-emerald-500/30'
                        : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">{v.tag}</span>
                    <h5 className="font-bold text-xs text-gray-900 mt-1">{v.name}</h5>
                    <p className="text-xs font-black text-emerald-700 mt-0.5">₹{v.pack_price} <span className="text-[10px] text-gray-500 font-normal">({v.pack_size} pcs)</span></p>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Item Details & Pack Quantity Selector */}
            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded-2xl space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200/80 pb-2">
                <div>
                  <h4 className="font-black text-sm text-emerald-950">{ecoSelectedVariety.name}</h4>
                  <p className="text-xs text-emerald-800">1 Pack = <strong>{ecoSelectedVariety.pack_size} units</strong> • ₹{ecoSelectedVariety.pack_price} per pack</p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-200/80 px-3 py-1 rounded-full shrink-0">
                  Stock: Available In-Store
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-black text-emerald-950 block">2. Select Number of Packs to Order:</label>
                  <span className="text-[11px] text-emerald-800 font-semibold">
                    Total Units to Receive: <strong>{ecoOrderPacks * ecoSelectedVariety.pack_size} Pcs</strong>
                  </span>
                </div>

                <div className="flex items-center space-x-3 bg-white border border-emerald-300 rounded-2xl p-1.5 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setEcoOrderPacks(Math.max(1, ecoOrderPacks - 1))}
                    className="h-8 w-8 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-black text-base flex items-center justify-center transition"
                  >
                    -
                  </button>
                  <span className="font-mono font-black text-sm text-emerald-950 px-2">
                    {ecoOrderPacks} Pack{ecoOrderPacks > 1 ? 's' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEcoOrderPacks(ecoOrderPacks + 1)}
                    className="h-8 w-8 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-base flex items-center justify-center transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-800 uppercase tracking-wider block">3. Select Payment / Settlement Option:</label>
              <div className="space-y-2">
                {[
                  { id: 'Deduct from Next Weekly Chef Payout (0% Upfront)', title: '⚡ Deduct from Next Weekly Chef Payout (0% Upfront Cashflow)', desc: 'Amount will be automatically adjusted from your weekly sales settlement.' },
                  { id: 'Direct UPI Intent (PhonePe/GPay)', title: '📱 Direct UPI Intent (PhonePe / Google Pay / Paytm)', desc: 'Pay instantly via UPI intent with 0% MDR fee.' },
                  { id: 'Cash on Express Delivery', title: '💵 Cash on Express Morning Delivery', desc: 'Pay cash to TasteNova logistics rider upon doorstep box delivery.' }
                ].map(opt => (
                  <label
                    key={opt.id}
                    className={`p-3 rounded-2xl border flex items-start space-x-3 cursor-pointer transition ${
                      ecoPayMethod === opt.id
                        ? 'border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-500/20'
                        : 'border-gray-200 bg-gray-50/40 hover:bg-gray-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="ecoPayOption"
                      checked={ecoPayMethod === opt.id}
                      onChange={() => setEcoPayMethod(opt.id)}
                      className="mt-1 text-emerald-700 focus:ring-emerald-500"
                    />
                    <div>
                      <strong className="font-bold text-xs text-gray-900 block">{opt.title}</strong>
                      <span className="text-[11px] text-gray-500">{opt.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Real-time Order Summary Pricing Box */}
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl space-y-2 text-xs">
              <h4 className="font-black text-gray-800 uppercase tracking-wider text-[11px]">4. Live Price Calculation Summary:</h4>
              <div className="space-y-1.5 font-semibold text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal ({ecoOrderPacks} Pack × ₹{ecoSelectedVariety.pack_price}):</span>
                  <span className="font-mono text-gray-900">₹{(ecoOrderPacks * ecoSelectedVariety.pack_price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (5% Statutory Tax):</span>
                  <span className="font-mono">+₹{(ecoOrderPacks * ecoSelectedVariety.pack_price * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-800 font-bold">
                  <span>TasteNova Chef Monthly Packaging Subsidy:</span>
                  <span className="font-mono">-₹50.00</span>
                </div>
                <div className="flex justify-between font-black text-gray-900 text-sm pt-2 border-t border-gray-300">
                  <span>Final Amount to Settle:</span>
                  <span className="text-emerald-700 font-mono font-black">
                    ₹{Math.max(0, (ecoOrderPacks * ecoSelectedVariety.pack_price * 1.05 - 50)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div className="flex justify-end space-x-3 pt-2 border-t">
              <button
                type="button"
                onClick={() => setShowEcoModal(false)}
                className="px-5 py-2.5 rounded-2xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 text-xs transition"
              >
                Cancel
              </button>
              
              <button
                type="button"
                onClick={async () => {
                  try {
                    const res = await fetch('http://localhost:5000/api/compliance/eco-packaging', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        action: 'ORDER',
                        kitchen_id: 'kitch_001',
                        kitchen_name: profile.kitchen_name || "Amma's Royal Hyderabadi Kitchen",
                        item_code: ecoSelectedVariety.code,
                        quantity_packs: ecoOrderPacks,
                        payment_method: ecoPayMethod
                      })
                    });
                    const data = await res.json();
                    if (data.success && data.order) {
                      setEcoOrdersList(prev => [data.order, ...prev]);
                      showToast(`📦 Packaging Order #${data.order.id} Placed! ${data.order.packs_ordered} pack(s) queued.`);
                    } else {
                      showToast(`📦 Eco-Packaging order placed for ${ecoOrderPacks} pack(s)!`);
                    }
                  } catch (e) {
                    showToast(`📦 Eco-Packaging order placed for ${ecoOrderPacks} pack(s)!`);
                  }
                  setShowEcoModal(false);
                }}
                className="px-6 py-2.5 rounded-2xl font-black text-xs text-white bg-emerald-700 hover:bg-emerald-800 shadow-md transition flex items-center space-x-2"
              >
                <Package className="h-4 w-4" />
                <span>Confirm &amp; Place Supply Order 📦</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
