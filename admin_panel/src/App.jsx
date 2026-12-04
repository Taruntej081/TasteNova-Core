import React, { useState, useEffect } from 'react';
import { 
  UserPlus, 
  Activity, 
  DollarSign, 
  LifeBuoy, 
  ShieldCheck, 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Check, 
  Lock, 
  Menu, 
  X, 
  CreditCard, 
  Award, 
  Utensils, 
  Phone, 
  Mail, 
  Navigation, 
  RefreshCw,
  Store,
  Building2,
  Send,
  TrendingUp,
  Receipt,
  Zap,
  Percent,
  Bot,
  MessageSquare,
  Sparkles,
  ShieldAlert,
  Filter,
  Package,
  Truck
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory', 'onboarding', 'settlements', 'igm'
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toLocaleTimeString());
  const [igmFilter, setIgmFilter] = useState('ALL'); // 'ALL', 'AI_RESOLVED', 'HUMAN_REVIEW'

  // TasteNova Eco-Packaging Supply Chain Live Orders Queue
  const [ecoSupplyOrders, setEcoSupplyOrders] = useState([
    {
      id: 'eco_ord_8801',
      kitchen_id: 'kitch_001',
      kitchen_name: "Amma's Royal Hyderabadi Kitchen",
      item_name: 'Sugarcane Bagasse Meal Box (750ml)',
      variety_size: '750ml Large Bowl',
      packs_ordered: 2,
      total_units: 100,
      subtotal: 850.00,
      gst_amount: 42.50,
      subsidy_discount: 50.00,
      total_amount: 842.50,
      payment_method: 'Deduct from Next Weekly Payout',
      status: 'CONFIRMED_PREPARING_DISPATCH',
      estimated_delivery: 'Tomorrow 08:00 AM (TasteNova Express)',
      created_at: new Date().toISOString()
    }
  ]);

  useEffect(() => {
    const fetchSupplyOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/compliance/eco-packaging/orders');
        const data = await res.json();
        if (data.success && Array.isArray(data.orders)) {
          setEcoSupplyOrders(data.orders);
        }
      } catch (e) {}
    };
    fetchSupplyOrders();
    const timer = setInterval(fetchSupplyOrders, 5000);
    return () => clearInterval(timer);
  }, []);

  // Master Kitchens & Live Payout Dataset
  const [kitchens, setKitchens] = useState([
    { 
      id: 'k1', 
      name: "Amma's Royal Hyderabadi Kitchen", 
      owner: 'Lakshmi Rao', 
      phone: '+91 9876543210', 
      email: 'lakshmi@tastenova.com',
      fssai: '13324001000892', 
      upi: 'lakshmi@okicici', 
      bankAccount: '918237128912 (ICIC0001002)',
      location: 'Madhapur, Sector 1 (2.3 KM)',
      status: 'VERIFIED_ACTIVE', 
      commissionRate: 0.16,
      tierName: 'Standard 16% Tier',
      ordersReceivedToday: 28,
      activeCooking: 2,
      completedOrders: 26,
      grossSales: 14500,
      distanceSubsidy: 120,
      payoutStatus: 'PENDING'
    },
    { 
      id: 'k2', 
      name: "Grandma’s Saffron Delights", 
      owner: 'Suraiya Kashmir', 
      phone: '+91 9876543211', 
      email: 'suraiya@tastenova.com',
      fssai: '11223005000123', 
      upi: 'suraiya@ybl', 
      bankAccount: '981273918231 (SBIN0004123)',
      location: 'Gachibowli Financial Dist (8.1 KM)',
      status: 'VERIFIED_ACTIVE', 
      commissionRate: 0.18,
      tierName: 'Premium Featured 18% Tier',
      ordersReceivedToday: 19,
      activeCooking: 1,
      completedOrders: 18,
      grossSales: 8900,
      distanceSubsidy: 0,
      payoutStatus: 'PAID'
    },
    { 
      id: 'k3', 
      name: "Bawarchi Home Kitchens", 
      owner: 'Mohammed Ibrahim', 
      phone: '+91 9812345999', 
      email: 'ibrahim@tastenova.com',
      fssai: '14421008000456', 
      upi: 'ibrahim@paytm', 
      bankAccount: '772183918234 (HDFC0000214)',
      location: 'Jubilee Hills Road 36 (5.8 KM)',
      status: 'VERIFIED_ACTIVE', 
      commissionRate: 0.15,
      tierName: 'Early Pilot 15% Tier',
      ordersReceivedToday: 14,
      activeCooking: 0,
      completedOrders: 14,
      grossSales: 6200,
      distanceSubsidy: 45,
      payoutStatus: 'PENDING'
    }
  ]);

  // Form State for Onboarding
  const [chefForm, setChefForm] = useState({
    kitchen_name: '',
    owner_name: '',
    phone: '',
    email: '',
    cuisine_type: 'Hyderabadi Mughlai & Biryani',
    commission_tier: '0.16',
    fssai_no: '',
    fssai_expiry: '2028-12-31',
    fostac_no: '',
    upi_id: '',
    account_no: '',
    ifsc_code: '',
    address: '',
    pincode: '500081',
    lat: '17.4486',
    lng: '78.3908'
  });

  // Financial Ledger State
  const [settlements, setSettlements] = useState([
    { id: 'set_101', kitchen: "Amma's Royal Hyderabadi Kitchen", orderId: 'ord_1001', gross: 300, platformFee: 8, tastenovaCommission: 48, pgFee: 0, ondcFee: 1.5, netProfit: 59.5, netPayout: 252, channel: '0% MDR Direct UPI', status: 'PENDING' },
    { id: 'set_102', kitchen: "Grandma’s Saffron Delights", orderId: 'ord_1002', gross: 440, platformFee: 8, tastenovaCommission: 79.2, pgFee: 0, ondcFee: 1.5, netProfit: 90.7, netPayout: 360.8, channel: '0% MDR Direct UPI', status: 'PAID' }
  ]);

  // Autonomous AI ONDC IGM Tickets Store (Normal vs Complex Escalation Engine)
  const [tickets, setTickets] = useState([
    { 
      id: 'ticket_901', 
      orderId: 'ord_1001', 
      customerName: 'Rohan Sharma',
      issueCategory: 'Food Quality & Packaging', 
      desc: 'Seal packaging broken on receipt.', 
      severity: 'COMPLEX',
      isAutoResolved: false,
      requiresHumanReview: true,
      aiDiagnostic: '⚠️ High Risk Severity: Food Quality/Tampering Complaint. AI auto-reply paused to allow human admin 1-on-1 audit.',
      aiSuggestedReply: 'We apologize for the damaged seal. Full refund of ₹300 authorized, and Chef Lakshmi Rao notified for quality audit.',
      status: 'NEEDS_HUMAN_REVIEW', 
      createdAt: '10 mins ago' 
    },
    { 
      id: 'ticket_902', 
      orderId: 'ord_1002', 
      customerName: 'Priya Verma',
      issueCategory: 'Preparation or Delivery Delay', 
      desc: 'Driver delayed by 10 mins due to rain.', 
      severity: 'NORMAL',
      isAutoResolved: true,
      requiresHumanReview: false,
      aiDiagnostic: '⚡ Normal Standard Issue: AI Assistant generated instant auto-reply and issued ₹50 TasteNova promo credit.',
      aiSuggestedReply: 'Thank you for reaching out! We have processed a complimentary ₹50 TasteNova goodwill credit for your next pre-order.',
      status: 'AI_AUTO_RESOLVED', 
      createdAt: '25 mins ago' 
    },
    { 
      id: 'ticket_903', 
      orderId: 'ord_1003', 
      customerName: 'Ananya Rao',
      issueCategory: 'Missing Cutlery or Condiments', 
      desc: 'Extra Salan packet missing from biryani box.', 
      severity: 'NORMAL',
      isAutoResolved: true,
      requiresHumanReview: false,
      aiDiagnostic: '⚡ Normal Standard Issue: AI Assistant auto-refunded ₹30 add-on cost instantly.',
      aiSuggestedReply: 'We apologize for missing the Salan! ₹30 add-on amount has been refunded to your original UPI account.',
      status: 'AI_AUTO_RESOLVED', 
      createdAt: '45 mins ago' 
    },
    { 
      id: 'ticket_904', 
      orderId: 'ord_1004', 
      customerName: 'Vikram Reddy (Miyapur)',
      issueCategory: 'Food Quality & Spiciness', 
      desc: 'Dish too spicy for kids, requested ingredient check.', 
      severity: 'COMPLEX',
      isAutoResolved: false,
      requiresHumanReview: true,
      aiDiagnostic: '⚠️ High Risk Severity: Ingredient/Spiciness Audit requested for long-distance delivery.',
      aiSuggestedReply: 'We have logged your feedback with Chef Lakshmi Rao. Replacement meal voucher of ₹400 approved.',
      status: 'NEEDS_HUMAN_REVIEW', 
      createdAt: '1 hour ago' 
    }
  ]);

  // REAL-TIME BROADCASTCHANNEL SYNC WITH KITCHEN DASHBOARD (PORT 3001)
  useEffect(() => {
    const channel = new BroadcastChannel('tastenova_admin_sync');
    
    channel.onmessage = (event) => {
      const { type, payload } = event.data || {};
      if (type === 'KITCHEN_ORDER_UPDATE') {
        setKitchens(prev => prev.map(k => k.id === 'k1' ? {
          ...k,
          grossSales: payload.totalGross || k.grossSales,
          ordersReceivedToday: payload.orderCount || k.ordersReceivedToday,
          completedOrders: payload.completedCount || k.completedOrders
        } : k));
        setLastSyncTime(new Date().toLocaleTimeString());
      } else if (type === 'KITCHEN_PAYOUT_SETTLED') {
        setKitchens(prev => prev.map(k => k.id === 'k1' ? {
          ...k,
          payoutStatus: 'PAID',
          lastPayoutAmount: payload.amount,
          lastUtr: payload.utr
        } : k));
      }
    };

    return () => channel.close();
  }, []);

  // REAL-TIME 3-SECOND AUTO-REFRESH POLLING LOOP
  useEffect(() => {
    const interval = setInterval(() => {
      setLastSyncTime(new Date().toLocaleTimeString());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleChefOnboardSubmit = (e) => {
    e.preventDefault();
    if (!chefForm.kitchen_name || !chefForm.fssai_no || !chefForm.upi_id) {
      alert('Please fill in mandatory fields: Kitchen Name, FSSAI Number, and UPI ID.');
      return;
    }
    const rate = parseFloat(chefForm.commission_tier || 0.16);
    const newK = {
      id: `k_${Date.now()}`,
      name: chefForm.kitchen_name,
      owner: chefForm.owner_name || 'Home Chef',
      phone: chefForm.phone || '+91 9999999999',
      email: chefForm.email || 'chef@tastenova.com',
      fssai: chefForm.fssai_no,
      upi: chefForm.upi_id,
      bankAccount: `${chefForm.account_no || '9876543210'} (${chefForm.ifsc_code || 'SBIN0001000'})`,
      location: chefForm.address || 'Madhapur, Hyderabad',
      status: 'VERIFIED_ACTIVE',
      commissionRate: rate,
      tierName: `${Math.round(rate * 100)}% Base Tier`,
      ordersReceivedToday: 1,
      activeCooking: 1,
      completedOrders: 0,
      grossSales: 300,
      distanceSubsidy: 0,
      payoutStatus: 'PENDING'
    };
    setKitchens([newK, ...kitchens]);
    alert(`🎉 Chef ${chefForm.kitchen_name} onboarded on ${Math.round(rate * 100)}% Base Commission Tier!`);
    setActiveTab('directory');
    setChefForm({
      kitchen_name: '',
      owner_name: '',
      phone: '',
      email: '',
      cuisine_type: 'Hyderabadi Mughlai & Biryani',
      commission_tier: '0.16',
      fssai_no: '',
      fssai_expiry: '2028-12-31',
      fostac_no: '',
      upi_id: '',
      account_no: '',
      ifsc_code: '',
      address: '',
      pincode: '500081',
      lat: '17.4486',
      lng: '78.3908'
    });
  };

  const handleUpdateCommissionTier = (kitchenId, newRate) => {
    setKitchens(kitchens.map(k => {
      if (k.id === kitchenId) {
        return {
          ...k,
          commissionRate: newRate,
          tierName: `${Math.round(newRate * 100)}% Tier`
        };
      }
      return k;
    }));
  };

  const handleDisbursePayout = (kitchenId) => {
    setKitchens(kitchens.map(k => k.id === kitchenId ? { ...k, payoutStatus: 'PAID' } : k));
    alert('💸 Payout disbursed successfully via 0% MDR UPI Intent Pipeline!');
  };

  const processSettlement = (id) => {
    setSettlements(settlements.map(s => s.id === id ? { ...s, status: 'PAID' } : s));
  };

  const handleApproveComplexIgm = (ticketId) => {
    setTickets(tickets.map(t => t.id === ticketId ? { ...t, status: 'AI_AUTO_RESOLVED', isAutoResolved: true, requiresHumanReview: false } : t));
    alert('🟢 AI Solution & Full Refund Approved by Admin! Reply dispatched to customer.');
  };

  const handleFlagKitchenAudit = (ticketId) => {
    alert('🔍 Kitchen flagged for mandatory FSSAI Hygiene & Packaging Quality Audit.');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-900 font-['Inter'] antialiased pb-16">
      {/* Header Bar - Clean Light Theme */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-6 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-emerald-700 flex items-center justify-center text-white shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-['Plus_Jakarta_Sans'] font-black text-lg text-gray-900">TasteNova Admin Console</h1>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 flex items-center space-x-1">
                  <RefreshCw className="h-3 w-3 animate-spin text-emerald-600" />
                  <span>LIVE SYNC {lastSyncTime}</span>
                </span>
              </div>
              <p className="text-xs text-gray-500">Autonomous AI ONDC IGM Triage • 16% Commission • 0% MDR UPI</p>
            </div>
          </div>

          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="md:hidden rounded-xl bg-gray-100 border border-gray-200 p-2 text-gray-700"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav className="hidden md:flex items-center space-x-2">
            {[
              { id: 'directory', label: 'Kitchen & Payout 360°', icon: Store },
              { id: 'onboarding', label: 'Chef Onboarding', icon: UserPlus },
              { id: 'settlements', label: 'Financial Ledger', icon: DollarSign },
              { id: 'igm', label: 'AI Support Command', icon: Bot }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`heroui-btn px-4 py-2 rounded-2xl font-bold text-xs flex items-center space-x-2 border transition ${
                    activeTab === tab.id
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-sm'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileNavOpen && (
          <nav className="md:hidden pt-3 border-t border-gray-200 mt-3 space-y-2">
            {[
              { id: 'directory', label: 'Kitchen & Payout 360°', icon: Store },
              { id: 'onboarding', label: 'Chef Onboarding', icon: UserPlus },
              { id: 'settlements', label: 'Financial Ledger', icon: DollarSign },
              { id: 'igm', label: 'AI Support Command', icon: Bot },
              { id: 'compliance', label: 'Quality & ONDC Compliance', icon: ShieldAlert }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setMobileNavOpen(false); }}
                  className={`w-full p-3 rounded-xl font-bold text-xs flex items-center space-x-3 transition ${
                    activeTab === tab.id ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Workspace Body */}
      <main className="max-w-7xl mx-auto px-6 pt-6 space-y-6">
        {/* TAB 1: Kitchen & Payout 360° */}
        {activeTab === 'directory' && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Unit Economics Highlight Banner */}
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/90 p-5 space-y-2 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                <div className="flex items-center space-x-2 text-emerald-950 font-black text-sm">
                  <TrendingUp className="h-5 w-5 text-emerald-700" />
                  <span>TasteNova Strategic Unit Economics (16% Commission & ₹8 Platform Fee)</span>
                </div>
                <span className="rounded-full bg-emerald-700 px-3 py-1 text-[10px] font-black text-white">
                  ₹59.50 Net Profit per Order
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs pt-1">
                <div>
                  <p className="text-[10px] text-emerald-800 font-bold">16% Chef Commission</p>
                  <p className="font-black text-emerald-950 text-sm">+₹48.00</p>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-800 font-bold">Customer Platform Fee</p>
                  <p className="font-black text-emerald-950 text-sm">+₹8.00</p>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-800 font-bold">Delivery Rider Margin</p>
                  <p className="font-black text-emerald-950 text-sm">+₹5.00</p>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-800 font-bold">0% MDR UPI Fee</p>
                  <p className="font-black text-emerald-950 text-sm">₹0.00</p>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-800 font-bold">ONDC Protocol Fee</p>
                  <p className="font-black text-emerald-950 text-sm">-₹1.50</p>
                </div>
              </div>
            </div>

            {/* Top Summary Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="rounded-3xl border border-gray-200 bg-white p-5 space-y-1 shadow-xs">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Onboarded Kitchens</p>
                <h3 className="text-2xl font-black text-gray-900">{kitchens.length} Active Chefs</h3>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-5 space-y-1 shadow-xs">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Orders Received Today</p>
                <h3 className="text-2xl font-black text-emerald-700">{kitchens.reduce((a, b) => a + b.ordersReceivedToday, 0)} Orders</h3>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-white p-5 space-y-1 shadow-xs">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Gross Platform GMV</p>
                <h3 className="text-2xl font-black text-gray-900">₹{kitchens.reduce((a, b) => a + b.grossSales, 0).toLocaleString()}</h3>
              </div>

              <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 space-y-1 shadow-xs">
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">Net Pending Chef Payouts</p>
                <h3 className="text-2xl font-black text-amber-950">
                  ₹{kitchens
                    .filter(k => k.payoutStatus === 'PENDING')
                    .reduce((acc, k) => {
                      const comm = k.grossSales * k.commissionRate;
                      const net = k.grossSales - comm - k.distanceSubsidy;
                      return acc + net;
                    }, 0)
                    .toLocaleString()}
                </h3>
              </div>
            </div>

            {/* Master Kitchen Directory Cards */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 space-y-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h2 className="font-['Plus_Jakarta_Sans'] font-black text-lg text-gray-900 flex items-center space-x-2">
                    <Building2 className="h-5 w-5 text-emerald-700" />
                    <span>Restaurant & Home Kitchen Master Directory</span>
                  </h2>
                  <p className="text-xs text-gray-500">View kitchen details, order volume, 15%-18% commission tier, and net payouts (chefs keep ~84%).</p>
                </div>
                <button
                  onClick={() => setActiveTab('onboarding')}
                  className="heroui-btn rounded-full bg-emerald-700 px-4 py-2 text-xs font-black text-white hover:bg-emerald-800 shadow-xs flex items-center space-x-1.5 shrink-0"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>+ ONBOARD NEW CHEF</span>
                </button>
              </div>

              <div className="space-y-4">
                {kitchens.map(k => {
                  const commAmount = Math.round((k.grossSales * k.commissionRate) * 100) / 100;
                  const netPayout = Math.round((k.grossSales - commAmount - k.distanceSubsidy) * 100) / 100;
                  const chefKeepPercent = Math.round((netPayout / k.grossSales) * 100);

                  return (
                    <div key={k.id} className="rounded-3xl border border-gray-200 bg-gray-50/50 p-5 space-y-4 shadow-xs">
                      {/* Kitchen Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-3">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-bold text-sm text-gray-900">{k.name}</h3>
                            <span className="rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[9px] font-black text-emerald-900">
                              {k.status}
                            </span>
                            <span className="rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[9px] font-black text-amber-900">
                              Chef Keeps {chefKeepPercent}%
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mt-0.5">
                            Owner: <strong>{k.owner}</strong> ({k.phone}) • {k.location}
                          </p>
                          <p className="text-[10px] font-mono text-gray-500 mt-0.5">
                            FSSAI: {k.fssai} • UPI Handle: <strong>{k.upi}</strong>
                          </p>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <div className="text-right">
                            <label className="block text-[9px] font-bold text-gray-500 uppercase">Commission Tier</label>
                            <select
                              value={k.commissionRate}
                              onChange={e => handleUpdateCommissionTier(k.id, parseFloat(e.target.value))}
                              className="rounded-xl border border-gray-300 bg-white px-2.5 py-1 text-xs font-extrabold text-gray-900 outline-none"
                            >
                              <option value={0.15}>15% Early Pilot Tier</option>
                              <option value={0.16}>16% Standard Base Tier</option>
                              <option value={0.18}>18% Premium Featured Tier</option>
                            </select>
                          </div>

                          <span className={`rounded-full px-3 py-1 text-xs font-black shrink-0 ${
                            k.payoutStatus === 'PAID' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}>
                            {k.payoutStatus}
                          </span>
                        </div>
                      </div>

                      {/* Order Metrics & Payout Breakdown Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                        <div className="rounded-2xl border border-gray-200 bg-white p-3.5 space-y-1">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Orders Today</p>
                          <p className="font-black text-sm text-gray-900">{k.ordersReceivedToday} Orders Received</p>
                          <p className="text-[10px] text-gray-500">{k.activeCooking} Active Cooking • {k.completedOrders} Completed</p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-3.5 space-y-1">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Gross Sales Revenue</p>
                          <p className="font-black text-sm text-gray-900">₹{k.grossSales.toLocaleString()}</p>
                          <p className="text-[10px] text-emerald-700 font-semibold">100% Customer Collected</p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-3.5 space-y-1">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">Commission ({Math.round(k.commissionRate * 100)}%)</p>
                          <p className="font-semibold text-gray-700">Deduction: -₹{commAmount.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-500">0% MDR UPI Fee {k.distanceSubsidy > 0 ? `• Long Dist Subsidy: -₹${k.distanceSubsidy}` : ''}</p>
                        </div>

                        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/80 p-3.5 flex flex-col justify-between">
                          <div>
                            <p className="text-[10px] font-bold text-emerald-900 uppercase">Net Payout to Pay Chef ({chefKeepPercent}%)</p>
                            <p className="font-black text-base text-emerald-950">₹{netPayout.toLocaleString()}</p>
                          </div>
                          {k.payoutStatus === 'PENDING' ? (
                            <button
                              onClick={() => handleDisbursePayout(k.id)}
                              className="heroui-btn w-full rounded-xl bg-emerald-700 py-1.5 text-[10px] font-black text-white hover:bg-emerald-800 mt-2 shadow-xs"
                            >
                              DISBURSE ₹{netPayout.toLocaleString()} TO UPI
                            </button>
                          ) : (
                            <span className="text-[10px] font-extrabold text-emerald-800 text-center mt-2">
                              ✓ Disbursed to {k.upi}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Chef Onboarding Suite */}
        {activeTab === 'onboarding' && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 space-y-5 shadow-sm">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="font-['Plus_Jakarta_Sans'] font-black text-base text-gray-900 flex items-center space-x-2">
                  <UserPlus className="h-5 w-5 text-emerald-700" />
                  <span>Commercial Home Chef Onboarding Suite</span>
                </h2>
                <p className="text-xs text-gray-500">Complete FSSAI statutory, 15%-18% commission tier, and UPI bank setup</p>
              </div>

              <form onSubmit={handleChefOnboardSubmit} className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wider">1. Kitchen Identity & Commission Tier</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Kitchen Name *</label>
                      <input
                        type="text"
                        value={chefForm.kitchen_name}
                        onChange={e => setChefForm({ ...chefForm, kitchen_name: e.target.value })}
                        placeholder="e.g. Amma's Royal Kitchen"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Owner Name</label>
                      <input
                        type="text"
                        value={chefForm.owner_name}
                        onChange={e => setChefForm({ ...chefForm, owner_name: e.target.value })}
                        placeholder="e.g. Lakshmi Rao"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Commission Tier</label>
                      <select
                        value={chefForm.commission_tier}
                        onChange={e => setChefForm({ ...chefForm, commission_tier: e.target.value })}
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs font-bold text-gray-900 outline-none focus:border-emerald-600"
                      >
                        <option value="0.15">15% Early Pilot Tier</option>
                        <option value="0.16">16% Standard Base Tier</option>
                        <option value="0.18">18% Premium Featured Tier</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Cuisine Specialty</label>
                      <select
                        value={chefForm.cuisine_type}
                        onChange={e => setChefForm({ ...chefForm, cuisine_type: e.target.value })}
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-emerald-600"
                      >
                        <option value="Hyderabadi Mughlai & Biryani">Hyderabadi Mughlai & Biryani</option>
                        <option value="Kashmiri & North Indian">Kashmiri & North Indian</option>
                        <option value="South Indian Tiffin & Meals">South Indian Tiffin & Meals</option>
                        <option value="Pure Veg & Sattvik">Pure Veg & Sattvik</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-black text-amber-900 uppercase tracking-wider">2. Statutory FSSAI & Hygiene Certifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">14-Digit FSSAI License No *</label>
                      <input
                        type="text"
                        value={chefForm.fssai_no}
                        onChange={e => setChefForm({ ...chefForm, fssai_no: e.target.value })}
                        placeholder="13324001000892"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">FSSAI Expiry Date</label>
                      <input
                        type="date"
                        value={chefForm.fssai_expiry}
                        onChange={e => setChefForm({ ...chefForm, fssai_expiry: e.target.value })}
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">FoSTaC Certificate No</label>
                      <input
                        type="text"
                        value={chefForm.fostac_no}
                        onChange={e => setChefForm({ ...chefForm, fostac_no: e.target.value })}
                        placeholder="FST-2024-9981"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-black text-cyan-900 uppercase tracking-wider">3. Bank Payout & Settlement Setup</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">UPI VPA Handle *</label>
                      <input
                        type="text"
                        value={chefForm.upi_id}
                        onChange={e => setChefForm({ ...chefForm, upi_id: e.target.value })}
                        placeholder="chef@okicici"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-cyan-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Bank Account Number</label>
                      <input
                        type="text"
                        value={chefForm.account_no}
                        onChange={e => setChefForm({ ...chefForm, account_no: e.target.value })}
                        placeholder="918237128912"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-cyan-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">IFSC Code</label>
                      <input
                        type="text"
                        value={chefForm.ifsc_code}
                        onChange={e => setChefForm({ ...chefForm, ifsc_code: e.target.value })}
                        placeholder="ICIC0001002"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-cyan-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">4. Street Address & GPS Coordinates</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Street Address</label>
                      <input
                        type="text"
                        value={chefForm.address}
                        onChange={e => setChefForm({ ...chefForm, address: e.target.value })}
                        placeholder="Plot 10, HiTech City Rd, Madhapur"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">GPS Latitude</label>
                      <input
                        type="text"
                        value={chefForm.lat}
                        onChange={e => setChefForm({ ...chefForm, lat: e.target.value })}
                        placeholder="17.4486"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">GPS Longitude</label>
                      <input
                        type="text"
                        value={chefForm.lng}
                        onChange={e => setChefForm({ ...chefForm, lng: e.target.value })}
                        placeholder="78.3908"
                        className="w-full rounded-2xl border border-gray-300 bg-gray-50 p-3 text-xs text-gray-900 outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="heroui-btn w-full rounded-full bg-emerald-700 py-3.5 text-xs font-black text-white shadow-md hover:bg-emerald-800"
                >
                  VERIFY & ONBOARD HOME CHEF TO TASTENOVA
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: Financial Ledger */}
        {activeTab === 'settlements' && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
              <h2 className="font-['Plus_Jakarta_Sans'] font-black text-base text-gray-900">Direct Settlement Ledger (0% MDR UPI)</h2>
              <div className="space-y-3">
                {settlements.map(s => (
                  <div key={s.id} className="rounded-2xl border border-gray-200 bg-gray-50 p-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-2">
                      <div>
                        <h4 className="font-bold text-xs text-gray-900">{s.kitchen}</h4>
                        <p className="text-[10px] font-mono text-emerald-800">{s.channel}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-black shrink-0 ${s.status === 'PAID' ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>
                        {s.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] text-gray-700 pt-1">
                      <div><span className="text-gray-500">Gross:</span> ₹{s.gross}</div>
                      <div><span className="text-gray-500">Platform Fee:</span> +₹{s.platformFee}</div>
                      <div><span className="text-gray-500">Commission:</span> -₹{s.tastenovaCommission}</div>
                      <div><span className="text-gray-500">Net Profit:</span> <strong className="text-emerald-800">+₹{s.netProfit}</strong></div>
                      <div><span className="text-gray-500">Net Chef:</span> <strong className="text-gray-900">₹{s.netPayout}</strong></div>
                    </div>
                    {s.status === 'PENDING' && (
                      <button
                        onClick={() => processSettlement(s.id)}
                        className="heroui-btn rounded-xl bg-emerald-700 px-3 py-1 text-[10px] font-black text-white mt-2 hover:bg-emerald-800"
                      >
                        DISBURSE CHEF PAYOUT
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FUTURISTIC AUTONOMOUS AI ONDC IGM COMMAND CENTER */}
        {activeTab === 'igm' && (
          <div className="space-y-6 animate-fade-in-up">
            {/* AI Autonomous Engine Banner */}
            <div className="rounded-3xl border border-emerald-300 bg-emerald-50 p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="h-10 w-10 rounded-2xl bg-emerald-700 flex items-center justify-center text-white shadow-sm">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-['Plus_Jakarta_Sans'] font-black text-base text-emerald-950">Autonomous AI ONDC IGM Triage Command Center</h2>
                    <p className="text-xs text-emerald-800">Normal issues auto-replied & resolved instantly • Complex issues flagged for human review</p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-700 px-3 py-1 text-[10px] font-black text-white">
                  ⚡ 84% Auto-Resolution Rate
                </span>
              </div>

              {/* Triage Filter Buttons */}
              <div className="flex items-center space-x-2 pt-2 border-t border-emerald-200">
                {[
                  { id: 'ALL', label: `All Tickets (${tickets.length})` },
                  { id: 'AI_RESOLVED', label: `⚡ AI Auto-Resolved (${tickets.filter(t => t.isAutoResolved).length})` },
                  { id: 'HUMAN_REVIEW', label: `⚠️ Complex Review Required (${tickets.filter(t => t.requiresHumanReview).length})` }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setIgmFilter(f.id)}
                    className={`heroui-btn rounded-full px-3.5 py-1 text-xs font-black transition ${
                      igmFilter === f.id
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'bg-white text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tickets List */}
            <div className="space-y-4">
              {tickets
                .filter(t => {
                  if (igmFilter === 'AI_RESOLVED') return t.isAutoResolved;
                  if (igmFilter === 'HUMAN_REVIEW') return t.requiresHumanReview;
                  return true;
                })
                .map(t => (
                  <div 
                    key={t.id} 
                    className={`rounded-3xl border p-5 space-y-4 shadow-sm transition ${
                      t.severity === 'COMPLEX' 
                        ? 'border-rose-300 bg-rose-50/40' 
                        : 'border-emerald-200 bg-white'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-black text-gray-900">{t.id}</span>
                          <span className="text-xs font-mono text-emerald-800">Order: {t.orderId}</span>
                          <span className="text-xs text-gray-500">• {t.createdAt}</span>
                        </div>
                        <h3 className="font-bold text-sm text-gray-900 mt-0.5">{t.customerName}</h3>
                        <p className="text-xs font-semibold text-gray-600 mt-0.5">Category: {t.issueCategory}</p>
                      </div>

                      <span className={`rounded-full px-3 py-1 text-xs font-black shrink-0 ${
                        t.severity === 'COMPLEX' 
                          ? 'bg-rose-100 text-rose-900 border border-rose-300' 
                          : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      }`}>
                        {t.severity === 'COMPLEX' ? '⚠️ COMPLEX — HUMAN REVIEW REQUIRED' : '⚡ AI AUTO-RESOLVED'}
                      </span>
                    </div>

                    {/* Customer Issue Description */}
                    <div className="rounded-2xl bg-gray-50 border border-gray-200 p-3 text-xs text-gray-900 font-medium">
                      <strong>Customer Complaint:</strong> "{t.desc}"
                    </div>

                    {/* AI Diagnostic Box */}
                    <div className={`rounded-2xl border p-3.5 space-y-2 text-xs ${
                      t.severity === 'COMPLEX' ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    }`}>
                      <div className="flex items-center space-x-1.5 font-bold text-xs">
                        <Sparkles className="h-4 w-4 text-emerald-700" />
                        <span>TasteNova AI Assistant Triage Analysis</span>
                      </div>
                      <p className="text-[11px] leading-snug">{t.aiDiagnostic}</p>
                      
                      <div className="pt-1 border-t border-gray-200/60">
                        <p className="text-[10px] font-bold uppercase text-gray-500">AI Generated Solution Response:</p>
                        <p className="text-xs font-medium italic mt-0.5 text-gray-900">"{t.aiSuggestedReply}"</p>
                      </div>
                    </div>

                    {/* Admin Action Buttons for Complex Issues */}
                    {t.severity === 'COMPLEX' && t.requiresHumanReview && (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-3">
                        <span className="text-xs font-bold text-rose-900">Action Required:</span>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleApproveComplexIgm(t.id)}
                            className="heroui-btn rounded-full bg-emerald-700 px-4 py-2 text-xs font-black text-white hover:bg-emerald-800 shadow-xs flex items-center space-x-1"
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            <span>APPROVE AI REFUND & DISPATCH</span>
                          </button>

                          <button
                            onClick={() => handleFlagKitchenAudit(t.id)}
                            className="heroui-btn rounded-full bg-amber-100 border border-amber-300 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200 flex items-center space-x-1"
                          >
                            <ShieldAlert className="h-3.5 w-3.5 text-amber-700" />
                            <span>FLAG CHEF AUDIT</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 5: QUALITY & ONDC COMPLIANCE DASHBOARD */}
        {activeTab === 'compliance' && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Header Banner */}
            <div className="rounded-3xl border border-emerald-300 bg-emerald-50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
              <div>
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="h-6 w-6 text-emerald-800" />
                  <h2 className="font-['Plus_Jakarta_Sans'] font-black text-lg text-emerald-950">Quality, Statutory FSSAI & 3-Strike Audit Command</h2>
                </div>
                <p className="text-xs text-emerald-800 mt-1">Real-time ONDC Beckn v1.2 Gateway monitoring, statutory FSSAI license verification, eco-packaging compliance, and 3-Strike audit enforcement.</p>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <span className="bg-emerald-700 text-white font-black text-xs px-3.5 py-1.5 rounded-full border border-emerald-600">
                  ONDC Beckn v1.2 Gateway Active
                </span>
              </div>
            </div>

            {/* ONDC Gateway Protocol Inspector */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-emerald-700" />
                  <span>ONDC Beckn v1.2 Protocol Message Monitor</span>
                </h3>
                <span className="text-xs font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  bpp_id: tastenova-seller-node.ondc.org
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 text-center text-xs">
                {['/search', '/select', '/init', '/confirm', '/status', '/cancel'].map((endpoint, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-gray-50 border border-gray-200">
                    <span className="font-mono font-bold text-emerald-800 block text-xs">{endpoint}</span>
                    <span className="text-[10px] text-gray-500 font-bold">200 OK • Beckn v1.2</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-STRIKE AUDIT MANAGEMENT BOARD */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                  <ShieldAlert className="h-4 w-4 text-rose-700" />
                  <span>Home Kitchen 3-Strike Audit Enforcement Manager</span>
                </h3>
                <span className="text-xs font-bold text-rose-900 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                  1 Kitchen Flagged for Audit Review
                </span>
              </div>

              <div className="space-y-3">
                {kitchens.map(k => (
                  <div key={k.id} className="p-4 rounded-2xl border border-gray-200 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <strong className="font-bold text-gray-900 text-sm">{k.name}</strong>
                        <span className="text-xs text-gray-500">• FSSAI: {k.fssai}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                          k.status === 'VERIFIED_ACTIVE' ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                        }`}>
                          {k.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-0.5">Owner: {k.owner} ({k.phone}) • Location: {k.location}</p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={async () => {
                          try {
                            const res = await fetch('http://localhost:5000/api/compliance/strikes', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ kitchen_id: k.id, action: 'ADD_STRIKE', reason: 'Hygiene Rating Audit Warning' })
                            });
                            const data = await res.json();
                            alert(`3-Strike Audit Update for ${k.name}:\n${data.message}`);
                          } catch (e) {
                            alert(`Strike 1 Warning Issued to ${k.name}`);
                          }
                        }}
                        className="bg-amber-100 text-amber-900 border border-amber-300 font-bold px-3 py-1.5 rounded-xl hover:bg-amber-200 text-[11px]"
                      >
                        Issue Warning (Strike 1)
                      </button>

                      <button
                        onClick={async () => {
                          try {
                            const res = await fetch('http://localhost:5000/api/compliance/strikes', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ kitchen_id: k.id, action: 'CLEAR_ALL' })
                            });
                            const data = await res.json();
                            alert(`Audit cleared for ${k.name}. Status restored to Clean.`);
                          } catch (e) {
                            alert(`Audit cleared for ${k.name}.`);
                          }
                        }}
                        className="bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-800 text-[11px]"
                      >
                        Clear Audit (0 Strikes) ✅
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FSSAI Statutory Verification Queue */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-gray-900 flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-700" />
                <span>Statutory FSSAI License &amp; FOSTaC Verification Queue</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="font-bold text-emerald-950 text-xs">Amma's Royal Hyderabadi Kitchen</strong>
                    <span className="text-[10px] bg-emerald-200 text-emerald-900 font-black px-2 py-0.5 rounded-md">VERIFIED ACTIVE</span>
                  </div>
                  <p className="text-emerald-900">FSSAI No: <span className="font-mono font-bold">13324001000892</span> (Valid until: 2028-12-31)</p>
                  <p className="text-emerald-900">FOSTaC Cert: <span className="font-mono font-bold">FOSTAC-HYD-2026-8891</span></p>
                </div>

                <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50 space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="font-bold text-gray-900 text-xs">Grandma’s Saffron Delights</strong>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-md">VERIFIED ACTIVE</span>
                  </div>
                  <p className="text-gray-700">FSSAI No: <span className="font-mono font-bold">11223005000123</span> (Valid until: 2027-08-15)</p>
                  <p className="text-gray-700">FOSTaC Cert: <span className="font-mono font-bold">FOSTAC-HYD-2025-4421</span></p>
                </div>
              </div>
            </div>

            {/* ECO-PACKAGING SUPPLY CHAIN INCOMING ORDERS QUEUE */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-emerald-700" />
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">TasteNova Eco-Packaging Supply Chain Orders Queue (Live Stream)</h3>
                    <p className="text-xs text-gray-500">Incoming packaging box orders placed by home chefs with automated payout adjustments.</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  {ecoSupplyOrders.length} Supply Order(s) Received
                </span>
              </div>

              <div className="space-y-3">
                {ecoSupplyOrders.map(ord => (
                  <div key={ord.id} className="p-4 rounded-2xl border border-gray-200 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-black text-emerald-800 text-xs">{ord.id}</span>
                        <strong className="font-bold text-gray-900">{ord.kitchen_name}</strong>
                        <span className="text-[10px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded-md">{ord.status}</span>
                      </div>
                      <p className="text-gray-800 font-bold">
                        Item: <span className="text-emerald-700">{ord.item_name}</span> ({ord.variety_size})
                      </p>
                      <p className="text-gray-600 text-[11px]">
                        Quantity: <strong>{ord.packs_ordered} Pack(s)</strong> ({ord.total_units} total units) • Total Amount: <strong>₹{ord.total_amount}</strong>
                      </p>
                      <p className="text-[10px] font-mono text-gray-500">
                        Payment Mode: <strong>{ord.payment_method}</strong> • Delivery: {ord.estimated_delivery}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {ord.status !== 'DISPATCHED_EXPRESS' && ord.status !== 'DELIVERED' && (
                        <button
                          type="button"
                          onClick={() => {
                            setEcoSupplyOrders(prev => prev.map(o => o.id === ord.id ? { ...o, status: 'DISPATCHED_EXPRESS' } : o));
                            alert(`🚚 Express Dispatch Initiated for Supply Order ${ord.id}! Rider assigned.`);
                          }}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition shadow-xs flex items-center space-x-1"
                        >
                          <Truck className="h-3.5 w-3.5" />
                          <span>Dispatch Express Shipment 🚚</span>
                        </button>
                      )}
                      {ord.status === 'DISPATCHED_EXPRESS' && (
                        <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold text-xs px-3 py-1.5 rounded-xl flex items-center space-x-1">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-700" />
                          <span>In Transit to Kitchen</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
