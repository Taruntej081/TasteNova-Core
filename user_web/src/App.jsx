import React, { useState, useRef, useEffect } from 'react';
import { io } from 'socket.io-client';
import {
  Utensils,
  MapPin,
  Clock,
  ShoppingBag,
  CheckCircle,
  Search,
  ChevronDown,
  Star,
  Plus,
  Minus,
  Truck,
  ChefHat,
  Zap,
  Navigation,
  X,
  Edit3,
  Flame,
  RefreshCw,
  Heart,
  Sparkles,
  CreditCard,
  Compass,
  Calendar,
  Bookmark,
  User,
  Bell,
  Filter,
  ChevronLeft,
  ChevronRight,
  Phone,
  Tag,
  ChevronUp,
  FileText,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  LogOut,
  Home,
  Briefcase,
  AlertCircle,
  ArrowRight,
  Award,
  Sun,
  Moon,
  Check,
  Sliders,
  Info,
  RotateCcw,
  ZapOff,
  DollarSign,
  TrendingDown,
  ShieldAlert,
  PlayCircle,
  Wallet,
  MoreVertical,
  Gift,
  History,
  FileSpreadsheet,
  Globe,
  Share2,
  Trash2,
  ArrowLeft,
  Receipt,
  CheckCircle2,
  QrCode
} from 'lucide-react';

// Real-time WebSocket connection to TasteNova backend server
const socket = io('http://localhost:5000', { autoConnect: true });

export default function App() {
  // Order Mode: 'instant' (20-30 min delivery) or 'subscription' (Daily Meal Plans) - PERSISTED IN LOCALSTORAGE
  const [orderMode, setOrderMode] = useState(() => {
    try {
      return localStorage.getItem('tastenova_order_mode') || 'instant';
    } catch {
      return 'instant';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tastenova_order_mode', orderMode);
    } catch (err) {
      console.error('LocalStorage write error:', err);
    }
  }, [orderMode]);
  
  // Navigation Screens: 'home', 'kitchen_detail', 'search', 'cart', 'payment', 'tracker', 'order_history', 'support', 'profile', 'sub_dishes', 'saved_addresses', 'payment_modes', 'tastenova_wallet'
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedKitchenId, setSelectedKitchenId] = useState(null);

  // Subscription Builder State
  const [selectedBowlTier, setSelectedBowlTier] = useState('executive');
  const [selectedSubDuration, setSelectedSubDuration] = useState('weekly');
  const [selectedDeliverySlot, setSelectedDeliverySlot] = useState('both');
  const [selectedCalendarDateIndex, setSelectedCalendarDateIndex] = useState(0);
  const [subLunchAddress, setSubLunchAddress] = useState('Office • Cyber Towers, HITEC City, Hyd');
  const [subDinnerAddress, setSubDinnerAddress] = useState('Work • Dsl Plaza, Hafeezpet, Hyd');
  const [addressPickerModalSlot, setAddressPickerModalSlot] = useState(null); // 'lunch' | 'dinner' | null
  const [customAddressInput, setCustomAddressInput] = useState('');

  const [swapDishModal, setSwapDishModal] = useState(null);
  const [recipeInfoModal, setRecipeInfoModal] = useState(null);
  const [selectedDishModal, setSelectedDishModal] = useState(null);
  const [dishModalPortion, setDishModalPortion] = useState('regular');
  const [dishModalSpice, setDishModalSpice] = useState('Authentic 🌶️🌶️');
  const [modalAddons, setModalAddons] = useState([]);
  const [sampleMenuModal, setSampleMenuModal] = useState(false);
  const [addWalletModal, setAddWalletModal] = useState(false);
  const [kitchenTab, setKitchenTab] = useState('menu'); // 'menu' | 'about' | 'reviews'
  const [subIntroStep, setSubIntroStep] = useState(0); // 0, 1, 2 for Onboarding Showcase Cards
  const [showSubIntro, setShowSubIntro] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [sliderDragX, setSliderDragX] = useState(0); // For interactive slider drag knob
  const [subBuilderStep, setSubBuilderStep] = useState(1); // 1: Duration, 2: Bowl Tier, 3: Slots & Address, 4: Menu Swap, 5: Receipt Checkout

  // Wallet Add Balance State
  const [addWalletAmount, setAddWalletAmount] = useState(500);
  
  // Slot Addresses
  const [lunchAddressId, setLunchAddressId] = useState('addr2');
  const [dinnerAddressId, setDinnerAddressId] = useState('addr2');

  // Daily Add-ons Tracker State
  const [selectedAddons, setSelectedAddons] = useState({
    '0_lunch_bm': true,
    '1_lunch_des': true
  });

  // Scroll Refs
  const planSectionRef = useRef(null);
  const bowlTierRef = useRef(null);
  const categoryRowRef = useRef(null);

  // Master Dish Library for Swapping (8 Gourmet Bowls)
  const availableSwapDishes = [
    {
      id: 'sb1',
      name: 'Gongura Pappu Basmati Rice Bowl',
      surcharge: 0,
      calories: 480,
      protein: 22,
      carbs: 58,
      fat: 12,
      isVeg: true,
      chef: 'Master Chef Kausalya Devi',
      rating: '4.8 (320)',
      photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
      desc: 'Traditional Andhra Gongura Pappu slow-cooked with garlic & organic Guntur red chillies, served over long-grain basmati rice with homestyle ghee.'
    },
    {
      id: 'sb2',
      name: 'Paneer Butter Masala Phulka Bowl',
      surcharge: 0,
      calories: 520,
      protein: 28,
      carbs: 45,
      fat: 16,
      isVeg: true,
      chef: 'Master Chef Kausalya Devi',
      rating: '4.9 (410)',
      photo: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
      desc: 'Fresh artisan cottage cheese cubes simmered in hand-churned cashew butter tomato gravy, served with 4 whole wheat phulkas.'
    },
    {
      id: 'sb3',
      name: 'Paneer Tikka Protein Quinoa Bowl',
      surcharge: 20,
      calories: 510,
      protein: 34,
      carbs: 42,
      fat: 14,
      isVeg: true,
      chef: 'Chef Lakshmi Rao',
      rating: '4.95 (580)',
      photo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      desc: 'Char-grilled cottage cheese tikka tossed with organic tri-color quinoa, roasted bell peppers, microgreens & mint yogurt drizzle.'
    },
    {
      id: 'sb4',
      name: 'Dal Makhani Jeera Rice Bowl',
      surcharge: 0,
      calories: 460,
      protein: 24,
      carbs: 62,
      fat: 12,
      isVeg: true,
      chef: 'Master Chef Kausalya Devi',
      rating: '4.7 (290)',
      photo: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
      desc: 'Overnight 12-hour slow cooked black lentils enriched with white butter, served alongside cumin-scented basmati rice.'
    },
    {
      id: 'sb5',
      name: 'Amma Royal Claypot Dum Biryani Bowl',
      surcharge: 50,
      calories: 590,
      protein: 38,
      carbs: 54,
      fat: 18,
      isVeg: false,
      chef: 'Chef Lakshmi Rao',
      rating: '4.98 (1.2K)',
      photo: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      desc: 'Authentic Hyderabadi claypot dum biryani cooked over charcoal with Kashmiri saffron, aromatic basmati rice & farm-fresh chicken.'
    },
    {
      id: 'sb6',
      name: 'Telangana Natu Koli Curry Bowl',
      surcharge: 40,
      calories: 540,
      protein: 42,
      carbs: 48,
      fat: 16,
      isVeg: false,
      chef: 'Chef Ramesh Varma',
      rating: '4.9 (420)',
      photo: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      desc: 'Homestyle country chicken curry prepared with freshly ground black pepper & roasted coriander, served with warm jowar rotis.'
    },
    {
      id: 'sb7',
      name: 'Coastal Fish Curry Neer Dosa Bowl',
      surcharge: 45,
      calories: 490,
      protein: 36,
      carbs: 42,
      fat: 14,
      isVeg: false,
      chef: 'Chef Sujata Hegde',
      rating: '4.92 (380)',
      photo: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
      desc: 'Fresh sea bass cooked in tangy coconut tamarind gravy served with soft paper-thin rice neer dosas.'
    },
    {
      id: 'sb8',
      name: 'Keto Avocado Paneer Salad Bowl',
      surcharge: 30,
      calories: 380,
      protein: 28,
      carbs: 14,
      fat: 22,
      isVeg: true,
      chef: 'Chef Sita Varma',
      rating: '4.85 (310)',
      photo: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      desc: 'Hass avocado slices, grilled paneer cubes, pumpkin seeds, microgreens & extra virgin cold-pressed olive oil dressing.'
    }
  ];

  // 7-Day Interactive Calendar Dataset
  const [calendarSchedule, setCalendarSchedule] = useState([
    { dateStr: 'Mon, 11 Aug', dayLabel: 'Day 1', isPaused: false, lunchDish: availableSwapDishes[0], dinnerDish: availableSwapDishes[1] },
    { dateStr: 'Tue, 12 Aug', dayLabel: 'Day 2', isPaused: false, lunchDish: availableSwapDishes[2], dinnerDish: availableSwapDishes[3] },
    { dateStr: 'Wed, 13 Aug', dayLabel: 'Day 3', isPaused: false, lunchDish: availableSwapDishes[4], dinnerDish: availableSwapDishes[1] },
    { dateStr: 'Thu, 14 Aug', dayLabel: 'Day 4', isPaused: false, lunchDish: availableSwapDishes[5], dinnerDish: availableSwapDishes[6] },
    { dateStr: 'Fri, 15 Aug', dayLabel: 'Day 5', isPaused: false, lunchDish: availableSwapDishes[7], dinnerDish: availableSwapDishes[2] },
    { dateStr: 'Sat, 16 Aug', dayLabel: 'Day 6', isPaused: false, lunchDish: availableSwapDishes[1], dinnerDish: availableSwapDishes[4] },
    { dateStr: 'Sun, 17 Aug', dayLabel: 'Day 7', isPaused: false, lunchDish: availableSwapDishes[3], dinnerDish: availableSwapDishes[0] }
  ]);

  // Master Add-ons Pricing
  const addonPrices = {
    bm: { name: 'Fresh Majjiga Buttermilk', price: 25, icon: '🥛' },
    des: { name: 'Gulab Jamun Dessert (2 Pcs)', price: 35, icon: '🍯' },
    ph: { name: 'Extra Whole Wheat Phulkas (2 Pcs)', price: 20, icon: '🫓' }
  };

  // EXPANDED SAVED ADDRESSES DATASET
  const [savedAddresses, setSavedAddresses] = useState([
    { id: 'addr2', label: 'Work', title: 'Hitec City, Hyderabad', address: 'Dsl Plaza, Mathrusree Nagar, Hafeezpet, Miyapur, Hyderabad, Telangana 500049', distanceKm: 1.3, isSelected: true },
    { id: 'addr3', label: 'Other', title: 'Calvary Temple Road', address: 'Calvary Temple Road Sri Chaitanya College, Hafeezpet, Hyderabad, Telangana 500049', distanceKm: 2.0, isSelected: false },
    { id: 'addr4', label: 'Ram', title: 'Guttala Begumpet, Madhapur', address: 'Sri Siddivinayaka Mens Hostel, 203, Rd Number 36, Guttala_begumpet, Madhapur, Hyderabad', distanceKm: 8.0, isSelected: false }
  ]);

  // User State with Live Balance & Real-World Preferences
  const [userUser, setUserUser] = useState({
    name: 'Ananya Kumar',
    phone: '+91 98765 43210',
    email: 'ananya.k@tastenova.com',
    dietPreference: '🍃 100% Pure Veg',
    spiceLevel: '🌶️🌶️ Medium Homestyle',
    whatsappAlerts: true,
    autoApplyCoupons: true,
    isGoldMember: true,
    walletBalance: 420
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormName, setEditFormName] = useState('Ananya Kumar');
  const [editFormPhone, setEditFormPhone] = useState('+91 98765 43210');
  const [editFormEmail, setEditFormEmail] = useState('ananya.k@tastenova.com');
  const [editFormDiet, setEditFormDiet] = useState('🍃 100% Pure Veg');
  const [editFormSpice, setEditFormSpice] = useState('🌶️🌶️ Medium Homestyle');

  // Wallet Transactions History
  const [walletTransactions, setWalletTransactions] = useState([
    { id: 'tx1', type: 'credit', title: 'Paused Delivery Refund', date: '10 Aug, 2:15 PM', amount: 199 },
    { id: 'tx2', type: 'debit', title: 'Paid for Order #TN-98214', date: '09 Aug, 1:20 PM', amount: 220 },
    { id: 'tx3', type: 'credit', title: 'Added to TasteNova Wallet', date: '05 Aug, 11:00 AM', amount: 500 }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [searchVegFilter, setSearchVegFilter] = useState('all');
  const [searchRatingFilter, setSearchRatingFilter] = useState('all');
  const [homeCategoryFilter, setHomeCategoryFilter] = useState('all');
  const [toastMessage, setToastMessage] = useState(null);

  // CATEGORY 2 FEATURE #6: GMAIL / GOOGLE LOGIN & MANDATORY PHONE ENTRY
  const [isLoggedIn, setIsLoggedInState] = useState(() => {
    const saved = localStorage.getItem('tastenova_user_isLoggedIn');
    return saved !== null ? saved === 'true' : true; // Persist session across page refreshes
  });

  const setIsLoggedIn = (val) => {
    localStorage.setItem('tastenova_user_isLoggedIn', val ? 'true' : 'false');
    setIsLoggedInState(val);
  };
  const [showAuthModal, setShowAuthModal] = useState(true);
  const [showGoogleChooserModal, setShowGoogleChooserModal] = useState(false);
  const [authFormPhone, setAuthFormPhone] = useState('+91 98765 43210');
  const [authDeliveryArea, setAuthDeliveryArea] = useState('Miyapur, Hyderabad');
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'signup'
  const [authMethod, setAuthMethod] = useState('phone'); // 'phone' | 'email'
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('4829');
  const [emailInput, setEmailInput] = useState('rahul.m@gmail.com');
  const [passwordInput, setPasswordInput] = useState('••••••••');
  const [authHeroSlideIdx, setAuthHeroSlideIdx] = useState(0);

  const authHeroSlides = [
    { url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80', title: 'Claypot Dum Biryani', sub: 'Charcoal slow-cooked with Kashmiri saffron' },
    { url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80', title: 'Executive Andhra Thali', sub: 'Homestyle Gongura Pappu & Ghee Phulkas' },
    { url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80', title: 'Woodfired Sourdough Pizza', sub: 'San Marzano tomatoes & fresh Mozzarella' },
    { url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80', title: 'Artisanal Cheeseburger', sub: 'Double melted cheddar & secret house sauce' },
    { url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80', title: 'Belgium Dark Chocolate Cake', sub: '70% Cocoa layered pastry by master baker' }
  ];

  // INSTANT HOME DYNAMIC HERO BANNER ROTATIONAL SLIDES
  const [homeHeroSlideIdx, setHomeHeroSlideIdx] = useState(0);

  const homeHeroSlides = [
    {
      id: 'h1',
      badge: 'Fresh 20-Min Delivery',
      title: 'Order Online Delivery Restaurants Near Me',
      subtitle: 'Fresh 100% home-cooked meals prepared by verified master chefs near Miyapur',
      tag: '⚡ 20 MINS',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'Explore Menu ➔',
      gradient: 'from-[#0F172A]/90 via-[#0F172A]/60 to-transparent'
    },
    {
      id: 'h2',
      badge: '🔥 FLAT 50% OFF',
      title: 'Authentic Hyderabadi Dum Biryanis & Thalis',
      subtitle: 'Use code TASTE50 to claim 50% discount on your first 3 master chef orders',
      tag: '🎉 SAVE 50%',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'Claim 50% Off ➔',
      gradient: 'from-[#7C2D12]/90 via-[#9A3412]/60 to-transparent'
    },
    {
      id: 'h3',
      badge: 'ONDC Network Direct',
      title: 'Zero Commission, Direct Master Chef Price',
      subtitle: 'Support local regional kitchens directly with 100% transparent pricing',
      tag: '🛡️ VERIFIED',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'Explore Kitchens ➔',
      gradient: 'from-[#065F46]/90 via-[#047857]/60 to-transparent'
    },
    {
      id: 'h4',
      badge: '🥗 Artisanal Daily Subscriptions',
      title: 'Healthy Homestyle Monthly & Weekly Meal Plans',
      subtitle: '3-course nutrition bowls tailored to your schedule with free dish swaps',
      tag: '📅 SUBSCRIPTION',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
      ctaText: 'View Subscription Plans ➔',
      gradient: 'from-[#1E1B4B]/90 via-[#312E81]/60 to-transparent'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setAuthHeroSlideIdx((prev) => (prev + 1) % authHeroSlides.length);
      setHomeHeroSlideIdx((prev) => (prev + 1) % homeHeroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // CATEGORY 2 FEATURE #7: DYNAMIC PAYMENT GATEWAY (UPI QR CODE, REDIRECT INTENTS, CARDS & EMI)
  const [showPaymentGatewayModal, setShowPaymentGatewayModal] = useState(false);
  const [activePaymentTab, setActivePaymentTab] = useState('qr'); // 'qr' | 'apps' | 'cards' | 'wallet'
  const [selectedBankCard, setSelectedBankCard] = useState('hdfc');
  const [selectedEmiTenure, setSelectedEmiTenure] = useState('3m');

  // CATEGORY 2 FEATURE #9: WEB PUSH NOTIFICATIONS
  const [hasNotifPermission, setHasNotifPermission] = useState(false);

  // AUTO SCROLL TO TOP ON SCREEN / KITCHEN NAVIGATION
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedKitchenId, activeScreen]);

  const sendWebNotification = (title, body) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=120&q=80'
        });
      } catch (e) {
        console.log('Push notification error', e);
      }
    }
  };

  // Payment & Checkout States
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('gpay');
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [deliveryInstructions, setDeliveryInstructions] = useState('');

  // Interactive Address Modal States
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('Home');
  const [newAddrFlatNo, setNewAddrFlatNo] = useState('');
  const [newAddrBuilding, setNewAddrBuilding] = useState('');
  const [newAddrLandmark, setNewAddrLandmark] = useState('');
  const [isGeolocating, setIsGeolocating] = useState(false);

  // Subscription Checkout Modal State
  const [showSubCheckoutModal, setShowSubCheckoutModal] = useState(false);

  // Dynamic Orders History Dataset
  const [ordersHistory, setOrdersHistory] = useState([
    {
      id: 'TN-98214',
      kitchenId: 'k1',
      kitchenName: 'Simhadri Home Kitchen',
      dateStr: 'Today, 1:15 PM',
      status: 'In Transit 🚚',
      items: [
        { name: 'Special Executive Andhra Thali', qty: 2, price: 220, photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80' }
      ],
      total: 477,
      paymentMethod: 'UPI (Google Pay)',
      deliveryAddress: 'Work · Hitec City, Hyderabad',
      canRate: true,
      rating: 5
    },
    {
      id: 'TN-84102',
      kitchenId: 'k4',
      kitchenName: 'Telangana Spice Kitchen',
      dateStr: 'Yesterday, 8:30 PM',
      status: 'Delivered ✅',
      items: [
        { name: 'Grand Royal North Indian Thali', qty: 1, price: 250, photo: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&q=80' },
        { name: 'Amritsari Stuffed Aloo Paratha', qty: 2, price: 150, photo: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80' }
      ],
      total: 582,
      paymentMethod: 'TasteNova Wallet',
      deliveryAddress: 'Work · Hitec City, Hyderabad',
      canRate: true,
      rating: 5
    }
  ]);

  // Order History Tab & Rating States
  const [historyActiveTab, setHistoryActiveTab] = useState('past');
  const [ratingModalOrder, setRatingModalOrder] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  // Live Order Tracker Countdown & Stepper State (Step 1: Confirmed, 2: Cooking, 3: Out for Delivery, 4: Delivered)
  const [trackerStep, setTrackerStep] = useState(2);
  const [trackerEtaSeconds, setTrackerEtaSeconds] = useState(1320); // 22:00 mins

  const handleSaveProfileDetails = (e) => {
    if (e) e.preventDefault();
    setUserUser({
      ...userUser,
      name: editFormName,
      phone: editFormPhone,
      email: editFormEmail
    });
    setIsEditingProfile(false);
    triggerToast('Profile details updated successfully!');
  };

  const selectedAddress = (savedAddresses && savedAddresses.find(a => a.isSelected)) || savedAddresses[0] || { title: 'Miyapur, Hyderabad', distanceKm: 2.4 };

  // Cart State
  const [cart, setCart] = useState([
    {
      id: 'd1',
      name: 'Special Executive Andhra Thali',
      price: 220,
      qty: 2,
      kitchenId: 'k1',
      kitchenName: 'Simhadri Home Kitchen',
      isVeg: true,
      photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
    }
  ]);

  const [cartConflictModal, setCartConflictModal] = useState(null);

  // Active Order State
  const [activeOrder, setActiveOrder] = useState({
    orderId: 'TN-98214',
    kitchenName: 'Simhadri Home Kitchen',
    status: 'cooking',
    etaMins: 22,
    placedTime: '1:15 PM',
    items: ['Special Executive Andhra Thali (x2)'],
    total: 440,
    riderName: 'Ramesh Kumar 🛵',
    riderPhone: '+91 98765 43210'
  });

  // CATEGORY 2 FEATURE #8 & #10: WEBSOCKET REALTIME ORDER STATUS SYNCHRONIZATION
  useEffect(() => {
    socket.on('connect', () => {
      console.log('⚡ Connected to TasteNova WebSocket Server!');
    });

    socket.on('order_status_changed', (data) => {
      console.log('📡 Realtime Order Status Changed Event Received:', data);
      if (data && (data.order_id === activeOrder.orderId || data.new_status)) {
        const nextStep = data.step || (data.new_status === 'cooking' ? 2 : data.new_status === 'on_way' || data.new_status === 'out_for_delivery' ? 3 : 4);
        setTrackerStep(nextStep);
        if (data.etaMins) setTrackerEtaSeconds(data.etaMins * 60);

        const statusMsg = data.message || `Order status updated to ${data.new_status || data.status}!`;
        setToastMessage(`🔔 ${statusMsg}`);
        setTimeout(() => setToastMessage(null), 4000);
        sendWebNotification('🥗 TasteNova Order Update', statusMsg);
      }
    });
  }, []);





  const categories = [
    { id: 'c1', name: 'Biryani', image: '/assets/categories/biryani.png' },
    { id: 'c2', name: 'South Indian', image: '/assets/categories/south_indian.png' },
    { id: 'c3', name: 'North Indian', image: '/assets/categories/north_indian.png' },
    { id: 'c4', name: 'Desserts', image: '/assets/categories/desserts.png' },
    { id: 'c5', name: 'Cakes', image: '/assets/categories/cakes.png' },
    { id: 'c6', name: 'Chinese', image: '/assets/categories/chinese.png' },
    { id: 'c7', name: 'Pizzas', image: '/assets/categories/pizzas.png' },
    { id: 'c8', name: 'Burgers', image: '/assets/categories/burgers.png' },
    { id: 'c9', name: 'Dosa', image: '/assets/categories/dosa.png' },
    { id: 'c10', name: 'Thalis', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&q=80' },
    { id: 'c11', name: 'Wraps & Rolls', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80' },
    { id: 'c12', name: 'Kebabs & Tikka', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80' },
    { id: 'c13', name: 'Momos & Dimsum', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=500&q=80' },
    { id: 'c14', name: 'Italian Pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80' },
    { id: 'c15', name: 'Ice Creams', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=500&q=80' },
    { id: 'c16', name: 'Keto & Salads', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80' },
    { id: 'c17', name: 'Parathas', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80' },
    { id: 'c18', name: 'Seafood', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80' },
    { id: 'c19', name: 'Smoothies', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80' },
    { id: 'c20', name: 'Chaats & Snacks', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80' }
  ];

  // 10 Verified Master Home Kitchens Dataset (35+ Authentic Dishes across 20 Categories)
  const kitchens = [
    {
      id: 'k1',
      name: 'Simhadri Home Kitchen',
      chef: 'Master Chef Kausalya Devi',
      rating: '4.8',
      ratingsCount: '1.2K+ ratings',
      priceForTwo: '₹350 for two',
      prepSla: '25-30 mins',
      distanceKm: 2.4,
      fssaiLic: '23624001000981',
      specialty: 'Authentic Telugu Home Food • Thalis • South Indian',
      location: 'Miyapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd1',
          name: 'Special Executive Andhra Thali',
          price: 220,
          isVeg: true,
          isBestseller: true,
          rating: '4.8 (240)',
          category: 'Thalis',
          description: 'Authentic 3-course homestyle thali served with phulkas, basmati rice, gongura pappu, sambar, fry, majjiga & sweet.',
          photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd2',
          name: 'Ghee Podi Masala Dosa',
          price: 140,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (310)',
          category: 'Dosa',
          description: 'Crispy golden crepe smeared with hand-ground spicy podi & organic A2 cow ghee, served with coconut chutney.',
          photo: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd3',
          name: 'Homestyle Gongura Pappu Rice Bowl',
          price: 160,
          isVeg: true,
          isBestseller: false,
          rating: '4.75 (190)',
          category: 'South Indian',
          description: 'Tangy sorrel leaves cooked with yellow lentils & red chillies over fragrant basmati rice.',
          photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k2',
      name: "Amma's Handi Claypot Kitchen",
      chef: 'Master Chef Lakshmi Rao',
      rating: '4.9',
      ratingsCount: '2.4K+ ratings',
      priceForTwo: '₹400 for two',
      prepSla: '20-25 mins',
      distanceKm: 3.8,
      fssaiLic: '23624001000762',
      specialty: 'Claypot Dum Biryani & Kebabs',
      location: 'Kukatpally, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd4',
          name: 'Amma Royal Claypot Dum Biryani',
          price: 280,
          isVeg: false,
          isBestseller: true,
          rating: '4.95 (410)',
          category: 'Biryani',
          description: 'Slow cooked over charcoal in earthenware claypot with long grain basmati rice.',
          photo: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd5',
          name: 'Charcoal Smoked Chicken Tikka Kebab',
          price: 240,
          isVeg: false,
          isBestseller: true,
          rating: '4.9 (180)',
          category: 'Kebabs & Tikka',
          description: 'Juicy chicken thigh chunks marinated overnight in hung yogurt & Kashmiri spices.',
          photo: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd12',
          name: 'Chicken Kathi Cheese Roll Wrap',
          price: 180,
          isVeg: false,
          isBestseller: true,
          rating: '4.8 (290)',
          category: 'Wraps & Rolls',
          description: 'Flaky paratha wrap stuffed with spiced chicken, onions, mint chutney & melted cheese.',
          photo: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k3',
      name: "Sita's Sweets & Bakes",
      chef: 'Chef Sita Varma',
      rating: '4.95',
      ratingsCount: '890+ ratings',
      priceForTwo: '₹250 for two',
      prepSla: '15-20 mins',
      distanceKm: 1.8,
      fssaiLic: '23624001000411',
      specialty: 'Artisanal Cakes, Desserts & Ice Creams',
      location: 'Hafeezpet, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd6',
          name: 'Belgium Dark Chocolate Pastry',
          price: 160,
          isVeg: true,
          isBestseller: true,
          rating: '4.95 (520)',
          category: 'Cakes',
          description: 'Rich 70% Belgium dark chocolate ganache layered cake.',
          photo: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd7',
          name: 'Hand-Churned Mango Ice Cream Tub',
          price: 199,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (410)',
          category: 'Ice Creams',
          description: 'Pure Alphonso mango pulp churned with whole buffalo milk & fresh cream.',
          photo: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd13',
          name: 'Warm Shahi Gulab Jamun (2 Pcs)',
          price: 90,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (610)',
          category: 'Desserts',
          description: 'Soft khoya dumplings fried in pure ghee & soaked in saffron cardamom syrup.',
          photo: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k4',
      name: 'Telangana Spice Kitchen',
      chef: 'Chef Ramesh Varma',
      rating: '4.85',
      ratingsCount: '1.1K+ ratings',
      priceForTwo: '₹380 for two',
      prepSla: '20-25 mins',
      distanceKm: 2.8,
      fssaiLic: '23624001000320',
      specialty: 'North Indian • Parathas • Thalis',
      location: 'Miyapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd14',
          name: 'Paneer Butter Masala & 4 Phulkas',
          price: 180,
          isVeg: true,
          isBestseller: true,
          rating: '4.85 (310)',
          category: 'North Indian',
          description: 'Fresh cottage cheese cubes in rich cashew tomato gravy served with 4 whole wheat phulkas.',
          photo: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd15',
          name: 'Amritsari Stuffed Aloo Paratha (2 Pcs)',
          price: 150,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (420)',
          category: 'Parathas',
          description: 'Whole wheat parathas stuffed with spiced potatoes, served with white butter & pickles.',
          photo: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd16',
          name: 'Grand Royal North Indian Thali',
          price: 250,
          isVeg: true,
          isBestseller: true,
          rating: '4.88 (280)',
          category: 'Thalis',
          description: 'Paneer butter masala, dal makhani, jeera rice, 3 butter phulkas, raita & gulab jamun.',
          photo: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k8',
      name: 'Coastal Karavalli Seafood',
      chef: 'Master Chef Sujata Hegde',
      rating: '4.92',
      ratingsCount: '1.8K+ ratings',
      priceForTwo: '₹500 for two',
      prepSla: '25-30 mins',
      distanceKm: 4.2,
      fssaiLic: '23624001000892',
      specialty: 'Fresh Coastal Seafood & Fish Curries',
      location: 'Madhapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd8',
          name: 'Mangalore Fresh Sea Bass Fish Curry',
          price: 360,
          isVeg: false,
          isBestseller: true,
          rating: '4.95 (620)',
          category: 'Seafood',
          description: 'Catch-of-the-day sea bass cooked in freshly squeezed coconut milk, Byadgi chillies & kokum.',
          photo: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd9',
          name: 'Tandoori Butter Garlic Tiger Prawns',
          price: 420,
          isVeg: false,
          isBestseller: true,
          rating: '4.9 (480)',
          category: 'Seafood',
          description: 'Jumbo tiger prawns marinated in butter garlic green herbs & char-grilled.',
          photo: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd17',
          name: 'Golden Rava Fried King Fish Slice',
          price: 340,
          isVeg: false,
          isBestseller: true,
          rating: '4.92 (380)',
          category: 'Seafood',
          description: 'Fresh king fish coated in spicy semolina crust & pan fried to perfection.',
          photo: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k12',
      name: 'Dim Sum & Wok Asian House',
      chef: 'Master Chef Chen Wu',
      rating: '4.88',
      ratingsCount: '1.4K+ ratings',
      priceForTwo: '₹450 for two',
      prepSla: '20-25 mins',
      distanceKm: 3.5,
      fssaiLic: '23624001000552',
      specialty: 'Steamed Momos, Wok Noodles & Pasta',
      location: 'Hitec City, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd10',
          name: 'Steamed Crystal Chicken Momos (8 Pcs)',
          price: 190,
          isVeg: false,
          isBestseller: true,
          rating: '4.9 (820)',
          category: 'Momos & Dimsum',
          description: 'Paper-thin translucent dumplings stuffed with minced chicken, spring onions & sesame chili oil.',
          photo: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd11',
          name: 'Creamy Fettuccine Alfredo Pasta',
          price: 260,
          isVeg: true,
          isBestseller: true,
          rating: '4.85 (390)',
          category: 'Italian Pasta',
          description: 'Artisanal fettuccine tossed in rich Parmesan cheese & white garlic butter cream sauce.',
          photo: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd18',
          name: 'Schezwan Veg Hakka Noodles',
          price: 180,
          isVeg: true,
          isBestseller: true,
          rating: '4.8 (510)',
          category: 'Chinese',
          description: 'Wok-tossed noodles with bell peppers, cabbage & spicy Schezwan garlic sauce.',
          photo: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k7',
      name: 'The Protein Bowl Co. & Salads',
      chef: 'Chef Ananya Reddy',
      rating: '4.94',
      ratingsCount: '1.6K+ ratings',
      priceForTwo: '₹400 for two',
      prepSla: '15-20 mins',
      distanceKm: 1.5,
      fssaiLic: '23624001000671',
      specialty: 'Keto Bowls, Salads & Smoothies',
      location: 'Kondapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd19',
          name: 'Keto Avocado Paneer Salad Bowl',
          price: 230,
          isVeg: true,
          isBestseller: true,
          rating: '4.95 (410)',
          category: 'Keto & Salads',
          description: 'Hass avocado, grilled paneer cubes, pumpkin seeds & extra virgin olive oil dressing.',
          photo: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd20',
          name: 'Fresh Strawberry Blueberry Smoothie',
          price: 160,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (680)',
          category: 'Smoothies',
          description: 'Blended organic strawberries, wild blueberries, Greek yogurt & chia seeds.',
          photo: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k9',
      name: 'Over-The-Fire Pizza & Burger Lab',
      chef: 'Chef David Miller',
      rating: '4.86',
      ratingsCount: '2.1K+ ratings',
      priceForTwo: '₹450 for two',
      prepSla: '20-25 mins',
      distanceKm: 2.9,
      fssaiLic: '23624001000912',
      specialty: 'Woodfired Pizzas & Artisanal Burgers',
      location: 'Madhapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd21',
          name: 'Woodfired Margherita Cheese Pizza',
          price: 290,
          isVeg: true,
          isBestseller: true,
          rating: '4.9 (920)',
          category: 'Pizzas',
          description: 'Hand-tossed sourdough pizza topped with San Marzano tomato sauce & fresh mozzarella.',
          photo: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
        },
        {
          id: 'd22',
          name: 'Double Cheese Crisp Chicken Burger',
          price: 220,
          isVeg: false,
          isBestseller: true,
          rating: '4.85 (740)',
          category: 'Burgers',
          description: 'Crispy fried chicken patty topped with melted Cheddar cheese & secret house sauce.',
          photo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80'
        }
      ]
    },
    {
      id: 'k10',
      name: "Grandma's Heritage Chaat Rasoi",
      chef: 'Chef Shanti Devi',
      rating: '4.91',
      ratingsCount: '1.5K+ ratings',
      priceForTwo: '₹200 for two',
      prepSla: '15-20 mins',
      distanceKm: 1.2,
      fssaiLic: '23624001000109',
      specialty: 'Authentic Street Chaats & Crispy Samosas',
      location: 'Miyapur, Hyderabad',
      bannerPhoto: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
      dishes: [
        {
          id: 'd23',
          name: 'Hot Samosa Chaat with Mint Chutney',
          price: 110,
          isVeg: true,
          isBestseller: true,
          rating: '4.95 (840)',
          category: 'Chaats & Snacks',
          description: 'Crispy potato samosas crushed & topped with spicy chole, sweet yogurt & tamarind chutney.',
          photo: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80'
        }
      ]
    }
  ];

  // Bowl Tiers Pricing & Specs
  const bowlTiers = {
    standard: { id: 'standard', name: 'Standard Homestyle', price: 149, protein: '~25g protein • Complete 3-Course Box', tag: 'Veg & Non-Veg' },
    executive: { id: 'executive', name: 'Executive Gourmet', price: 199, protein: '~35g protein • Complete 3-Course Box', tag: 'Veg & Non-Veg' },
    gourmet: { id: 'gourmet', name: 'Gourmet High-Protein', price: 249, protein: '~45g protein • Complete 3-Course Box', tag: 'Veg & Non-Veg' }
  };

  const subDurations = {
    trial: { id: 'trial', name: 'Trial', days: 4, bowlLimit: 8, discountPct: 0, freeDelivery: true, desc: '4 days · up to 8 bowls. free delivery.' },
    weekly: { id: 'weekly', name: 'Weekly', days: 6, bowlLimit: 12, discountPct: 5, pauseDays: 3, desc: '6 days · up to 12 bowls. 5% Instant Savings.' },
    monthly: { id: 'monthly', name: 'Monthly', days: 25, bowlLimit: 50, discountPct: 15, pauseDays: 12, isBestValue: true, desc: '25 days · up to 50 bowls. 15% Max Savings.' }
  };

  const currentKitchen = selectedKitchenId ? (kitchens.find(k => k.id === selectedKitchenId) || kitchens[0]) : kitchens[0];
  const currentTierObj = bowlTiers[selectedBowlTier] || bowlTiers.executive || bowlTiers.regular || { id: 'exec', name: 'Executive Bowl', price: 199 };
  const currentDurationObj = subDurations[selectedSubDuration] || subDurations.weekly || { id: 'w', days: 6, discountPct: 5 };
  const numSlots = selectedDeliverySlot === 'both' ? 2 : 1;
  const totalMealSlotsCount = currentDurationObj.days * numSlots;

  // DYNAMIC PRICING CALCULATIONS
  const baseBowlsCost = totalMealSlotsCount * currentTierObj.price;
  
  let activeSurchargesTotal = 0;
  calendarSchedule.slice(0, currentDurationObj.days).forEach((day) => {
    if (day && !day.isPaused) {
      if ((selectedDeliverySlot === 'lunch' || selectedDeliverySlot === 'both') && day.lunchDish) {
        activeSurchargesTotal += (day.lunchDish.surcharge || 0);
      }
      if ((selectedDeliverySlot === 'dinner' || selectedDeliverySlot === 'both') && day.dinnerDish) {
        activeSurchargesTotal += (day.dinnerDish.surcharge || 0);
      }
    }
  });

  let activeAddonsTotal = 0;
  Object.keys(selectedAddons).forEach(key => {
    if (selectedAddons[key]) {
      const parts = key.split('_');
      const addonType = parts[2];
      if (addonPrices[addonType]) activeAddonsTotal += addonPrices[addonType].price;
    }
  });

  const grossSubtotal = baseBowlsCost + activeSurchargesTotal + activeAddonsTotal;
  const volumeDiscountAmount = Math.round((grossSubtotal * currentDurationObj.discountPct) / 100);
  const afterVolumeDiscount = grossSubtotal - volumeDiscountAmount;
  const goldDiscountAmount = userUser.isGoldMember ? Math.round(afterVolumeDiscount * 0.10) : 0;
  const deliveryTotalCost = currentDurationObj.freeDelivery ? 0 : (currentDurationObj.days * numSlots * 20);

  const dynamicSubGrandTotal = grossSubtotal - volumeDiscountAmount - goldDiscountAmount + deliveryTotalCost;
  const currentScheduledDay = calendarSchedule[selectedCalendarDateIndex] || calendarSchedule[0];

  const itemSubtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const platformFee = cart.length > 0 ? 12 : 0;
  const packagingFee = cart.length > 0 ? 20 : 0;
  const distanceVal = selectedAddress?.distanceKm || 2.4;
  const deliveryFee = cart.length > 0 ? (distanceVal <= 3 ? 25 : Math.round(25 + (distanceVal - 3) * 8)) : 0;
  const instantGrandTotal = itemSubtotal + platformFee + packagingFee + deliveryFee;
  const payableAmount = Math.max(0, instantGrandTotal - (appliedCoupon ? appliedCoupon.discount : 0));

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // BACK HEADER NAVIGATION COMPONENT FOR SUB-SCREENS
  const renderSubHeader = (title, subtitle, backToScreen = 'home') => (
    <div className="bg-white border-b border-[#E2E8F0] sticky top-0 z-40 px-4 md:px-8 py-3 flex items-center justify-between shadow-xs">
      <div className="flex items-center space-x-3">
        <button
          onClick={() => {
            if (activeScreen === 'payment') setActiveScreen('cart');
            else if (selectedKitchenId) setSelectedKitchenId(null);
            else setActiveScreen(backToScreen);
          }}
          className="p-2 rounded-xl bg-[#F1F5F9] hover:bg-[#DCFCE7] text-[#0F172A] hover:text-[#16A34A] transition cursor-pointer flex items-center space-x-1.5 font-extrabold text-xs"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden xs:inline">Back</span>
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-black text-[#0F172A] leading-tight">{title}</h1>
          {subtitle && <p className="text-[10px] text-[#64748B] font-semibold">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {cart.length > 0 && activeScreen !== 'cart' && (
          <button
            onClick={() => setActiveScreen('cart')}
            className="px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#16A34A] border border-[#16A34A]/30 text-xs font-black flex items-center space-x-1.5 cursor-pointer hover:bg-[#16A34A] hover:text-white transition"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Cart ({cart.reduce((a, b) => a + b.qty, 0)})</span>
          </button>
        )}
      </div>
    </div>
  );

  const handleSelectAddress = (addrObj) => {
    setSavedAddresses(savedAddresses.map(a => ({ ...a, isSelected: a.id === addrObj.id })));
    triggerToast(`Location set to "${addrObj.label}: ${addrObj.title}"!`);
  };

  const handleUseCurrentLocation = () => {
    setIsGeolocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lng = position.coords.longitude.toFixed(4);
          const newGpsAddr = {
            id: `gps_${Date.now()}`,
            label: 'GPS Location',
            title: `Miyapur Main Rd (${lat}, ${lng})`,
            address: `Live GPS Position (${lat}, ${lng}), Miyapur Main Road, Miyapur, Hyderabad, 500049`,
            distanceKm: 0.8,
            isSelected: true
          };
          setSavedAddresses([newGpsAddr, ...savedAddresses.map(a => ({ ...a, isSelected: false }))]);
          setIsGeolocating(false);
          triggerToast('📍 GPS Location detected & set as delivery address!');
        },
        () => {
          setIsGeolocating(false);
          const fallbackGps = {
            id: `gps_fb_${Date.now()}`,
            label: 'Live Location',
            title: 'Miyapur Metro Station, Hyderabad',
            address: 'Platform Road, Miyapur Metro Station Complex, Hyderabad, Telangana 500049',
            distanceKm: 0.9,
            isSelected: true
          };
          setSavedAddresses([fallbackGps, ...savedAddresses.map(a => ({ ...a, isSelected: false }))]);
          triggerToast('📍 GPS location set to Miyapur Metro Complex!');
        },
        { timeout: 4000 }
      );
    } else {
      setIsGeolocating(false);
      triggerToast('Geolocation not supported on browser. Using Miyapur address.');
    }
  };

  const handleAddAddressSubmit = (e) => {
    if (e) e.preventDefault();
    if (!newAddrFlatNo || !newAddrBuilding) {
      triggerToast('Please enter your flat number and building name.');
      return;
    }
    const createdAddr = {
      id: `addr_${Date.now()}`,
      label: newAddrLabel,
      title: `${newAddrBuilding}, Miyapur`,
      address: `${newAddrFlatNo}, ${newAddrBuilding}, ${newAddrLandmark ? `Near ${newAddrLandmark}, ` : ''}Miyapur, Hyderabad, 500049`,
      distanceKm: (0.9 + Math.random() * 2).toFixed(1),
      isSelected: true
    };
    setSavedAddresses([createdAddr, ...savedAddresses.map(a => ({ ...a, isSelected: false }))]);
    setShowAddAddressModal(false);
    setNewAddrFlatNo('');
    setNewAddrBuilding('');
    setNewAddrLandmark('');
    triggerToast(`New ${newAddrLabel} address saved successfully!`);
  };

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponCodeInput).trim().toUpperCase();
    if (code === 'TASTE50') {
      setAppliedCoupon({ code: 'TASTE50', discount: 50 });
      triggerToast('🎉 Coupon TASTE50 Applied! ₹50 OFF');
    } else if (code === 'GOLD10') {
      const disc = Math.round(itemSubtotal * 0.10);
      setAppliedCoupon({ code: 'GOLD10', discount: disc });
      triggerToast(`🎉 Gold Coupon GOLD10 Applied! ₹${disc} OFF`);
    } else {
      triggerToast('Invalid coupon code. Try TASTE50 or GOLD10!');
    }
    setCouponCodeInput('');
  };

  const handleGoogleAccountSelect = (googleUser) => {
    setUserUser({
      ...userUser,
      name: googleUser.name,
      email: googleUser.email,
      phone: authFormPhone || userUser.phone
    });
    setShowGoogleChooserModal(false);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    triggerToast(`Welcome ${googleUser.name}! Signed in via Google (${googleUser.email}).`);
    sendWebNotification('👋 Google Sign-In Successful', `Logged in as ${googleUser.email}`);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      triggerToast('Your cart is empty!');
      return;
    }
    const newOrderId = `TN-${Math.floor(100000 + Math.random() * 900000)}`;
    const discountVal = appliedCoupon ? appliedCoupon.discount : 0;
    const finalAmount = Math.max(0, instantGrandTotal - discountVal);

    if (selectedPaymentMethod === 'wallet') {
      if (userUser.walletBalance < finalAmount) {
        triggerToast('Insufficient TasteNova Wallet balance! Please add money or choose UPI.');
        return;
      }
      setUserUser({ ...userUser, walletBalance: userUser.walletBalance - finalAmount });
      setWalletTransactions([
        { id: `tx_${Date.now()}`, type: 'debit', title: `Paid for Order #${newOrderId}`, date: 'Just now', amount: finalAmount },
        ...walletTransactions
      ]);
    }

    const kitchenNameVal = cart[0].kitchenName || 'Gourmet Master Kitchen';
    const newOrderObj = {
      id: newOrderId,
      kitchenId: cart[0].kitchenId,
      kitchenName: kitchenNameVal,
      dateStr: 'Just now',
      status: 'Cooking in Kitchen 👨‍🍳',
      items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price, photo: i.photo })),
      total: finalAmount,
      paymentMethod: selectedPaymentMethod === 'wallet' ? 'TasteNova Wallet' : selectedPaymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI Instant',
      deliveryAddress: `${selectedAddress.label} · ${selectedAddress.title}`,
      canRate: true,
      rating: 0
    };

    setOrdersHistory([newOrderObj, ...ordersHistory]);
    setActiveOrder({
      orderId: newOrderId,
      kitchenName: kitchenNameVal,
      status: 'cooking',
      etaMins: 22,
      placedTime: 'Just now',
      items: cart.map(i => `${i.name} (x${i.qty})`),
      total: finalAmount,
      riderName: 'Ramesh Kumar 🛵',
      riderPhone: '+91 98765 43210'
    });

    // Emits real-time websocket event to backend & kitchen dashboard (#8 & #10)
    socket.emit('place_new_order', newOrderObj);
    sendWebNotification('🎉 Order Placed Successfully!', `Order #${newOrderId} sent to ${kitchenNameVal}. Track live updates.`);

    setCart([]);
    setAppliedCoupon(null);
    setTrackerStep(1);
    setTrackerEtaSeconds(1320);
    setActiveScreen('tracker');
    triggerToast(`🎉 Order #${newOrderId} Confirmed! Kitchen notified.`);
  };

  const handleSubscribePlaceOrder = () => {
    const newSubId = `SUB-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrderObj = {
      id: newSubId,
      kitchenId: 'k_sub',
      kitchenName: 'TasteNova Subscription Kitchen',
      dateStr: 'Just now (Subscription)',
      status: 'Active Subscription 📅',
      items: [
        { name: `${currentDurationObj.name} Plan (${currentTierObj.name})`, qty: totalMealSlotsCount, price: currentTierObj.price, photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80' }
      ],
      total: dynamicSubGrandTotal,
      paymentMethod: 'UPI Auto-Pay',
      deliveryAddress: `${selectedAddress.label} · ${selectedAddress.title}`,
      canRate: false,
      rating: 5
    };
    setOrdersHistory([newOrderObj, ...ordersHistory]);
    setShowSubCheckoutModal(false);
    setActiveScreen('order_history');
    triggerToast(`🎉 ${currentDurationObj.name} Subscription Order #${newSubId} Confirmed!`);
  };

  const handleReorder = (orderObj) => {
    if (!orderObj.items || orderObj.items.length === 0) return;
    const newCartItems = orderObj.items.map((item, idx) => ({
      id: `re_${Date.now()}_${idx}`,
      name: item.name,
      price: item.price,
      qty: item.qty,
      kitchenId: orderObj.kitchenId || 'k1',
      kitchenName: orderObj.kitchenName || 'Home Kitchen',
      isVeg: true,
      photo: item.photo || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
    }));
    setCart(newCartItems);
    setActiveScreen('cart');
    triggerToast(`Added all items from Order #${orderObj.id} to cart!`);
  };

  const handleRateOrderSubmit = (e) => {
    if (e) e.preventDefault();
    if (!ratingModalOrder) return;
    setOrdersHistory(ordersHistory.map(o => o.id === ratingModalOrder.id ? { ...o, rating: ratingStars, canRate: false } : o));
    setRatingModalOrder(null);
    triggerToast('Thank you for rating your master chef meal! ⭐');
  };

  const handleAddWalletMoney = () => {
    const newBal = userUser.walletBalance + addWalletAmount;
    setUserUser({ ...userUser, walletBalance: newBal });
    setWalletTransactions([
      { id: `tx_${Date.now()}`, type: 'credit', title: 'Added to TasteNova Wallet', date: 'Just now', amount: addWalletAmount },
      ...walletTransactions
    ]);
    setAddWalletModal(false);
    triggerToast(`Successfully added ₹${addWalletAmount} to TasteNova Wallet!`);
  };

  const handleSelectPlanCard = (planId) => {
    setSelectedSubDuration(planId);
    const planName = subDurations[planId]?.name || planId;
    triggerToast(`Selected ${planName} Plan! Customizing setup...`);
    if (bowlTierRef.current) {
      bowlTierRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (dish, kitchenObj) => {
    if (!dish) return;
    const activeKitchen = kitchenObj || 
      (selectedKitchenId ? kitchens.find(k => k.id === selectedKitchenId) : null) || 
      { id: dish.kitchenId || 'k1', name: dish.kitchenName || 'Simhadri Home Kitchen' };

    const kitchenId = activeKitchen.id || 'k1';
    const kitchenName = activeKitchen.name || 'Simhadri Home Kitchen';

    const existing = cart.find(i => i.id === dish.id);
    if (existing) {
      setCart(cart.map(i => i.id === dish.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...dish, qty: 1, kitchenId, kitchenName }]);
    }
    triggerToast(`Added "${dish.name}" to cart!`);
  };

  const handleSwapDish = (newDish) => {
    if (!swapDishModal) return;
    const { dateIndex, slot } = swapDishModal;
    const updated = [...calendarSchedule];
    if (slot === 'lunch') updated[dateIndex].lunchDish = newDish;
    else updated[dateIndex].dinnerDish = newDish;
    setCalendarSchedule(updated);
    setSwapDishModal(null);
    triggerToast(`Swapped ${slot.toUpperCase()} dish to ${newDish.name}!`);
  };

  const toggleAddon = (dateIndex, slot, addonId) => {
    const key = `${dateIndex}_${slot}_${addonId}`;
    const nextState = !selectedAddons[key];
    setSelectedAddons({ ...selectedAddons, [key]: nextState });
    triggerToast(nextState ? `Added ${addonPrices[addonId].name} (+₹${addonPrices[addonId].price})!` : `Removed ${addonPrices[addonId].name}`);
  };

  const togglePauseDay = (dateIndex) => {
    const updated = [...calendarSchedule];
    updated[dateIndex].isPaused = !updated[dateIndex].isPaused;
    setCalendarSchedule(updated);
    if (updated[dateIndex].isPaused) {
      triggerToast(`Delivery paused for ${updated[dateIndex].dateStr}. ₹${currentTierObj.price} credited to TasteNova Wallet!`);
      setUserUser({ ...userUser, walletBalance: userUser.walletBalance + currentTierObj.price });
    } else {
      triggerToast(`Delivery resumed for ${updated[dateIndex].dateStr}.`);
    }
  };

  const scrollCategories = (direction) => {
    if (categoryRowRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      categoryRowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#334155] font-['Plus_Jakarta_Sans',sans-serif] antialiased pb-32">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up flex items-center space-x-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white shadow-2xl">
          <CheckCircle className="h-4 w-4 shrink-0 text-[#16A34A]" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* SWAP DISH SELECTION MODAL */}
      {swapDishModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#0F172A]">
                  Swap {swapDishModal.slot.toUpperCase()} Dish (Day {swapDishModal.dateIndex + 1})
                </h3>
                <p className="text-xs text-[#64748B]">Choose from verified master chef gourmet bowls</p>
              </div>
              <button onClick={() => setSwapDishModal(null)} className="p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer"><X className="h-4 w-4" /></button>
            </div>

            <div className="space-y-3">
              {availableSwapDishes.map(dish => (
                <div key={dish.id} onClick={() => handleSwapDish(dish)} className="bg-white p-3.5 rounded-2xl border border-[#E2E8F0] hover:border-[#16A34A] transition flex items-center justify-between cursor-pointer group shadow-2xs">
                  <div className="flex items-center space-x-3">
                    <img src={dish.photo} alt={dish.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-extrabold text-[#0F172A] group-hover:text-[#16A34A]">{dish.name}</h4>
                      <span className="text-[11px] font-bold text-[#16A34A]">💪 {dish.protein}g Protein • 🔥 {dish.calories} kcal</span>
                      {dish.surcharge > 0 && <span className="text-[10px] font-black text-amber-600 block">+₹{dish.surcharge} surcharge</span>}
                    </div>
                  </div>
                  <button className="px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#16A34A] font-extrabold text-xs group-hover:bg-[#16A34A] group-hover:text-white transition">SELECT</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADD WALLET MONEY MODAL */}
      {addWalletModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-2xl relative">
            <button onClick={() => setAddWalletModal(false)} className="absolute top-4 right-4 p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer"><X className="h-4 w-4" /></button>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-[#0F172A]">Add Money to TasteNova Wallet</h3>
              <p className="text-xs text-[#64748B]">Instant checkout & 1-click refunds</p>
            </div>

            <div className="bg-[#F1F5F9] p-4 rounded-2xl border border-slate-200 text-center">
              <span className="text-xs font-bold text-[#64748B] block">Enter Amount</span>
              <div className="text-3xl font-black text-[#0F172A] mt-1">₹{addWalletAmount}</div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[100, 500, 1000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setAddWalletAmount(amt)}
                  className={`py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                    addWalletAmount === amt ? 'bg-[#16A34A] text-white border-[#16A34A]' : 'bg-white text-[#0F172A] border-slate-200'
                  }`}
                >
                  +₹{amt}
                </button>
              ))}
            </div>

            <button onClick={handleAddWalletMoney} className="w-full py-3.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md">
              PROCEED TO ADD ₹{addWalletAmount} ➔
            </button>
          </div>
        </div>
      )}

      {/* SAMPLE 7-DAY MENU PREVIEW MODAL */}
      {sampleMenuModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-2xl bg-white rounded-3xl p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#0F172A]">Sample 7-Day High-Protein Menu</h3>
                <p className="text-xs text-[#64748B]">Rotating weekly menu crafted by master chefs</p>
              </div>
              <button onClick={() => setSampleMenuModal(false)} className="p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer"><X className="h-4 w-4" /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableSwapDishes.map((dish, idx) => (
                <div key={idx} className="bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0] flex items-center space-x-3">
                  <img src={dish.photo} alt={dish.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div>
                    <h4 className="text-xs font-extrabold text-[#0F172A]">{dish.name}</h4>
                    <span className="text-[11px] font-bold text-[#16A34A]">💪 {dish.protein}g Protein • 🔥 {dish.calories} kcal</span>
                    <p className="text-[10px] text-[#64748B]">{dish.chef}</p>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => { setSampleMenuModal(false); if (planSectionRef.current) planSectionRef.current.scrollIntoView({ behavior: 'smooth' }); }} className="w-full py-3 bg-[#16A34A] text-white font-extrabold text-xs rounded-xl cursor-pointer hover:bg-[#15803D]">
              Customize My Own Plan Now →
            </button>
          </div>
        </div>
      )}

      {/* LIVE EDIT PROFILE DETAILS MODAL */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-lg font-black text-[#0F172A]">Edit Profile Details</h3>
                <p className="text-xs text-[#64748B]">Update your name, phone & email address</p>
              </div>
              <button onClick={() => setIsEditingProfile(false)} className="p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer hover:bg-slate-200">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfileDetails} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  value={editFormName}
                  onChange={e => setEditFormName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-sm font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Phone Number</label>
                <input
                  type="text"
                  value={editFormPhone}
                  onChange={e => setEditFormPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-sm font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  value={editFormEmail}
                  onChange={e => setEditFormEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-sm font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                  placeholder="ananya.k@tastenova.com"
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-5 py-3 rounded-2xl bg-[#F1F5F9] text-[#64748B] text-xs font-extrabold cursor-pointer hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold cursor-pointer shadow-md"
                >
                  Save Profile Details ✓
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW ADDRESS FORM MODAL (FIX #5) */}
      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-lg font-black text-[#0F172A]">Add Delivery Address</h3>
                <p className="text-xs text-[#64748B]">Enter your home or work doorstep details</p>
              </div>
              <button onClick={() => setShowAddAddressModal(false)} className="p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddAddressSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Address Tag</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Home', 'Work', 'Other'].map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewAddrLabel(t)}
                      className={`py-2 rounded-xl text-xs font-black border cursor-pointer ${
                        newAddrLabel === t ? 'bg-[#16A34A] text-white border-[#16A34A]' : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]'
                      }`}
                    >
                      {t === 'Home' ? '🏠 Home' : t === 'Work' ? '💼 Work' : '📍 Other'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Flat / House No / Floor</label>
                <input
                  type="text"
                  value={newAddrFlatNo}
                  onChange={e => setNewAddrFlatNo(e.target.value)}
                  placeholder="e.g. Flat 402, 4th Floor"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Apartment / Building / Tower</label>
                <input
                  type="text"
                  value={newAddrBuilding}
                  onChange={e => setNewAddrBuilding(e.target.value)}
                  placeholder="e.g. Landmark Towers, Miyapur"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Landmark (Optional)</label>
                <input
                  type="text"
                  value={newAddrLandmark}
                  onChange={e => setNewAddrLandmark(e.target.value)}
                  placeholder="e.g. Near HDFC Bank / Metro Station"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md"
              >
                SAVE ADDRESS & SELECT ➔
              </button>
            </form>
          </div>
        </div>
      )}

      {/* RATING & REVIEW MODAL (FIX #2) */}
      {ratingModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4 shadow-2xl relative">
            <button onClick={() => setRatingModalOrder(null)} className="absolute top-4 right-4 p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
            <div className="space-y-1">
              <h3 className="text-base font-black text-[#0F172A]">Rate Meal from {ratingModalOrder.kitchenName}</h3>
              <p className="text-xs text-[#64748B]">Order #{ratingModalOrder.id}</p>
            </div>

            <div className="flex justify-center space-x-2 py-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRatingStars(star)}
                  className="p-1 cursor-pointer transition transform hover:scale-125"
                >
                  <Star className={`h-8 w-8 ${star <= ratingStars ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                </button>
              ))}
            </div>

            <textarea
              value={ratingComment}
              onChange={e => setRatingComment(e.target.value)}
              placeholder="Tell us how the food tasted & packaging..."
              className="w-full p-3 rounded-2xl border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] outline-none focus:border-[#16A34A] bg-[#F8FAFC] h-24"
            />

            <button
              onClick={handleRateOrderSubmit}
              className="w-full py-3.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md"
            >
              SUBMIT CHEF RATING ⭐
            </button>
          </div>
        </div>
      )}

      {/* SUBSCRIPTION CHECKOUT MODAL (FIX #4) */}
      {showSubCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto relative">
            <button onClick={() => setShowSubCheckoutModal(false)} className="absolute top-4 right-4 p-2 rounded-full bg-[#F1F5F9] text-slate-600 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full border border-emerald-300">CONFIRM SUBSCRIPTION</span>
              <h3 className="text-lg font-black text-[#0F172A] pt-1">{currentDurationObj.name} Gourmet Meal Plan</h3>
              <p className="text-xs text-[#64748B]">{currentTierObj.name} • Delivered daily</p>
            </div>

            <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] space-y-2">
              <div className="flex justify-between text-xs font-semibold"><span>Plan Duration</span><span className="font-extrabold">{currentDurationObj.days} Days ({totalMealSlotsCount} Bowls)</span></div>
              <div className="flex justify-between text-xs font-semibold"><span>Bowl Tier</span><span className="font-extrabold">{currentTierObj.name} (₹{currentTierObj.price}/bowl)</span></div>
              <div className="flex justify-between text-xs font-semibold"><span>Slot</span><span className="font-extrabold capitalize">{selectedDeliverySlot}</span></div>
              <div className="flex justify-between text-xs font-semibold"><span>Delivery Location</span><span className="font-extrabold">{selectedAddress.label}: {selectedAddress.title}</span></div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-black text-[#16A34A]">
                <span>Subscription Total</span>
                <span>₹{dynamicSubGrandTotal}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-black text-[#0F172A] uppercase">Select Payment Mode</span>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setSelectedPaymentMethod('gpay')} className={`p-3 rounded-2xl border text-xs font-black text-left flex items-center space-x-2 ${selectedPaymentMethod === 'gpay' ? 'bg-[#DCFCE7] border-[#16A34A] text-[#16A34A]' : 'bg-white border-slate-200'}`}>
                  <span>🔵 UPI Auto-Pay</span>
                </button>
                <button onClick={() => setSelectedPaymentMethod('wallet')} className={`p-3 rounded-2xl border text-xs font-black text-left flex items-center space-x-2 ${selectedPaymentMethod === 'wallet' ? 'bg-[#DCFCE7] border-[#16A34A] text-[#16A34A]' : 'bg-white border-slate-200'}`}>
                  <span>💳 Wallet (₹{userUser.walletBalance})</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleSubscribePlaceOrder}
              className="w-full py-4 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl cursor-pointer shadow-xl"
            >
              PAY & START SUBSCRIPTION (₹{dynamicSubGrandTotal}) ➔
            </button>
          </div>
        </div>
      )}

      {/* GOOGLE AUTH ACCOUNT CHOOSER MODAL (FEATURE #6) */}
      {showGoogleChooserModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in-up">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-5 shadow-2xl relative border border-slate-100">
            <button onClick={() => setShowGoogleChooserModal(false)} className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 cursor-pointer hover:bg-slate-200">
              <X className="h-4 w-4" />
            </button>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 mx-auto flex items-center justify-center font-black text-2xl border border-rose-200">
                🔴
              </div>
              <h3 className="text-lg font-black text-[#0F172A]">Choose Google Account</h3>
              <p className="text-xs text-[#64748B]">Sign in to TasteNova with your Google account</p>
            </div>

            <div className="space-y-2.5 divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-[#F8FAFC]">
              {[
                { name: 'Ananya Kumar', email: 'ananya.k@gmail.com', avatar: 'AK', color: 'bg-emerald-600' },
                { name: 'Rahul Mehta', email: 'rahul.m@gmail.com', avatar: 'RM', color: 'bg-blue-600' },
                { name: 'Siddharth Sharma', email: 'siddharth.s@gmail.com', avatar: 'SS', color: 'bg-purple-600' }
              ].map((acc, idx) => (
                <div
                  key={idx}
                  onClick={() => handleGoogleAccountSelect(acc)}
                  className="p-3.5 flex items-center space-x-3 hover:bg-emerald-50 cursor-pointer transition"
                >
                  <div className={`w-9 h-9 rounded-full ${acc.color} text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs`}>
                    {acc.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-black text-[#0F172A] truncate">{acc.name}</h4>
                    <p className="text-[10px] text-[#64748B] truncate">{acc.email}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>

            <div className="pt-2 text-center">
              <span className="text-[10px] text-[#64748B] font-semibold">🔒 Protected by Google 1-Tap OAuth 2.0 Security</span>
            </div>
          </div>
        </div>
      )}


      {/* TASTENOVA LUXE HD SLIDESHOW AUTHENTICATION PAGE */}
      {!isLoggedIn ? (
        <div className="h-screen max-h-screen w-full bg-[#FAF9F6] flex flex-col justify-between items-center relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
          
          {/* TOP HD FOOD SLIDESHOW HEADER (45% HEIGHT) */}
          <div className="w-full h-[45vh] relative overflow-hidden bg-slate-900">
            {/* Animated Background Image Slide */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
              style={{ backgroundImage: `url(${authHeroSlides[authHeroSlideIdx].url})` }}
            ></div>
            
            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>

            {/* Top Brand Emblem (No foodie text) */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
              <div className="flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/40">
                <span className="text-base">🥗</span>
                <span className="font-black text-sm text-[#FF5200]">Taste<span className="text-[#F59E0B]">Nova</span></span>
                <span className="text-[10px] font-black tracking-wider text-slate-400">GOURMET</span>
              </div>
              {otpSent && (
                <button
                  onClick={() => setOtpSent(false)}
                  className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-extrabold text-[#0F172A] shadow-md hover:bg-white transition"
                >
                  ← Edit Phone
                </button>
              )}
            </div>

            {/* Slide Title Overlay */}
            <div className="absolute bottom-10 left-6 right-6 text-white z-10 space-y-1">
              <span className="text-[9px] font-black uppercase tracking-widest bg-[#FF5200] text-white px-2.5 py-0.5 rounded-full">
                SPECIALTY DISH
              </span>
              <h2 className="text-xl sm:text-2xl font-black drop-shadow-md pt-1">{authHeroSlides[authHeroSlideIdx].title}</h2>
              <p className="text-xs text-white/90 font-medium drop-shadow-xs">{authHeroSlides[authHeroSlideIdx].sub}</p>
            </div>

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center space-x-1.5 z-10">
              {authHeroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setAuthHeroSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === authHeroSlideIdx ? 'w-6 bg-[#FF5200]' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* BOTTOM SHEET CONTAINER (PORCELAIN WHITE CARD WITH TOP ROUNDED CORNERS) */}
          <div className="w-full max-w-md bg-white rounded-t-[32px] p-6 sm:p-8 shadow-2xl space-y-5 -mt-6 relative z-20 flex-1 flex flex-col justify-between border-t border-white/60">
            <div>
              {/* Sheet Drag Indicator Bar */}
              <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4"></div>

              {!otpSent ? (
                /* STEP 1: PHONE NUMBER ENTRY SHEET */
                <div className="space-y-4 text-center">
                  <p className="text-xs font-semibold text-slate-500">Let's start with your phone number</p>

                  {/* Phone Input Row */}
                  <div className="flex items-center space-x-3">
                    <div className="px-3.5 py-3 rounded-2xl border border-slate-200 bg-slate-50 flex items-center space-x-1 font-bold text-xs text-[#0F172A] shrink-0">
                      <span>+91</span>
                      <span className="text-slate-400">▾</span>
                    </div>
                    <input
                      type="text"
                      value={authFormPhone}
                      onChange={e => setAuthFormPhone(e.target.value)}
                      placeholder="Enter phone number"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs font-bold text-[#0F172A] outline-none focus:border-[#FF5200] bg-slate-50"
                    />
                  </div>

                  {/* Primary Action Button: Send OTP (TasteNova Saffron Orange #FF5200) */}
                  <button
                    onClick={() => {
                      setOtpSent(true);
                      triggerToast('OTP sent! Test OTP code: 4829');
                    }}
                    className="w-full py-4 rounded-full bg-[#FF5200] hover:bg-[#E04800] text-white font-extrabold text-xs tracking-wide shadow-md transition cursor-pointer"
                  >
                    Send OTP
                  </button>
                </div>
              ) : (
                /* STEP 2: OTP VERIFICATION SHEET */
                <div className="space-y-4 text-center">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-500">
                      TasteNova has sent a 4 digit OTP to
                    </p>
                    <p className="text-sm font-black text-[#0F172A]">
                      {authFormPhone || '+91 98765 43210'}
                    </p>
                  </div>

                  {/* 4 Pin Digit Boxes */}
                  <div className="flex items-center justify-center space-x-3">
                    {['4', '8', '2', '9'].map((digit, idx) => (
                      <div key={idx} className="w-12 h-14 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center text-lg font-black text-[#0F172A] shadow-2xs">
                        {digit}
                      </div>
                    ))}
                  </div>

                  <div className="text-right">
                    <button
                      onClick={() => triggerToast('OTP Resent! Code: 4829')}
                      className="text-xs font-extrabold text-[#FF5200] hover:underline"
                    >
                      Resend OTP
                    </button>
                  </div>

                  {/* Primary Action Button: Continue */}
                  <button
                    onClick={() => {
                      setIsLoggedIn(true);
                      triggerToast(`Logged in successfully as ${authFormPhone}!`);
                    }}
                    className="w-full py-4 rounded-full bg-[#FF5200] hover:bg-[#E04800] text-white font-extrabold text-xs tracking-wide shadow-md transition cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
              )}

              {/* Or With Divider */}
              <div className="flex items-center space-x-3 my-4">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-xs font-semibold text-slate-400">or with</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              {/* Social Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={() => setShowGoogleChooserModal(true)}
                  className="w-full py-3 rounded-full border border-slate-200 hover:border-slate-400 bg-white text-[#0F172A] font-bold text-xs flex items-center justify-center space-x-3 transition cursor-pointer shadow-2xs"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    triggerToast('Logged in via Apple ID!');
                  }}
                  className="w-full py-3 rounded-full border border-slate-200 hover:border-slate-400 bg-white text-[#0F172A] font-bold text-xs flex items-center justify-center space-x-3 transition cursor-pointer shadow-2xs"
                >
                  <span className="font-black text-slate-800 text-base"></span>
                  <span>Apple</span>
                </button>
              </div>
            </div>

            {/* Legal Footer Note */}
            <div className="text-center pt-4 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                By continuing, you automatically accept our{' '}
                <a href="#terms" className="underline font-bold text-slate-600">Terms & Conditions</a>,{' '}
                <a href="#privacy" className="underline font-bold text-slate-600">Privacy Policy</a> and{' '}
                <a href="#cookies" className="underline font-bold text-slate-600">Cookies Policy</a>.
              </p>

              <button
                onClick={() => {
                  setIsLoggedIn(true);
                  triggerToast('Exploring TasteNova Gourmet Menu as Guest!');
                }}
                className="mt-3 text-xs font-extrabold text-[#FF5200] hover:underline transition"
              >
                Skip & Explore Menu as Guest →
              </button>
            </div>

          </div>
        </div>
      ) : (
        <>
      {/* SWIGGY / MACRA TOP HEADER BAR */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-40 px-3 sm:px-4 md:px-8 py-2.5 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-1.5 sm:gap-4">
          
          <div className="flex items-center space-x-2 sm:space-x-4 shrink-0 min-w-0">
            <div
              onClick={() => {
                setSelectedKitchenId(null);
                setActiveScreen('home');
              }}
              className="flex items-center space-x-1.5 cursor-pointer shrink-0"
            >
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl sm:rounded-2xl bg-[#16A34A] flex items-center justify-center text-white shadow-md font-black text-base sm:text-lg">
                🥗
              </div>
              <span className="font-black text-xl text-[#16A34A] tracking-tight hidden md:inline">
                TasteNova
              </span>
            </div>

            {/* Location Selector */}
            <div className="relative min-w-0">
              <button
                onClick={() => setActiveScreen('saved_addresses')}
                className="flex items-center space-x-1 text-xs font-bold text-[#0F172A] hover:text-[#16A34A] transition cursor-pointer"
              >
                <span className="underline decoration-slate-300 underline-offset-4 truncate max-w-[95px] xs:max-w-[130px] sm:max-w-[200px]">
                  {selectedAddress?.title || 'Miyapur, Hyderabad'}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
              </button>
            </div>
          </div>

          {/* DESKTOP ORDER MODE TOGGLE SWITCHER */}
          {activeScreen === 'home' && !selectedKitchenId && (
            <div className="hidden sm:flex bg-[#F1F5F9] p-1 rounded-2xl border border-[#E2E8F0] items-center space-x-1 shrink-0">
              <button
                onClick={() => {
                  setOrderMode('instant');
                  setSelectedKitchenId(null);
                  setActiveScreen('home');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center space-x-1 ${
                  orderMode === 'instant' ? 'bg-[#16A34A] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Zap className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>Instant (20m)</span>
              </button>

              <button
                onClick={() => {
                  setOrderMode('subscription');
                  setSelectedKitchenId(null);
                  setActiveScreen('home');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center space-x-1 ${
                  orderMode === 'subscription' ? 'bg-[#15803D] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>Subscription</span>
              </button>
            </div>
          )}

          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            <button
              onClick={() => setActiveScreen('search')}
              title="Search dishes & home kitchens"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F1F5F9] hover:bg-[#DCFCE7] text-[#0F172A] hover:text-[#16A34A] border border-[#E2E8F0] hover:border-[#16A34A] flex items-center justify-center transition cursor-pointer shrink-0 shadow-xs"
            >
              <Search className="h-4 w-4" />
            </button>

            {!isLoggedIn ? (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] hover:border-[#16A34A] text-[#0F172A] font-extrabold text-xs flex items-center space-x-1 shadow-xs cursor-pointer hover:bg-emerald-50 transition shrink-0"
              >
                <span>🔴</span>
                <span className="hidden xs:inline font-black text-xs">Login</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveScreen('profile')}
                title="View Account Profile"
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-[#16A34A] to-[#15803D] text-white flex items-center justify-center font-black text-xs sm:text-sm shadow-md hover:scale-105 transition cursor-pointer shrink-0 border-2 ${
                  activeScreen === 'profile' ? 'border-[#0F172A] ring-2 ring-[#16A34A]/30' : 'border-white'
                }`}
              >
                {userUser.name.split(' ').map(n => n[0]).join('')}
              </button>
            )}
          </div>
        </div>

        {/* MOBILE DEDICATED SECONDARY MODE TOGGLE BAR (Clean, non-overlapping 2nd row) */}
        {activeScreen === 'home' && !selectedKitchenId && (
          <div className="flex sm:hidden items-center justify-center pt-2 border-t border-slate-100 mt-1.5 pb-0.5">
            <div className="bg-[#F1F5F9] p-0.5 rounded-xl border border-[#E2E8F0] flex items-center space-x-1 w-full max-w-xs">
              <button
                onClick={() => {
                  setOrderMode('instant');
                  setSelectedKitchenId(null);
                  setActiveScreen('home');
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center space-x-1 ${
                  orderMode === 'instant' ? 'bg-[#16A34A] text-white shadow-xs' : 'text-[#64748B]'
                }`}
              >
                <Zap className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>Instant (20m)</span>
              </button>
              <button
                onClick={() => {
                  setOrderMode('subscription');
                  setSelectedKitchenId(null);
                  setActiveScreen('home');
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center space-x-1 ${
                  orderMode === 'subscription' ? 'bg-[#15803D] text-white shadow-xs' : 'text-[#64748B]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>Subscription</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* UNIVERSAL SUB-SCREEN BACK NAVIGATION HEADER BAR */}
      {(activeScreen !== 'home' || selectedKitchenId !== null) && (
        <div className="bg-[#FAF9F6] border-b border-[#E2E8F0] px-4 md:px-8 py-3 sticky top-[57px] z-35 shadow-2xs backdrop-blur-md bg-white/90">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={() => {
                if (activeScreen === 'dish_detail' && selectedKitchenId) {
                  setActiveScreen('kitchen_detail');
                } else if (activeScreen === 'cart_summary') {
                  if (selectedKitchenId) setActiveScreen('kitchen_detail');
                  else setActiveScreen('home');
                } else if (activeScreen === 'cart') {
                  if (selectedKitchenId) setActiveScreen('kitchen_detail');
                  else setActiveScreen('home');
                } else if (selectedKitchenId) {
                  setSelectedKitchenId(null);
                  setActiveScreen('home');
                } else {
                  setActiveScreen('home');
                }
              }}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] hover:border-[#16A34A] hover:bg-emerald-50 text-[#0F172A] hover:text-[#16A34A] font-extrabold text-xs transition cursor-pointer shadow-2xs group"
            >
              <ArrowLeft className="h-4 w-4 text-[#16A34A] group-hover:-translate-x-1 transition" />
              <span>
                {activeScreen === 'dish_detail' ? '← Back to Kitchen Menu' :
                 activeScreen === 'cart_summary' ? '← Back to Kitchen Menu' :
                 activeScreen === 'cart' ? '← Back to Kitchen Menu' :
                 selectedKitchenId ? '← Back to Home Kitchens' :
                 activeScreen === 'search' ? '← Back to Feed' :
                 '← Back to Home'}
              </span>
            </button>

            {/* BREADCRUMB TRAIL BADGE */}
            <div className="flex items-center space-x-1.5 text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
              <span className="hover:text-[#16A34A] cursor-pointer" onClick={() => { setSelectedKitchenId(null); setActiveScreen('home'); }}>Home</span>
              <span>/</span>
              <span className="text-[#16A34A] font-black">
                {activeScreen === 'kitchen_detail' ? 'Kitchen Menu' :
                 activeScreen === 'dish_detail' ? 'Dish Detail' :
                 activeScreen === 'cart_summary' ? 'Cart Summary' :
                 activeScreen === 'cart' ? 'Doorstep Checkout' :
                 activeScreen === 'search' ? 'Search' :
                 activeScreen}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* LEVEL 3 NORMAL FULL PAGE SUB-SCREEN: DISH DETAIL & CUSTOMIZER */}
      {activeScreen === 'dish_detail' && selectedDishModal && (
        <main className="max-w-4xl mx-auto px-4 md:px-8 pt-4 pb-24 space-y-4 animate-fade-in-up">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden space-y-4">
            
            {/* HD DISH HERO BANNER */}
            <div className="h-44 sm:h-56 w-full relative bg-slate-900">
              <img
                src={selectedDishModal.photo || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80'}
                alt={selectedDishModal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              
              <div className="absolute top-3 left-3">
                <button
                  onClick={() => {
                    if (selectedKitchenId) setActiveScreen('kitchen_detail');
                    else setActiveScreen('home');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#0F172A] hover:text-[#FF5200] font-black text-xs shadow-md border border-white/60 flex items-center space-x-1.5 cursor-pointer transition"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#FF5200]" />
                  <span>← Back to Menu</span>
                </button>
              </div>

              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    selectedDishModal.isVeg ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                  }`}>
                    {selectedDishModal.isVeg ? 'Pure Veg' : 'Non-Veg'}
                  </span>
                  <span className="text-xs font-extrabold text-amber-400 bg-black/60 px-2 py-0.5 rounded-full">
                    ★ {selectedDishModal.rating || '4.9'}
                  </span>
                </div>
                <h1 className="text-xl sm:text-3xl font-black text-white">{selectedDishModal.name}</h1>
                <p className="text-xs text-slate-300 font-semibold">{selectedDishModal.chef || 'Master Chef Kausalya Devi'}</p>
              </div>
            </div>

            {/* CONTENT BODY WITH CATEGORY-AWARE CUSTOMIZATION */}
            {(() => {
              const dishName = (selectedDishModal.name || '').toLowerCase();
              const category = (selectedDishModal.category || '').toLowerCase();
              const text = `${dishName} ${category}`;

              const isPizza = /pizza|calzone|crust/i.test(text);
              const isBurger = /burger|sandwich|wrap|roll|sub|fries/i.test(text);
              const isChinese = /noodle|chowmein|manchurian|momos|momo|schezwan|hakka|ramen|pasta/i.test(text);
              const isDessert = /ice cream|icecream|kulfi|lassi|halwa|jamun|rasgulla|dessert|sweet|cake|brownie|shake|juice|falooda|pudding|payasam|kheer|barfi|pastry|waffle|flavour/i.test(text);
              const isBiryani = /biryani|pulao|pulav|fried rice|biriyani/i.test(text);
              const isTiffin = /dosa|idli|vada|upma|uttapam|paratha|poori|puri|samosa|tiffin|snack/i.test(text);

              const basePrice = selectedDishModal.price || 180;

              const portions = isPizza ? [
                { key: 'single', name: 'Regular (7")', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Medium (10")', serves: 'Serves 2', price: Math.round(basePrice * 1.65) },
                { key: 'family', name: 'Large (12")', serves: 'Serves 3-4', price: Math.round(basePrice * 2.2) }
              ] : isBurger ? [
                { key: 'single', name: 'Single Burger', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Double Patty Meal', serves: 'Serves 1-2', price: basePrice + 70 },
                { key: 'family', name: 'Family Combo Pack', serves: 'Serves 3-4', price: basePrice + 160 }
              ] : isChinese ? [
                { key: 'single', name: 'Regular Bowl', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Medium Portion', serves: 'Serves 2', price: basePrice + 80 },
                { key: 'family', name: 'Jumbo Family Box', serves: 'Serves 3-4', price: basePrice + 160 }
              ] : isDessert ? [
                { key: 'single', name: 'Single Scoop', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Double Scoop', serves: 'Serves 2', price: basePrice + 50 },
                { key: 'family', name: 'Family Tub Pack', serves: 'Serves 3-4', price: basePrice + 110 }
              ] : isBiryani ? [
                { key: 'single', name: 'Single Bowl', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Double Bowl', serves: 'Serves 2', price: Math.round(basePrice * 1.65) },
                { key: 'family', name: 'Jumbo Family Pack', serves: 'Serves 3-4', price: Math.round(basePrice * 2.2) }
              ] : isTiffin ? [
                { key: 'single', name: 'Single Plate', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Double Plate', serves: 'Serves 2', price: basePrice + 50 },
                { key: 'family', name: 'Family Combo', serves: 'Serves 3-4', price: basePrice + 110 }
              ] : [
                { key: 'single', name: 'Half Handi (300ml)', serves: 'Serves 1', price: basePrice },
                { key: 'double', name: 'Full Handi (500ml)', serves: 'Serves 2', price: Math.round(basePrice * 1.6) },
                { key: 'family', name: 'Family Handi (800ml)', serves: 'Serves 3-4', price: Math.round(basePrice * 2.2) }
              ];

              const currentPortionKey = dishModalPortion === 'large' ? 'family' : (dishModalPortion || 'single');
              const selectedPortionObj = portions.find(p => p.key === currentPortionKey) || portions[0];
              const calculatedPrice = selectedPortionObj.price;

              const prefTitle = isPizza ? "2. Crust & Cheese Preference"
                              : isBurger ? "2. Sauce & Cheese Options"
                              : isDessert ? "2. Sweetness & Serving Preference"
                              : isTiffin ? "2. Chutney & Ghee Preference"
                              : isChinese ? "2. Sauce & Garlic Preference"
                              : "2. Select Spice Preference";

              const prefOptions = isPizza ? ['Classic Hand-Tossed 🍕', 'Cheese Burst 🧀', 'Thin Crust 🌾']
                                : isBurger ? ['Classic Mayo 🍔', 'Extra Cheese Slice 🧀', 'Spicy Peri Peri 🔥']
                                : isChinese ? ['Classic Soy Garlic 🧄', 'Schezwan Spicy 🌶️🌶️', 'Extra Veggies & Sauce 🥗']
                                : isDessert ? ['Normal Sweetness 🍨', 'Less Sweet 🥛', 'Extra Chilled + Toppings 🍧']
                                : isBiryani ? ['Mild Spice 🌶️', 'Authentic Hyderabadi 🌶️🌶️', 'Extra Andhra Spicy 🌶️🌶️🌶️']
                                : isTiffin ? ['Less Spicy Chutney 🥥', 'Classic Homestyle 🌶️', 'Extra Pure Ghee & Podi 🧈']
                                : ['Mild 🌶️', 'Medium Spicy 🌶️🌶️', 'Chef Special Spicy 🌶️🌶️🌶️'];

              const pairings = isPizza ? [
                { id: 'rel_p1', name: 'Cheesy Garlic Breadsticks', price: 99, photo: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_p2', name: 'Chilled Choco Lava Cake', price: 89, photo: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : isBurger ? [
                { id: 'rel_bg1', name: 'Peri Peri Crispy Fries', price: 79, photo: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_bg2', name: 'Thick Chocolate Cold Coffee', price: 69, photo: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : isChinese ? [
                { id: 'rel_ch1', name: 'Veg Manchurian Dry (6 Pcs)', price: 110, photo: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_ch2', name: 'Crispy Chilli Paneer Bowl', price: 140, photo: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : isDessert ? [
                { id: 'rel_d1', name: 'Warm Chocolate Lava Cake', price: 90, photo: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_d2', name: 'Roasted Almond & Nuts Topping', price: 40, photo: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : isBiryani ? [
                { id: 'rel_b1', name: 'Mirchi Ka Salan & Thick Raita', price: 40, photo: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_b2', name: 'Double Ka Meetha Royal Dessert', price: 60, photo: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : isTiffin ? [
                { id: 'rel_t1', name: 'Extra Coconut & Peanut Chutney', price: 25, photo: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_t2', name: 'Hot Kumbakonam Filter Coffee', price: 35, photo: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ] : [
                { id: 'rel_c1', name: 'Desi Ghee Phulkas (4 Pcs)', price: 60, photo: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=300&q=80', isVeg: true },
                { id: 'rel_c2', name: 'Fresh Curd Rice Bowl', price: 90, photo: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80', isVeg: true }
              ];

              const selectedAddonItems = pairings.filter(p => modalAddons.includes(p.id));
              const addonsTotalCost = selectedAddonItems.reduce((sum, item) => sum + item.price, 0);
              const finalCalculatedPrice = calculatedPrice + addonsTotalCost;

              return (
                <div className="p-4 sm:p-6 space-y-4">
                  
                  {/* Chef Bio & Nutrition */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center space-x-2.5">
                      <ChefHat className="h-5 w-5 text-[#FF5200]" />
                      <div>
                        <span className="text-xs font-black text-[#0F172A] block">{selectedDishModal.chef || 'Master Chef Kausalya Devi'}</span>
                        <span className="text-[10px] text-slate-500 font-semibold">100% Homestyle Organic Kitchen</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-right">
                      <div>
                        <span className="text-xs font-black text-[#16A34A] block">{selectedDishModal.calories || (isDessert ? '240' : '480')} kcal</span>
                        <span className="text-[9px] text-slate-500 font-bold">{selectedDishModal.protein || (isDessert ? '6' : '22')}g Protein</span>
                      </div>
                    </div>
                  </div>

                  {/* 3-TIER PORTION SELECTOR */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">1. Select Portion Size</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {portions.map(p => {
                        const isSelected = currentPortionKey === p.key;
                        return (
                          <button
                            key={p.key}
                            onClick={() => setDishModalPortion(p.key)}
                            className={`p-2.5 rounded-2xl border-2 text-left cursor-pointer transition flex flex-col justify-between min-h-[76px] ${
                              isSelected
                                ? 'border-[#FF5200] bg-orange-50/60 ring-2 ring-[#FF5200]/20 shadow-2xs'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <div>
                              <span className="text-[11px] sm:text-xs font-black text-[#0F172A] block truncate">{p.name}</span>
                              <span className="text-[10px] text-slate-500 font-extrabold block mt-0.5">{p.serves}</span>
                            </div>
                            <span className="text-xs font-black text-[#16A34A] pt-1 block">₹{p.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Preference (Spice / Sweetness / Chutney) */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">{prefTitle}</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {prefOptions.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => setDishModalSpice(opt)}
                          className={`py-2 px-2.5 rounded-xl border-2 text-center text-[11px] font-extrabold cursor-pointer transition ${
                            dishModalSpice === opt || (!dishModalSpice && idx === 0) ? 'border-[#FF5200] bg-[#FF5200] text-white shadow-xs' : 'border-slate-200 text-slate-700 bg-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chef Recommended Paid Add-ons */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">3. Add Recommended Extras</h3>
                      <span className="text-[10px] font-extrabold text-[#16A34A]">Tap to add paid extras</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pairings.map(rel => {
                        const isAdded = modalAddons.includes(rel.id);
                        return (
                          <div
                            key={rel.id}
                            onClick={() => {
                              setModalAddons(prev =>
                                prev.includes(rel.id) ? prev.filter(id => id !== rel.id) : [...prev, rel.id]
                              );
                            }}
                            className={`p-2.5 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between gap-2.5 ${
                              isAdded
                                ? 'border-[#16A34A] bg-emerald-50/80 shadow-2xs'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                              <img src={rel.photo} alt={rel.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                              <div className="min-w-0">
                                <span className="text-[11px] font-black text-[#0F172A] block truncate">{rel.name}</span>
                                <span className="text-xs font-extrabold text-[#16A34A] block">+₹{rel.price}</span>
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setModalAddons(prev =>
                                  prev.includes(rel.id) ? prev.filter(id => id !== rel.id) : [...prev, rel.id]
                                );
                              }}
                              className={`px-3 py-1.5 rounded-xl font-black text-[11px] transition cursor-pointer shrink-0 ${
                                isAdded
                                  ? 'bg-[#16A34A] text-white shadow-xs'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {isAdded ? 'ADDED ✓' : '+ ADD'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* PROCEED TO CART CTA BUTTON & ADDON BREAKDOWN */}
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    {selectedAddonItems.length > 0 && (
                      <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs font-extrabold text-emerald-900">
                        <span className="truncate">Included Add-ons: {selectedAddonItems.map(i => i.name).join(', ')}</span>
                        <span className="font-black text-[#16A34A] shrink-0 ml-2">+₹{addonsTotalCost}</span>
                      </div>
                    )}
                    <button
                      onClick={() => {
                        handleAddToCart({
                          ...selectedDishModal,
                          price: finalCalculatedPrice,
                          portionName: selectedPortionObj.name,
                          customization: dishModalSpice || prefOptions[0],
                          addons: selectedAddonItems.map(a => `${a.name} (+₹${a.price})`)
                        });
                        setActiveScreen('cart_summary');
                      }}
                      className="w-full py-3.5 rounded-2xl bg-[#FF5200] hover:bg-[#E04800] text-white font-black text-xs uppercase tracking-wider shadow-md transition cursor-pointer text-center"
                    >
                      PROCEED TO CART SUMMARY (₹{finalCalculatedPrice}) ➔
                    </button>
                  </div>

                </div>
              );
            })()}
          </div>
        </main>
      )}

      {/* LEVEL 4 NORMAL FULL PAGE SUB-SCREEN: CART ITEM ADDED SUMMARY */}
      {activeScreen === 'cart_summary' && (
        <main className="max-w-2xl mx-auto px-4 md:px-8 pt-4 pb-24 space-y-4 animate-fade-in-up">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-5 space-y-4">
            
            {/* SUCCESS BANNER */}
            <div className="bg-[#DCFCE7] border border-emerald-200 rounded-2xl p-4 text-center space-y-1.5">
              <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center mx-auto text-lg font-black shadow-xs">
                ✓
              </div>
              <h2 className="text-base font-black text-[#0F172A]">Item Added to Cart!</h2>
            </div>

            {/* RECENTLY ADDED ITEM CARD */}
            {cart.length > 0 && (() => {
              const lastItem = cart[cart.length - 1];
              return (
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 flex items-center space-x-3">
                  <img src={lastItem.photo} alt={lastItem.name} className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-200" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-black text-[#0F172A] truncate">{lastItem.name}</h3>
                    <p className="text-[11px] font-bold text-slate-500">👨‍🍳 {lastItem.kitchenName || 'Master Chef Kitchen'}</p>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="text-xs font-black text-[#16A34A]">₹{lastItem.price}</span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border text-slate-600 font-bold">Qty: {lastItem.qty}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* CART SUMMARY QUICK STATS */}
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Cart Items</span>
                <span className="text-base font-black text-[#0F172A]">{cart.reduce((sum, i) => sum + i.qty, 0)} Items</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Total Amount</span>
                <span className="text-lg font-black text-[#16A34A]">
                  ₹{cart.reduce((sum, i) => sum + (i.price * i.qty), 0)}
                </span>
              </div>
            </div>

            {/* DEDICATED ACTION BUTTONS */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  if (selectedKitchenId) setActiveScreen('kitchen_detail');
                  else setActiveScreen('home');
                }}
                className="w-full py-3 rounded-xl bg-white border border-[#0F172A] hover:bg-slate-50 text-[#0F172A] font-extrabold text-xs uppercase tracking-wider transition cursor-pointer text-center"
              >
                + ADD MORE DISHES FROM THIS KITCHEN
              </button>

              <button
                onClick={() => setActiveScreen('cart')}
                className="w-full py-3.5 rounded-xl bg-[#FF5200] hover:bg-[#E04800] text-white font-black text-xs uppercase tracking-wider shadow-md transition cursor-pointer text-center"
              >
                PROCEED TO DOORSTEP CHECKOUT (₹{cart.reduce((sum, i) => sum + (i.price * i.qty), 0)}) ➔
              </button>
            </div>

          </div>
        </main>
      )}

      {/* MODE 1: INSTANT ORDERS MAIN DASHBOARD */}
      {orderMode === 'instant' && activeScreen === 'home' && !selectedKitchenId && (
        <main className="max-w-6xl mx-auto px-4 md:px-8 pt-4 pb-32 space-y-6 animate-fade-in-up">
          
          {/* DYNAMIC AUTO-SLIDING ROTATIONAL HERO BANNER */}
          <div className="relative w-full h-48 sm:h-64 md:h-72 rounded-[32px] overflow-hidden border border-slate-200 shadow-xl group/hero">
            {/* Background Image with Dynamic Slide */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform scale-105"
              style={{ backgroundImage: `url(${homeHeroSlides[homeHeroSlideIdx].image})` }}
            ></div>
            
            {/* Vignette Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${homeHeroSlides[homeHeroSlideIdx].gradient} p-5 sm:p-8 md:p-10 flex flex-col justify-between transition-all duration-500`}>
              
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 bg-[#16A34A] px-3.5 py-1 rounded-full text-xs font-black text-white shadow-md">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  <span>{homeHeroSlides[homeHeroSlideIdx].badge}</span>
                </span>
                <span className="text-[10px] font-mono font-black text-amber-300 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                  {homeHeroSlides[homeHeroSlideIdx].tag}
                </span>
              </div>

              <div className="max-w-xl space-y-1.5 animate-fade-in">
                <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-white leading-tight font-serif drop-shadow-md">
                  {homeHeroSlides[homeHeroSlideIdx].title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 font-medium line-clamp-2 drop-shadow-xs">
                  {homeHeroSlides[homeHeroSlideIdx].subtitle}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (homeHeroSlides[homeHeroSlideIdx].id === 'h4') {
                        setOrderMode('subscription');
                      } else {
                        setActiveScreen('search');
                      }
                    }}
                    className="px-5 py-2.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition cursor-pointer"
                  >
                    {homeHeroSlides[homeHeroSlideIdx].ctaText}
                  </button>
                </div>
              </div>

              {/* Dots & Nav Indicators */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-1.5">
                  {homeHeroSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setHomeHeroSlideIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === homeHeroSlideIdx ? 'w-6 bg-[#4ADE80]' : 'w-1.5 bg-white/50 hover:bg-white'
                      }`}
                    ></button>
                  ))}
                </div>

                <div className="flex items-center space-x-1.5 opacity-80 group-hover/hero:opacity-100 transition">
                  <button
                    onClick={() => setHomeHeroSlideIdx((prev) => (prev === 0 ? homeHeroSlides.length - 1 : prev - 1))}
                    className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer transition backdrop-blur-xs"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setHomeHeroSlideIdx((prev) => (prev + 1) % homeHeroSlides.length)}
                    className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer transition backdrop-blur-xs"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* ULTRA-BEAUTIFUL GLASSMORPHIC SEARCH BAR */}
          <div
            onClick={() => setActiveScreen('search')}
            className="group cursor-pointer relative rounded-3xl p-[2px] bg-gradient-to-r from-[#16A34A] via-teal-500 to-[#15803D] shadow-md hover:shadow-[0_12px_30px_rgba(22,163,74,0.25)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-[22px] p-3 sm:p-4 flex items-center justify-between space-x-3">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0 group-hover:scale-110 transition shadow-2xs">
                  <Search className="h-5 w-5 stroke-[2.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs sm:text-sm font-black text-[#0F172A] block truncate group-hover:text-[#16A34A] transition">
                    Search for Biryani, Thalis, Momos, Pizza...
                  </span>
                  <div className="flex items-center space-x-2 mt-0.5 overflow-x-auto no-scrollbar">
                    <span className="text-[10px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full shrink-0">⚡ 20-Min Delivery</span>
                    <span className="text-[10px] font-bold text-slate-500 shrink-0">Miyapur, Hyderabad</span>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full shrink-0">🔥 Popular: Dum Biryani</span>
                  </div>
                </div>
              </div>

              <button className="bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 shadow-md group-hover:shadow-lg transition flex items-center space-x-1.5 cursor-pointer">
                <span>SEARCH</span>
                <span className="text-xs">➔</span>
              </button>
            </div>
          </div>

          {/* WHAT'S ON YOUR MIND CATEGORIES SECTION (COMPACT & OPTIMIZED) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg md:text-xl font-black text-[#0F172A] tracking-tight">What's on your mind?</h2>
              <div className="flex items-center space-x-1.5">
                <button onClick={() => scrollCategories('left')} className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center hover:bg-slate-200 cursor-pointer"><ChevronLeft className="h-3.5 w-3.5" /></button>
                <button onClick={() => scrollCategories('right')} className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center hover:bg-slate-200 cursor-pointer"><ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div ref={categoryRowRef} className="flex space-x-4 sm:space-x-5 overflow-x-auto no-scrollbar py-1 px-0.5 scroll-smooth">
              {categories.map(c => {
                const isLocalAsset = c.image.startsWith('/assets');
                return (
                  <div key={c.id} onClick={() => { setSearchQuery(c.name); setActiveScreen('search'); }} className="flex flex-col items-center group cursor-pointer shrink-0 transition-transform duration-200 hover:scale-105">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs flex items-center justify-center p-1.5 group-hover:border-[#16A34A] group-hover:shadow-md transition relative">
                      <img
                        src={c.image}
                        alt={c.name}
                        className={`w-full h-full ${
                          isLocalAsset
                            ? 'object-contain filter drop-shadow-[0_6px_8px_rgba(0,0,0,0.12)]'
                            : 'object-cover rounded-xl group-hover:scale-110 transition duration-300'
                        }`}
                      />
                    </div>
                    <span className="text-[11px] font-extrabold mt-1.5 text-[#0F172A] group-hover:text-[#16A34A] transition text-center truncate max-w-[85px]">{c.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {/* CLEAN UNIFIED SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg sm:text-2xl font-black text-[#0F172A] tracking-tight">
                  Top Verified Home Kitchens
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Authentic master chef kitchens delivering fresh near Miyapur
                </p>
              </div>

              <div className="flex items-center space-x-2 bg-[#DCFCE7] text-[#16A34A] px-3.5 py-1.5 rounded-full text-xs font-black shrink-0 border border-emerald-200 shadow-2xs self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
                <span>{kitchens.length} Kitchens Live</span>
              </div>
            </div>

            {/* CATEGORY LIVE FILTER STRIP ON INSTANT PAGE */}
            <div className="flex items-center space-x-2.5 overflow-x-auto no-scrollbar py-1">
              <button
                onClick={() => setHomeCategoryFilter('all')}
                className={`px-4 py-2 rounded-full text-xs font-black border transition-all duration-200 cursor-pointer shrink-0 ${
                  homeCategoryFilter === 'all'
                    ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-md shadow-emerald-600/20 scale-[1.02]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#16A34A] hover:bg-slate-50'
                }`}
              >
                All Kitchens ({kitchens.length})
              </button>
              {categories.slice(0, 10).map(c => (
                <button
                  key={c.id}
                  onClick={() => setHomeCategoryFilter(c.name)}
                  className={`px-4 py-2 rounded-full text-xs font-black border transition-all duration-200 cursor-pointer shrink-0 ${
                    homeCategoryFilter === c.name
                      ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-md shadow-emerald-600/20 scale-[1.02]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#16A34A] hover:bg-slate-50'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {(() => {
              const displayKitchens = kitchens.filter(k => {
                if (homeCategoryFilter === 'all') return true;
                const catLower = homeCategoryFilter.toLowerCase();
                return k.dishes.some(d => (d.category || '').toLowerCase().includes(catLower) || (d.name || '').toLowerCase().includes(catLower)) || (k.specialty || '').toLowerCase().includes(catLower);
              });

              if (displayKitchens.length === 0) {
                return (
                  <div className="bg-white rounded-3xl p-8 text-center border border-[#E2E8F0] space-y-2">
                    <p className="text-sm font-extrabold text-[#0F172A]">No home kitchens currently serving "{homeCategoryFilter}"</p>
                    <button onClick={() => setHomeCategoryFilter('all')} className="text-xs font-bold text-[#16A34A] cursor-pointer">Show All Kitchens →</button>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayKitchens.map(k => (
                    <div key={k.id} onClick={() => { setSelectedKitchenId(k.id); setActiveScreen('kitchen_detail'); }} className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-md transition space-y-3 cursor-pointer group">
                      <div className="relative h-44 w-full overflow-hidden">
                        <img src={k.bannerPhoto} alt={k.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                        <div className="absolute bottom-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-black text-[#0F172A] shadow-md flex items-center gap-1">
                          <span className="text-amber-500">★</span>
                          <span>{k.rating}</span>
                        </div>
                      </div>
                      <div className="p-4 space-y-3">
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 className="text-base font-extrabold text-[#0F172A] group-hover:text-[#16A34A] transition">{k.name}</h3>
                            <span className="text-[10px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full">ONDC Verified</span>
                          </div>
                          <p className="text-xs font-semibold text-[#64748B] mt-0.5">{k.chef} • {k.specialty}</p>
                        </div>
                        <div className="space-y-2 pt-2 border-t border-slate-100">
                          {k.dishes.map(d => (
                            <div key={d.id} className="flex items-center justify-between gap-3 hover:bg-orange-50/50 p-2 rounded-2xl border border-slate-100 transition cursor-pointer" onClick={(e) => { e.stopPropagation(); setSelectedDishModal({ ...d, chef: k.chef }); setActiveScreen('dish_detail'); }}>
                              <img src={d.photo || k.bannerPhoto} alt={d.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                              <div className="flex-1 min-w-0">
                                <span className="text-xs font-extrabold text-[#1E293B] block truncate hover:text-[#FF5200]">{d.name}</span>
                                <span className="text-xs font-black text-[#16A34A]">₹{d.price}</span>
                              </div>
                              <button onClick={(e) => { e.stopPropagation(); setSelectedDishModal({ ...d, chef: k.chef }); setActiveScreen('dish_detail'); }} className="bg-[#16A34A] text-white px-3.5 py-1.5 rounded-xl text-xs font-black hover:bg-[#15803D] transition cursor-pointer shadow-xs">ADD +</button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </main>
      )}

      {/* LEVEL 2 SUB-SCREEN: DEDICATED KITCHEN MENU PAGE (OPTIMIZED SPACE UTILIZATION) */}
      {activeScreen === 'kitchen_detail' && selectedKitchenId && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-32 animate-fade-in-up">
          {(() => {
            const kitchen = kitchens.find(k => k.id === selectedKitchenId) || kitchens[0];
            const filteredDishes = searchQuery
              ? kitchen.dishes.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || (d.category || '').toLowerCase().includes(searchQuery.toLowerCase()))
              : kitchen.dishes;
            const dishesToShow = filteredDishes.length > 0 ? filteredDishes : kitchen.dishes;

            // DYNAMIC REAL-TIME DISTANCE & ETA CALCULATION
            const kitchenDist = (1.2 + (parseInt(kitchen.id.replace(/\D/g, '') || 1) * 0.4)).toFixed(1);
            const kitchenEtaMin = Math.round(15 + kitchenDist * 4);
            const kitchenEtaMax = kitchenEtaMin + 10;

            return (
              <div className="bg-white rounded-[32px] border border-slate-200 shadow-lg overflow-hidden">
                
                {/* 1. HD KITCHEN COVER PHOTO HEADER WITH INTEGRATED BADGES */}
                <div className="relative w-full h-48 sm:h-64">
                  <img src={kitchen.bannerPhoto} alt={kitchen.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Top Bar Floating Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <button
                      onClick={() => { setSelectedKitchenId(null); setActiveScreen('home'); }}
                      className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-[#0F172A] font-extrabold text-xs shadow-md hover:bg-white transition cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>← Back to Kitchens</span>
                    </button>
                    <span className="bg-[#16A34A] text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                      ONDC Verified Kitchen
                    </span>
                  </div>
                </div>

                {/* 2. UNIFIED KITCHEN HEADER INFO */}
                <div className="p-5 sm:p-7 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h1 className="text-xl sm:text-3xl font-black text-[#0F172A] tracking-tight">{kitchen.name}</h1>
                        <span className="bg-[#DCFCE7] text-[#16A34A] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">OPEN</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">
                        {kitchen.chef} • {kitchen.specialty || 'Traditional Homestyle Meals'}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-extrabold text-[#0F172A] bg-amber-50 px-3.5 py-2 rounded-2xl border border-amber-200 shrink-0">
                      <span className="text-amber-500 text-sm">★</span>
                      <span>{kitchen.rating}</span>
                      <span className="text-slate-400 font-normal">(340+ Reviews)</span>
                    </div>
                  </div>

                  {/* DYNAMIC REAL-TIME DISTANCE & DELIVERY TIME BANNER */}
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <div className="flex items-center space-x-2 text-[#16A34A]">
                      <Clock className="h-4 w-4 shrink-0 text-[#16A34A]" />
                      <span>⚡ {kitchenEtaMin}-{kitchenEtaMax} mins instant delivery</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-700">
                      <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                      <span>{kitchenDist} km away (Miyapur)</span>
                    </div>
                  </div>

                  {/* 3 NAVIGATION TABS: MENU / ABOUT / REVIEWS */}
                  <div className="flex border-b border-slate-200 pt-2 space-x-8">
                    <button
                      onClick={() => setKitchenTab('menu')}
                      className={`pb-3 font-extrabold text-sm cursor-pointer transition relative ${
                        kitchenTab === 'menu' ? 'text-[#16A34A]' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <span>Menu</span>
                      {kitchenTab === 'menu' && <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#16A34A] rounded-t-full"></span>}
                    </button>

                    <button
                      onClick={() => setKitchenTab('about')}
                      className={`pb-3 font-extrabold text-sm cursor-pointer transition relative ${
                        kitchenTab === 'about' ? 'text-[#16A34A]' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <span>About</span>
                      {kitchenTab === 'about' && <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#16A34A] rounded-t-full"></span>}
                    </button>

                    <button
                      onClick={() => setKitchenTab('reviews')}
                      className={`pb-3 font-extrabold text-sm cursor-pointer transition relative ${
                        kitchenTab === 'reviews' ? 'text-[#16A34A]' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <span>Reviews</span>
                      {kitchenTab === 'reviews' && <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#16A34A] rounded-t-full"></span>}
                    </button>
                  </div>

                  {/* TAB 1: MENU VIEW */}
                  {kitchenTab === 'menu' && (
                    <div className="pt-2 animate-fade-in">
                      
                      {/* UNIFIED DISHES LIST WITH CLEAN 2-COLUMN GRID ON DESKTOP */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-3">
                        {dishesToShow.map(d => {
                          const inCart = cart.find(c => c.id === d.id);
                          return (
                            <div
                              key={d.id}
                              onClick={() => {
                                setSelectedDishModal({ ...d, chef: kitchen.chef });
                                setActiveScreen('dish_detail');
                              }}
                              className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-100 shadow-2xs hover:shadow-md hover:border-[#16A34A]/40 transition cursor-pointer group flex items-center justify-between gap-3 sm:gap-4"
                            >
                              {/* LEFT: THUMBNAIL PHOTO (FIXED SIZING) */}
                              <div className="relative w-20 sm:w-24 h-20 sm:h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                                <img src={d.photo || kitchen.bannerPhoto} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                                <div className="absolute top-1.5 left-1.5">
                                  <span className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md shadow-xs ${
                                    d.isVeg ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                                  }`}>
                                    {d.isVeg ? 'VEG' : 'NON-VEG'}
                                  </span>
                                </div>
                              </div>

                              {/* MIDDLE: DISH DETAILS */}
                              <div className="flex-1 min-w-0 space-y-0.5">
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                                    ★ {d.rating || '4.9'} ({d.reviewsCount || '180'})
                                  </span>
                                </div>
                                <h3 className="text-xs sm:text-sm font-black text-[#0F172A] group-hover:text-[#16A34A] transition truncate">{d.name}</h3>
                                <p className="text-[11px] text-slate-500 font-medium line-clamp-1">{d.desc || 'Authentic slow-cooked recipe prepared by local master chef.'}</p>
                                <div className="pt-0.5">
                                  <span className="text-sm sm:text-base font-black text-[#16A34A]">₹{d.price}</span>
                                </div>
                              </div>

                              {/* RIGHT: ADD BUTTON / QUANTITY STEPPER */}
                              <div className="shrink-0 flex flex-col items-end justify-center">
                                {inCart ? (
                                  <div className="flex items-center space-x-2 bg-[#DCFCE7] border border-[#16A34A] px-2.5 py-1 rounded-xl shadow-xs">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (inCart.qty <= 1) {
                                          setCart(cart.filter(i => i.id !== d.id));
                                        } else {
                                          setCart(cart.map(i => i.id === d.id ? { ...i, qty: i.qty - 1 } : i));
                                        }
                                      }}
                                      className="w-5 h-5 rounded-lg bg-white text-[#16A34A] font-black text-xs flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs font-black text-[#0F172A] px-0.5">{inCart.qty}</span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setCart(cart.map(i => i.id === d.id ? { ...i, qty: i.qty + 1 } : i));
                                      }}
                                      className="w-5 h-5 rounded-lg bg-[#16A34A] text-white font-black text-xs flex items-center justify-center hover:bg-[#15803D] transition cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedDishModal({ ...d, chef: kitchen.chef });
                                      setActiveScreen('dish_detail');
                                    }}
                                    className="px-4 py-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-xs uppercase tracking-wider shadow-xs transition cursor-pointer flex items-center space-x-1"
                                  >
                                    <span>ADD</span>
                                    <span>+</span>
                                  </button>
                                )}
                                <span className="text-[8px] text-slate-400 font-bold mt-0.5">Customizable</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: ABOUT KITCHEN VIEW */}
                  {kitchenTab === 'about' && (
                    <div className="space-y-6 pt-2 animate-fade-in">
                      <div className="space-y-2">
                        <h3 className="text-base font-black text-[#0F172A] flex items-center gap-2">
                          <span>👨‍🍳 About Master Chef {kitchen.chef}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                          Chef {kitchen.chef} brings over 15 years of authentic regional culinary heritage. Specializing in {kitchen.specialty}, every single dish is prepared fresh using cold-pressed oils, hand-ground spices, and 100% natural ingredients—just like home.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                          <span className="text-xs font-black text-[#16A34A] block">🛡️ ONDC & FSSAI Certified</span>
                          <span className="text-xs font-bold text-slate-700 block">License No: 23624032000192</span>
                          <span className="text-[10px] text-slate-500">Inspected & verified for 100% kitchen hygiene.</span>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                          <span className="text-xs font-black text-amber-800 block">📍 Kitchen Address & Hours</span>
                          <span className="text-xs font-bold text-slate-700 block">Plot 42, Miyapur Main Road, Hyderabad</span>
                          <span className="text-[10px] text-slate-500">Open Daily: 7:00 AM – 10:30 PM</span>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-4 flex flex-wrap gap-2">
                        <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-xs">🌿 100% Preservative Free</span>
                        <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-xs">🔥 Packed Hot in Thermal Boxes</span>
                        <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-xs">🛵 20-Min Miyapur Express Delivery</span>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: REVIEWS VIEW */}
                  {kitchenTab === 'reviews' && (
                    <div className="space-y-5 pt-2 animate-fade-in">
                      <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="text-center sm:text-left">
                          <span className="text-4xl font-black text-[#0F172A] block">{kitchen.rating}</span>
                          <div className="text-amber-500 text-base">★★★★★</div>
                          <span className="text-xs text-slate-500 font-bold">Based on 340+ Verified Orders</span>
                        </div>

                        <div className="flex-1 max-w-xs space-y-1 text-xs font-extrabold w-full">
                          <div className="flex items-center space-x-2"><span>5★</span><div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-[#16A34A] h-full w-[88%]"></div></div><span>88%</span></div>
                          <div className="flex items-center space-x-2"><span>4★</span><div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-[#16A34A] h-full w-[9%]"></div></div><span>9%</span></div>
                          <div className="flex items-center space-x-2"><span>3★</span><div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-[#16A34A] h-full w-[3%]"></div></div><span>3%</span></div>
                        </div>

                        <button onClick={() => triggerToast('Review form opened for verified customers')} className="px-4 py-2.5 rounded-2xl bg-[#0F172A] text-white font-extrabold text-xs cursor-pointer hover:bg-slate-800 transition shrink-0">
                          Write a Review ★
                        </button>
                      </div>

                      <div className="space-y-3 divide-y divide-slate-100">
                        <div className="pt-3 first:pt-0 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#16A34A] font-black text-xs flex items-center justify-center">PS</div>
                              <div>
                                <h4 className="text-xs font-black text-[#0F172A]">Priya Sharma</h4>
                                <span className="text-[10px] text-slate-400 font-bold">Verified Buyer • Miyapur</span>
                              </div>
                            </div>
                            <span className="text-xs font-extrabold text-amber-500">★★★★★ (5.0)</span>
                          </div>
                          <p className="text-xs text-slate-600 font-medium">"The food was piping hot! Gongura Pappu tasted authentic just like home cooking. Delivered in under 20 mins."</p>
                        </div>

                        <div className="pt-3 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0284C7] font-black text-xs flex items-center justify-center">AR</div>
                              <div>
                                <h4 className="text-xs font-black text-[#0F172A]">Anand Reddy</h4>
                                <span className="text-[10px] text-slate-400 font-bold">Verified Buyer • Miyapur</span>
                              </div>
                            </div>
                            <span className="text-xs font-extrabold text-amber-500">★★★★★ (5.0)</span>
                          </div>
                          <p className="text-xs text-slate-600 font-medium">"Great portion sizes and authentic spice levels. Super clean packaging."</p>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              </div>
            );
          })()}
        </main>
      )}

        {/* MODE 2: SUBSCRIPTION MEALS MODE (HIGH-IMPACT FULL-PAGE REDESIGN WITH HORIZONTAL SLIDER BUTTON) */}
      {orderMode === 'subscription' && activeScreen === 'home' && !selectedKitchenId && (
        <div className="fixed inset-0 z-50 bg-[#FAF9F6] flex flex-col justify-between p-4 sm:p-8 pb-20 sm:pb-8 overflow-hidden animate-fade-in select-none">
          
          {/* MAIN SCREEN A: 3-SLIDE SUBSCRIPTION SHOWCASE ONBOARDING CARD WITH SWIPE GESTURES */}
          {showSubIntro ? (
            <div
              onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const diff = touchStartX - e.changedTouches[0].clientX;
                if (diff > 40 && subIntroStep < 2) setSubIntroStep(subIntroStep + 1);
                else if (diff < -40 && subIntroStep > 0) setSubIntroStep(subIntroStep - 1);
              }}
              className="max-w-xl mx-auto w-full h-full flex flex-col justify-between overflow-hidden relative"
            >
              
              {/* FIXED TOP HEADER BAR: LOGO, STEP SEGMENTS & SKIP */}
              <div className="shrink-0 space-y-3 pb-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#16A34A] text-white font-black flex items-center justify-center text-sm shadow-md">
                      🥗
                    </div>
                    <span className="text-lg font-black text-[#0F172A] tracking-tight font-serif">TasteNova AI</span>
                  </div>

                  <button
                    onClick={() => setShowSubIntro(false)}
                    className="text-xs font-black text-slate-400 hover:text-[#0F172A] transition cursor-pointer px-3.5 py-1.5 rounded-full hover:bg-slate-200/60 border border-transparent hover:border-slate-200"
                  >
                    Skip to Builder ➔
                  </button>
                </div>

                {/* 3-SEGMENT PROGRESS LINE BAR */}
                <div className="flex items-center space-x-2">
                  {[0, 1, 2].map(idx => (
                    <div
                      key={idx}
                      onClick={() => setSubIntroStep(idx)}
                      className={`h-2 flex-1 rounded-full cursor-pointer transition-all duration-300 ${
                        idx === subIntroStep ? 'bg-[#0F172A] shadow-xs': 'bg-slate-200 hover:bg-slate-300'
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* FLEXIBLE HIGH-IMPACT MIDDLE CONTENT AREA */}
              <div className="flex-1 flex flex-col justify-between py-2 my-auto overflow-y-auto no-scrollbar space-y-4">
                
                {/* SLIDE 1: PERSONAL MEALS, YOUR WAY, ANYTIME */}
                {subIntroStep === 0 && (
                  <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in py-1">
                    <div className="space-y-2">
                      <h1 className="text-3xl sm:text-5xl font-black text-[#0F172A] leading-[1.08] tracking-tight font-serif">
                        Personal<br />
                        Meals, <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full text-xs font-extrabold shadow-xs border border-slate-200 text-slate-700 align-middle">🥗 Welcome to TasteNova</span><br />
                        Your Way,<br />
                        Anytime.
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-500 font-semibold">✨ Master Chef Homestyle Meals • Zero Preservatives • Custom Macros</p>
                    </div>

                    {/* INTERACTIVE MEAL PREFERENCE CHIPS */}
                    <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-0.5">
                      {['🥗 High Protein', '🌾 Low Carb', '🥑 Keto Bowl', '🍃 Pure Veg', '🍗 Chef Specia'].map((chip, idx) => (
                        <span key={idx} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-black text-slate-700 shrink-0 shadow-2xs">
                          {chip}
                        </span>
                      ))}
                    </div>

                    {/* HERO FOOD COLLAGE WITH FLOATING KCAL BADGES & REVIEWS */}
                    <div className="relative w-full flex-1 min-h-[220px] max-h-[300px] rounded-[32px] overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100 border border-emerald-200/80 shadow-xl my-auto">
                      <div className="absolute top-3 left-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-[#0F172A] shadow-md border border-slate-100 flex items-center space-x-1">
                        <span>🔥 150 Kcal</span>
                      </div>
                      <div className="absolute top-3 right-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-[#0F172A] shadow-md border border-slate-100 flex items-center space-x-1">
                        <span>🥗 340 Kcal</span>
                      </div>

                      <div className="absolute bottom-3 left-4 z-10 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-extrabold text-white shadow-md flex items-center space-x-1.5 border border-white/20">
                        <span>⭐ 4.9 (2.4k+ Homestyle Reviews)</span>
                      </div>

                      <img
                        src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                        alt="Fresh Harvest Food Collage"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* HIGHLIGHTS STRIP */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-black pt-1">
                      <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
                        <span className="block text-emerald-600">🚚 Free Express</span>
                        <span className="text-slate-400 font-normal text-[10px]">Slot Delivery</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
                        <span className="block text-amber-600">🔄 Unlimited</span>
                        <span className="text-slate-400 font-normal text-[10px]">Dish Swaps</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
                        <span className="block text-blue-600">⏸️ Pause Anytime</span>
                        <span className="text-slate-400 font-normal text-[10px]">Instant Refunds</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 2: DAILY TRACKING TO STAY ON TRACK */}
                {subIntroStep === 1 && (
                  <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in py-1">
                    <div className="space-y-1">
                      <h1 className="text-3xl sm:text-4xl font-black text-[#0F172A] leading-tight tracking-tight">
                        Daily Tracking To<br />
                        Stay <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#16A34A] text-white text-xs align-middle shadow-xs">🔥</span> On<br />
                        Track
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-500 font-semibold">Real-time Calorie & Macro Target Progress</p>
                    </div>

                    {/* INTERACTIVE CALENDAR STRIP */}
                    <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                      <div className="flex justify-between items-center text-xs font-black text-[#0F172A]">
                        <span className="text-sm">Dec 2025 Calendar</span>
                        <div className="flex items-center space-x-1">
                          <button onClick={() => triggerToast('Previous Month')} className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs">←</button>
                          <button onClick={() => triggerToast('Next Month')} className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs">➔</button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold">
                        {['S 11', 'M 12', 'T 13', 'W 14', 'T 15', 'F 16', 'S 17'].map((day, idx) => (
                          <div
                            key={idx}
                            onClick={() => setSubIntroStep(idx)}
                            className={`py-2 rounded-2xl cursor-pointer transition ${
                              idx === 3 ? 'bg-[#0F172A] text-white font-black shadow-md' : 'text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            {day}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* LIGHT GREEN MACRO PROGRESS CARD */}
                    <div className="bg-[#DCFCE7] rounded-3xl p-4 border border-emerald-300/80 shadow-md space-y-3">
                      <div className="flex items-center justify-between text-xs font-black text-emerald-900">
                        <span className="text-sm">🎯 Daily Target: 1650 Kcal</span>
                        <span className="bg-white px-2.5 py-0.5 rounded-full text-xs font-bold text-emerald-800 shadow-2xs">43% Achieved</span>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 rounded-full border-8 border-[#16A34A] border-t-emerald-200 bg-white flex flex-col items-center justify-center shrink-0 shadow-inner">
                          <span className="text-lg font-black text-[#0F172A]">670</span>
                          <span className="text-[10px] text-slate-400 font-bold">43%</span>
                        </div>

                        <div className="space-y-1.5 text-xs font-black text-[#0F172A] flex-1">
                          <div className="flex justify-between items-center bg-white/80 p-1.5 rounded-xl"><span>🥩 Proteins</span><span className="text-emerald-700">45/165g</span></div>
                          <div className="flex justify-between items-center bg-white/80 p-1.5 rounded-xl"><span>🌾 Carbs</span><span className="text-amber-700">78/140g</span></div>
                          <div className="flex justify-between items-center bg-white/80 p-1.5 rounded-xl"><span>💧 Healthy Fats</span><span className="text-blue-700">15/55g</span></div>
                        </div>
                      </div>
                    </div>

                    {/* TODAY'S SCHEDULED MEALS MINI PREVIEW */}
                    <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between items-center font-black text-[#0F172A]">
                        <span>Today's Deliveries</span>
                        <span className="text-emerald-600 font-bold text-xs">2 Meals Scheduled</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                          <span className="text-amber-600 font-bold block text-[10px]">☀️ LUNCH (12:30 PM)</span>
                          <span className="font-extrabold text-slate-800 truncate block">Paneer Makhani Bowl</span>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                          <span className="text-indigo-600 font-bold block text-[10px]">🌙 DINNER (7:30 PM)</span>
                          <span className="font-extrabold text-slate-800 truncate block">Chicken Quinoa Salad</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 3: PERSONALIZED CUSTOM PLAN */}
                {subIntroStep === 2 && (
                  <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in py-1">
                    <div className="space-y-1">
                      <h1 className="text-3xl sm:text-4xl font-black text-[#0F172A] leading-tight tracking-tight">
                        Personalized<br />
                        Custom Plan
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-500 font-semibold">Crafted by Homestyle Master Chefs</p>
                    </div>

                    {/* MACRO TARGET BADGES + GRILLED CHICKEN PLATE */}
                    <div className="grid grid-cols-2 gap-4 items-center bg-[#F5F3EF] p-4 rounded-3xl border border-stone-200">
                      <div className="space-y-2 text-xs font-black">
                        <div className="flex items-center space-x-2 text-emerald-800">
                          <span className="w-2.5 h-6 rounded-full bg-emerald-500 block"></span>
                          <div><span className="block text-sm font-black">105g</span><span className="text-[10px] text-slate-400 font-normal">Proteins</span></div>
                        </div>
                        <div className="flex items-center space-x-2 text-amber-800">
                          <span className="w-2.5 h-6 rounded-full bg-amber-500 block"></span>
                          <div><span className="block text-sm font-black">130g</span><span className="text-[10px] text-slate-400 font-normal">Carbs</span></div>
                        </div>
                        <div className="flex items-center space-x-2 text-rose-800">
                          <span className="w-2.5 h-6 rounded-full bg-rose-500 block"></span>
                          <div><span className="block text-sm font-black">12g</span><span className="text-[10px] text-slate-400 font-normal">Fat</span></div>
                        </div>
                      </div>

                      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto relative group">
                        <img
                          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
                          alt="Grilled Chicken Bowl"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* INTERACTIVE STEPPERS CARDS */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                          <span>Daily Target</span>
                          <span>🎯</span>
                        </div>
                        <div className="flex items-center justify-between font-black text-sm text-[#0F172A]">
                          <button onClick={() => triggerToast('Adjusted Target')} className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">-</button>
                          <span>2000</span>
                          <button onClick={() => triggerToast('Adjusted Target')} className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">+</button>
                        </div>
                      </div>

                      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                          <span>Daily Meals</span>
                          <span>🥗</span>
                        </div>
                        <div className="flex items-center justify-between font-black text-sm text-[#0F172A]">
                          <button onClick={() => triggerToast('Adjusted Meals')} className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">-</button>
                          <span>3</span>
                          <button onClick={() => triggerToast('Adjusted Meals')} className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer">+</button>
                        </div>
                      </div>
                    </div>

                    {/* PLAN TIER PREVIEW STRIP */}
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs font-black text-[#16A34A]">
                      <div>
                        <span className="block text-[#0F172A] text-xs">Plans starting @ ₹149/meal</span>
                        <span className="text-[10px] text-slate-500 font-semibold">Save up to 15% on Monthly Subscriptions</span>
                      </div>
                      <span className="bg-[#16A34A] text-white px-3 py-1 rounded-xl text-xs shadow-xs">15% OFF</span>
                    </div>
                  </div>
                )}
              </div>

              {/* DYNAMIC HORIZONTAL SLIDER BUTTON THAT DRAGS/SLIDES TO NEXT PAGE */}
              <div className="shrink-0 pt-2 pb-1 w-full z-20">
                <div
                  onClick={() => {
                    if (subIntroStep < 2) setSubIntroStep(subIntroStep + 1);
                    else setShowSubIntro(false);
                  }}
                  className="relative w-full h-14 bg-[#0F172A] rounded-full p-1.5 flex items-center justify-between shadow-2xl border border-slate-800 overflow-hidden cursor-pointer group"
                >
                  
                  {/* Background Slide Progress Bar */}
                  <div
                    className="absolute top-1 bottom-1 left-1 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300 shadow-md pointer-events-none"
                    style={{
                      width: `${((subIntroStep + 1) / 3) * 100}%`,
                      opacity: 0.3
                    }}
                  ></div>

                  {/* Interactive Draggable/Touchable Circle Slider Pill */}
                  <div
                    onTouchStart={(e) => {
                      e.stopPropagation();
                      setSliderDragX(e.touches[0].clientX);
                    }}
                    onTouchEnd={(e) => {
                      e.stopPropagation();
                      const delta = sliderDragX - e.changedTouches[0].clientX;
                      if (delta < -30) {
                        // Swiped right -> proceed next
                        if (subIntroStep < 2) setSubIntroStep(subIntroStep + 1);
                        else setShowSubIntro(false);
                      } else if (delta > 30 && subIntroStep > 0) {
                        // Swiped left -> previous slide
                        setSubIntroStep(subIntroStep - 1);
                      }
                      setSliderDragX(0);
                    }}
                    className="w-11 h-11 rounded-full bg-[#86EFAC] text-[#0F172A] flex items-center justify-center font-black text-base shadow-lg cursor-grab active:cursor-grabbing transition-transform group-hover:scale-105 active:scale-95 shrink-0 z-10"
                  >
                    »
                  </div>

                  {/* Label Text */}
                  <span className="text-white font-black text-xs sm:text-sm tracking-wide z-10 text-center flex-1 px-2 select-none">
                    {subIntroStep === 0 && 'Slide or Tap for Calorie Tracking ➔'}
                    {subIntroStep === 1 && 'Slide or Tap for Custom Plans ➔'}
                    {subIntroStep === 2 && 'Get Started & Build Plan ➔'}
                  </span>

                  {/* Right Step Indicator Icon */}
                  <div className="w-11 h-11 rounded-full border border-slate-700 bg-slate-900/60 text-emerald-400 flex items-center justify-center text-xs font-black shrink-0 z-10 hover:border-emerald-400 transition">
                    {subIntroStep === 2 ? '✓' : `0${subIntroStep + 1}/03`}
                  </div>

                </div>
              </div>

            </div>
          ) : (
            
            /* DEDICATED SUBSCREEN: 5-STEP PLAN BUILDER WITH SMOOTH SCROLLING TILL CHECKOUT */
            <div className="max-w-2xl mx-auto w-full h-full bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-4 sm:p-6 flex flex-col justify-between animate-fade-in-up">
              
              {/* FIXED SUBSCREEN HEADER WITH PROMINENT BACK BUTTON & LIVE PRICE */}
              <div className="shrink-0 border-b border-slate-100 pb-3 space-y-2.5">
                
                {/* Back Option Button Bar */}
                <div className="flex items-center justify-between gap-4">
                  <button
                    onClick={() => setShowSubIntro(true)}
                    className="px-3.5 py-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-extrabold text-xs shadow-xs transition cursor-pointer flex items-center space-x-2 border border-slate-200"
                  >
                    <span className="text-sm">←</span>
                    <span>Back to Dashboard</span>
                  </button>

                  <div className="text-right">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Estimated Total</span>
                    <span className="text-lg font-black text-[#16A34A]">₹{dynamicSubGrandTotal}</span>
                  </div>
                </div>

                {/* Subscreen Step Title */}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full border border-emerald-200">
                      STEP {subBuilderStep} OF 5
                    </span>
                  </div>

                  {/* UNTRUNCATED SCROLLABLE STEPPER PILLS */}
                  <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pt-2 pb-1">
                    {[
                      { step: 1, label: '1. Duration' },
                      { step: 2, label: '2. Bowl Tier' },
                      { step: 3, label: '3. Slots & Address' },
                      { step: 4, label: '4. 7-Day Menu' },
                      { step: 5, label: '5. Checkout' }
                    ].map(item => (
                      <button
                        key={item.step}
                        onClick={() => setSubBuilderStep(item.step)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          subBuilderStep === item.step
                            ? 'bg-[#0F172A] text-white shadow-md'
                            : item.step < subBuilderStep
                            ? 'bg-[#DCFCE7] text-[#16A34A] border border-emerald-200'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <h2 className="text-lg sm:text-xl font-black text-[#0F172A] tracking-tight mt-1">
                    {subBuilderStep === 1 && 'Step 1: Select Plan Duration'}
                    {subBuilderStep === 2 && 'Step 2: Select Bowl Tier'}
                    {subBuilderStep === 3 && 'Step 3: Delivery Slots & Addresses'}
                    {subBuilderStep === 4 && 'Step 4: 7-Day Menu & Dish Swaps'}
                    {subBuilderStep === 5 && 'Step 5: Itemized Checkout & Payment'}
                  </h2>
                </div>
              </div>

              {/* DEDICATED FLEX-1 SCROLLABLE STEP CONTENT CONTAINER */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-4 pr-1">

            {/* MAIN SCREEN STEP 1: PLAN DURATION */}
            {subBuilderStep === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-[#0F172A]">Choose Plan Length & Meal Rates</h3>
                  <p className="text-xs text-slate-500 font-medium">Transparent per-meal pricing. Swap dishes or pause anytime with wallet refunds.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Trial Plan */}
                  <div
                    onClick={() => { setSelectedSubDuration('trial'); }}
                    className={`rounded-3xl p-5 bg-white border-2 transition-all space-y-3 cursor-pointer relative ${
                      selectedSubDuration === 'trial' ? 'border-[#16A34A] bg-[#DCFCE7]/20 shadow-lg' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-base font-black text-[#0F172A]">Trial Plan</h3>
                        <span className="text-xs font-semibold text-slate-500">4 Days • 4 to 8 Meals</span>
                      </div>
                      <span className="text-[10px] font-black text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">Standard Rate</span>
                    </div>

                    <div className="bg-white p-3 rounded-2xl border border-slate-100 space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Per Bowl Rate:</span>
                        <span className="text-sm font-black text-[#16A34A]">₹{currentTierObj.price}/bowl</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Base Total:</span>
                        <span className="text-base font-black text-[#0F172A]">₹{currentTierObj.price * 4 * (selectedDeliverySlot === 'both' ? 2 : 1)}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium leading-tight">Great for trying out master chef homestyle bowls.</p>
                  </div>

                  {/* Weekly Plan */}
                  <div
                    onClick={() => { setSelectedSubDuration('weekly'); }}
                    className={`rounded-3xl p-5 bg-white border-2 transition-all space-y-3 cursor-pointer relative ${
                      selectedSubDuration === 'weekly' ? 'border-[#16A34A] bg-[#DCFCE7]/20 shadow-lg' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-base font-black text-[#0F172A]">Weekly Plan</h3>
                        <span className="text-xs font-semibold text-slate-500">6 Days • 6 to 12 Meals</span>
                      </div>
                      <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">5% SAVINGS</span>
                    </div>

                    <div className="bg-white p-3 rounded-2xl border border-slate-100 space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Per Bowl Rate:</span>
                        <span className="text-sm font-black text-[#16A34A]">₹{Math.round(currentTierObj.price * 0.95)}/bowl</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Base Total:</span>
                        <span className="text-base font-black text-[#0F172A]">₹{Math.round(currentTierObj.price * 6 * (selectedDeliverySlot === 'both' ? 2 : 1) * 0.95)}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium leading-tight">Best for work weeks with free dish swaps included.</p>
                  </div>

                  {/* Monthly Plan */}
                  <div
                    onClick={() => { setSelectedSubDuration('monthly'); }}
                    className={`rounded-3xl p-5 bg-white border-2 transition-all space-y-3 cursor-pointer relative ${
                      selectedSubDuration === 'monthly' ? 'border-[#16A34A] bg-[#DCFCE7]/30 ring-2 ring-[#16A34A]/30 shadow-xl' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-base font-black text-[#0F172A]">Monthly Plan</h3>
                        <span className="text-xs font-semibold text-slate-500">26 Days • 26 to 52 Meals</span>
                      </div>
                      <span className="text-[10px] font-black text-white bg-[#16A34A] px-2.5 py-0.5 rounded-full">15% MAX SAVINGS</span>
                    </div>

                    <div className="bg-white p-3 rounded-2xl border border-slate-100 space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Per Bowl Rate:</span>
                        <span className="text-sm font-black text-[#16A34A]">₹{Math.round(currentTierObj.price * 0.85)}/bowl</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-500">Base Total:</span>
                        <span className="text-base font-black text-[#0F172A]">₹{Math.round(currentTierObj.price * 26 * (selectedDeliverySlot === 'both' ? 2 : 1) * 0.85)}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium leading-tight">Lowest per-meal cost with unlimited pauses & swaps.</p>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setSubBuilderStep(2)}
                    className="px-8 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition cursor-pointer flex items-center space-x-2"
                  >
                    <span>Next: Select Bowl Tier</span>
                    <span>➔</span>
                  </button>
                </div>
              </div>
            )}

            {/* MAIN SCREEN STEP 2: BOWL TIER SELECTION */}
            {subBuilderStep === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-[#0F172A]">Select Bowl Portion Tier & Rates</h3>
                  <p className="text-xs text-slate-500 font-medium">Choose your portion size. Each tier has a fixed base per-meal bowl price.</p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {Object.values(bowlTiers).map(tier => (
                    <div
                      key={tier.id}
                      onClick={() => setSelectedBowlTier(tier.id)}
                      className={`rounded-2xl border-2 p-5 bg-white flex items-center justify-between cursor-pointer transition ${
                        selectedBowlTier === tier.id ? 'border-[#16A34A] bg-[#DCFCE7]/40 shadow-md' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-black text-base text-[#0F172A]">{tier.name}</span>
                          <span className="text-[10px] font-extrabold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-md">{tier.tag}</span>
                        </div>
                        <span className="text-xs font-semibold text-slate-500 block">{tier.protein} • Complete 3-Course Homestyle Box</span>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-black text-xl text-[#16A34A]">₹{tier.price}</div>
                        <span className="text-[10px] text-slate-400 font-bold block">per meal bowl</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button onClick={() => setSubBuilderStep(1)} className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-extrabold text-xs cursor-pointer">
                    ← Back: Duration
                  </button>
                  <button onClick={() => setSubBuilderStep(3)} className="px-8 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center space-x-2">
                    <span>Next: Delivery Slots & Addresses</span>
                    <span>➔</span>
                  </button>
                </div>
              </div>
            )}

            {/* MAIN SCREEN STEP 3: DELIVERY SLOTS & ADDRESS ALLOCATION */}
            {subBuilderStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-[#0F172A]">Delivery Slots & Slot Addresses</h3>
                  <p className="text-xs text-slate-500 font-medium">Assign separate delivery slots and addresses for Lunch vs. Dinner.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setSelectedDeliverySlot('lunch')}
                    className={`p-5 rounded-2xl border-2 text-left space-y-2 cursor-pointer transition ${
                      selectedDeliverySlot === 'lunch' ? 'border-[#16A34A] bg-[#DCFCE7]/40 shadow-md' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <Sun className="h-6 w-6 text-amber-500" />
                    <div>
                      <span className="text-sm font-black text-[#0F172A] block">Lunch Only</span>
                      <span className="text-xs text-[#16A34A] font-extrabold block">1 Bowl / Day @ ₹{currentTierObj.price}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium block">12:00 PM – 2:00 PM Express Delivery</span>
                  </button>

                  <button
                    onClick={() => setSelectedDeliverySlot('dinner')}
                    className={`p-5 rounded-2xl border-2 text-left space-y-2 cursor-pointer transition ${
                      selectedDeliverySlot === 'dinner' ? 'border-[#16A34A] bg-[#DCFCE7]/40 shadow-md' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <Moon className="h-6 w-6 text-indigo-500" />
                    <div>
                      <span className="text-sm font-black text-[#0F172A] block">Dinner Only</span>
                      <span className="text-xs text-[#16A34A] font-extrabold block">1 Bowl / Day @ ₹{currentTierObj.price}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium block">7:00 PM – 9:00 PM Express Delivery</span>
                  </button>

                  <button
                    onClick={() => setSelectedDeliverySlot('both')}
                    className={`p-5 rounded-2xl border-2 text-left space-y-2 cursor-pointer transition ${
                      selectedDeliverySlot === 'both' ? 'border-[#16A34A] bg-[#DCFCE7]/40 shadow-md' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <Zap className="h-6 w-6 text-[#16A34A]" />
                    <div>
                      <span className="text-sm font-black text-[#0F172A] block">Both Meals</span>
                      <span className="text-xs text-[#16A34A] font-extrabold block">2 Bowls / Day @ ₹{currentTierObj.price * 2}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium block">Lunch & Dinner Dual Slot Delivery</span>
                  </button>
                </div>

                {/* SLOT ADDRESS ALLOCATION CARD */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">📍 Slot Delivery Addresses</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                    {(selectedDeliverySlot === 'lunch' || selectedDeliverySlot === 'both') && (
                      <div className="bg-white p-3.5 rounded-xl border-2 border-emerald-200 flex items-center justify-between shadow-2xs">
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="text-[#16A34A] font-extrabold block text-[11px] uppercase">☀️ Lunch Delivery Address:</span>
                          <span className="text-xs font-black text-[#0F172A] block truncate">{subLunchAddress}</span>
                        </div>
                        <button
                          onClick={() => {
                            setCustomAddressInput('');
                            setAddressPickerModalSlot('lunch');
                          }}
                          className="text-xs font-black text-[#16A34A] bg-[#DCFCE7] px-3 py-1.5 rounded-xl hover:bg-emerald-200 transition cursor-pointer border border-emerald-300 shrink-0"
                        >
                          Change 📍
                        </button>
                      </div>
                    )}

                    {(selectedDeliverySlot === 'dinner' || selectedDeliverySlot === 'both') && (
                      <div className="bg-white p-3.5 rounded-xl border-2 border-indigo-200 flex items-center justify-between shadow-2xs">
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="text-indigo-600 font-extrabold block text-[11px] uppercase">🌙 Dinner Delivery Address:</span>
                          <span className="text-xs font-black text-[#0F172A] block truncate">{subDinnerAddress}</span>
                        </div>
                        <button
                          onClick={() => {
                            setCustomAddressInput('');
                            setAddressPickerModalSlot('dinner');
                          }}
                          className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl hover:bg-indigo-100 transition cursor-pointer border border-indigo-200 shrink-0"
                        >
                          Change 📍
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button onClick={() => setSubBuilderStep(2)} className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-extrabold text-xs cursor-pointer">
                    ← Back: Bowl Tier
                  </button>
                  <button onClick={() => setSubBuilderStep(4)} className="px-8 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center space-x-2">
                    <span>Next: 7-Day Menu Calendar</span>
                    <span>➔</span>
                  </button>
                </div>
              </div>
            )}

            {/* MAIN SCREEN STEP 4: 7-DAY MENU CALENDAR & DISH SWAPPER */}
            {subBuilderStep === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-black text-[#0F172A]">7-Day Menu Calendar & Dish Prices</h3>
                    <p className="text-xs text-slate-500 font-medium">Every dish shows base meal credit + dish surcharge & add-on breakdown.</p>
                  </div>
                  <button onClick={() => setSampleMenuModal(true)} className="text-xs font-black text-[#16A34A] bg-[#DCFCE7] px-3 py-1.5 rounded-full cursor-pointer hover:bg-emerald-200 transition shrink-0 border border-emerald-300">
                    View Full 7-Day Menu 📋
                  </button>
                </div>

                <div className="space-y-3 max-h-[450px] overflow-y-auto no-scrollbar pr-1">
                  {calendarSchedule.slice(0, currentDurationObj.days).map((day, dIdx) => (
                    <div key={dIdx} className={`bg-white rounded-2xl border-2 p-4 space-y-3 transition ${day.isPaused ? 'opacity-60 border-slate-200' : 'border-slate-200'}`}>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-black text-white bg-[#0F172A] px-2.5 py-0.5 rounded-full">{day.dayLabel || `Day ${dIdx + 1}`}</span>
                          <span className="text-xs font-extrabold text-[#0F172A]">{day.dateStr}</span>
                        </div>

                        <button onClick={() => togglePauseDay(dIdx)} className="text-xs font-black text-amber-600 hover:underline cursor-pointer">
                          {day.isPaused ? '▶ Resume Day' : '⏸ Pause Day (-' + (currentTierObj.price * (selectedDeliverySlot === 'both' ? 2 : 1)) + ' Refund)'}
                        </button>
                      </div>

                      {!day.isPaused && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Lunch Slot */}
                          {(selectedDeliverySlot === 'lunch' || selectedDeliverySlot === 'both') && (
                            <div className="bg-[#F8FAFC] p-3 rounded-xl border border-slate-200 space-y-2">
                              <div className="flex items-center justify-between text-xs font-extrabold">
                                <span className="text-amber-600 flex items-center gap-1"><Sun className="h-3.5 w-3.5" /> LUNCH BOWL</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-black text-[#16A34A] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                    ₹{currentTierObj.price + (day.lunchDish?.surcharge || 0)}
                                  </span>
                                  <button onClick={() => setSwapDishModal({ dateIndex: dIdx, slot: 'lunch' })} className="text-[#16A34A] cursor-pointer">Swap 🔄</button>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <img src={day.lunchDish?.photo} alt={day.lunchDish?.name} className="w-10 h-10 rounded-lg object-cover" />
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-xs font-black text-[#0F172A] truncate">{day.lunchDish?.name}</h4>
                                  <div className="flex items-center space-x-1.5 text-[10px]">
                                    <span className="text-slate-500 font-bold">{day.lunchDish?.chef}</span>
                                    {day.lunchDish?.surcharge > 0 && (
                                      <span className="text-amber-600 font-black">+₹{day.lunchDish?.surcharge} Gourmet</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Dinner Slot */}
                          {(selectedDeliverySlot === 'dinner' || selectedDeliverySlot === 'both') && (
                            <div className="bg-[#F8FAFC] p-3 rounded-xl border border-slate-200 space-y-2">
                              <div className="flex items-center justify-between text-xs font-extrabold">
                                <span className="text-indigo-600 flex items-center gap-1"><Moon className="h-3.5 w-3.5" /> DINNER BOWL</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-black text-[#16A34A] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                    ₹{currentTierObj.price + (day.dinnerDish?.surcharge || 0)}
                                  </span>
                                  <button onClick={() => setSwapDishModal({ dateIndex: dIdx, slot: 'dinner' })} className="text-[#16A34A] cursor-pointer">Swap 🔄</button>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <img src={day.dinnerDish?.photo} alt={day.dinnerDish?.name} className="w-10 h-10 rounded-lg object-cover" />
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-xs font-black text-[#0F172A] truncate">{day.dinnerDish?.name}</h4>
                                  <div className="flex items-center space-x-1.5 text-[10px]">
                                    <span className="text-slate-500 font-bold">{day.dinnerDish?.chef}</span>
                                    {day.dinnerDish?.surcharge > 0 && (
                                      <span className="text-amber-600 font-black">+₹{day.dinnerDish?.surcharge} Gourmet</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button onClick={() => setSubBuilderStep(3)} className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-extrabold text-xs cursor-pointer">
                    ← Back: Delivery Slots
                  </button>
                  <button onClick={() => setSubBuilderStep(5)} className="px-8 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center space-x-2">
                    <span>Next: Itemized Checkout</span>
                    <span>➔</span>
                  </button>
                </div>
              </div>
            )}

            {/* MAIN SCREEN STEP 5: ITEMIZED CHECKOUT & RECEIPT */}
            {subBuilderStep === 5 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-[#0F172A]">Itemized Subscription Cost Summary</h3>
                  <p className="text-xs text-slate-500 font-medium">Complete breakdown of base bowls, dish surcharges, add-ons & volume savings.</p>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <div>
                      <span className="font-bold text-slate-600 block">Base Bowl Credits ({totalMealSlotsCount} Bowls)</span>
                      <span className="text-[10px] text-slate-400">{totalMealSlotsCount} Meals @ ₹{currentTierObj.price}/bowl</span>
                    </div>
                    <span className="font-black text-[#0F172A]">₹{baseBowlsCost}</span>
                  </div>
                  {activeSurchargesTotal > 0 && (
                    <div className="flex justify-between py-1 border-b border-slate-200 text-amber-600">
                      <span className="font-bold">Gourmet Dish Premium Surcharges</span>
                      <span className="font-black">+₹{activeSurchargesTotal}</span>
                    </div>
                  )}
                  {activeAddonsTotal > 0 && (
                    <div className="flex justify-between py-1 border-b border-slate-200 text-emerald-600">
                      <span className="font-bold">Daily Add-ons (Phulkas/Buttermilk/Sweets)</span>
                      <span className="font-black">+₹{activeAddonsTotal}</span>
                    </div>
                  )}
                  {volumeDiscountAmount > 0 && (
                    <div className="flex justify-between py-1 border-b border-slate-200 text-[#16A34A]">
                      <span className="font-bold">Plan Volume Savings ({currentDurationObj.discountPct}%)</span>
                      <span className="font-black">-₹{volumeDiscountAmount}</span>
                    </div>
                  )}
                  {goldDiscountAmount > 0 && (
                    <div className="flex justify-between py-1 border-b border-slate-200 text-amber-600">
                      <span className="font-bold">TasteNova Gold Membership Discount (10%)</span>
                      <span className="font-black">-₹{goldDiscountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-3 text-base font-black border-t-2 border-slate-300">
                    <span>Total Payable Amount</span>
                    <span className="text-[#16A34A]">₹{dynamicSubGrandTotal}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button onClick={() => setSubBuilderStep(4)} className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-extrabold text-xs cursor-pointer">
                    ← Back: Menu Calendar
                  </button>
                  <button
                    onClick={() => {
                      const subCartItem = {
                        id: `sub_plan_${Date.now()}`,
                        name: `${currentTierObj.name} (${selectedSubDuration.toUpperCase()} Plan)`,
                        price: dynamicSubGrandTotal,
                        qty: 1,
                        photo: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80',
                        isSubscription: true,
                        tier: currentTierObj.name,
                        duration: selectedSubDuration,
                        slots: selectedDeliverySlot,
                        kitchenName: 'TasteNova Master Chef Central Kitchen'
                      };
                      setCart([subCartItem]);
                      setActiveScreen('cart');
                      triggerToast(`Subscription Plan Added! Proceeding to Payment Checkout (₹${dynamicSubGrandTotal}).`);
                    }}
                    className="px-8 py-4 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl cursor-pointer"
                  >
                    PROCEED TO PAY & START SUBSCRIPTION (₹{dynamicSubGrandTotal}) ➔
                  </button>
                </div>
              </div>
            )}

              </div>
            </div>
          )}

        </div>
      )}

      {/* REAL WORLD DEDICATED SEARCH SCREEN VIEW */}
      {activeScreen === 'search' && (
        <main className="max-w-4xl mx-auto px-4 md:px-8 pt-4 pb-32 space-y-6 animate-fade-in-up">
          {/* SEARCH INPUT BOX */}
          <div className="bg-white rounded-3xl p-4 border-2 border-[#16A34A] shadow-md flex items-center space-x-3">
            <Search className="h-5 w-5 text-[#16A34A] shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search for Biryani, Thalis, Momos, Parathas, Desserts..."
              className="flex-1 text-sm font-extrabold text-[#0F172A] outline-none bg-transparent"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* QUICK CATEGORY FILTER TAGS */}
          <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
            {['All', 'Veg Only', 'Non-Veg', '★ 4.5+ Rating', 'Biryani', 'Thali', 'Chinese', 'Desserts'].map(tag => (
              <button
                key={tag}
                onClick={() => {
                  if (tag === 'All') { setSearchVegFilter('all'); setSearchRatingFilter('all'); setSearchQuery(''); }
                  else if (tag === 'Veg Only') setSearchVegFilter('veg');
                  else if (tag === 'Non-Veg') setSearchVegFilter('nonveg');
                  else if (tag === '★ 4.5+ Rating') setSearchRatingFilter('4.5');
                  else setSearchQuery(tag);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer shrink-0 ${
                  (tag === 'Veg Only' && searchVegFilter === 'veg') || (tag === 'Non-Veg' && searchVegFilter === 'nonveg') || (tag === '★ 4.5+ Rating' && searchRatingFilter === '4.5')
                    ? 'bg-[#16A34A] text-white border-[#16A34A]'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#16A34A]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* SEARCH RESULTS GRID */}
          <div className="space-y-4">
            <h3 className="text-base font-black text-[#0F172A]">Matching Dishes & Kitchens</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {kitchens.flatMap(k => k.dishes.map(d => ({ ...d, kitchenName: k.name, kitchenId: k.id, rating: k.rating }))).filter(d => {
                const q = searchQuery.toLowerCase();
                const matchesQuery = !searchQuery || d.name.toLowerCase().includes(q) || d.kitchenName.toLowerCase().includes(q) || (d.category || '').toLowerCase().includes(q);
                const matchesVeg = searchVegFilter === 'all' || (searchVegFilter === 'veg' && d.isVeg) || (searchVegFilter === 'nonveg' && !d.isVeg);
                const matchesRating = searchRatingFilter === 'all' || (searchRatingFilter === '4.5' && d.rating >= 4.5);
                return matchesQuery && matchesVeg && matchesRating;
              }).map(dish => {
                const parentKitchen = kitchens.find(k => k.id === dish.kitchenId) || kitchens[0];
                return (
                  <div
                    key={`${dish.kitchenId}_${dish.id}`}
                    onClick={() => {
                      setSelectedKitchenId(dish.kitchenId);
                      setActiveScreen('kitchen_detail');
                      triggerToast(`Redirecting to ${dish.kitchenName} Menu...`);
                    }}
                    className="bg-white rounded-3xl p-4 border border-[#E2E8F0] flex items-center justify-between space-x-3 shadow-2xs hover:border-[#16A34A] hover:shadow-md transition cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <img src={dish.photo} alt={dish.name} className="w-16 h-16 rounded-2xl object-cover shrink-0 group-hover:scale-105 transition duration-300" />
                      <div className="min-w-0 space-y-0.5 flex-1">
                        <div className="flex items-center space-x-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dish.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                          <h4 className="text-xs font-black text-[#0F172A] truncate group-hover:text-[#16A34A] transition">{dish.name}</h4>
                        </div>
                        <p className="text-[10px] font-extrabold text-[#64748B] truncate">👨‍🍳 {dish.kitchenName}</p>
                        <div className="flex items-center space-x-2 pt-0.5">
                          <span className="text-xs font-black text-[#16A34A]">₹{dish.price}</span>
                          <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">★ {dish.rating}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedKitchenId(dish.kitchenId);
                        setActiveScreen('kitchen_detail');
                        triggerToast(`Redirecting to ${dish.kitchenName} Menu...`);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#16A34A] text-white font-black text-xs hover:bg-[#15803D] transition cursor-pointer shrink-0 shadow-xs flex items-center space-x-1"
                    >
                      <span>GO TO KITCHEN</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 1: ADVANCED PROFILE & ACCOUNT HUB */}
      {activeScreen === 'profile' && (
        <main className="max-w-2xl mx-auto px-4 md:px-8 pt-6 pb-32 space-y-6 animate-fade-in-up">
          {/* PROFILE USER BANNER CARD WITH LIVE EDIT BUTTON & DIETARY PREFERENCES */}
          <div className="bg-gradient-to-r from-[#D97706] to-[#DC2626] rounded-3xl p-6 text-white space-y-4 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-black">{userUser.name}</h1>
                  <button
                    onClick={() => {
                      setEditFormName(userUser.name);
                      setEditFormPhone(userUser.phone);
                      setEditFormEmail(userUser.email);
                      setEditFormDiet(userUser.dietPreference);
                      setEditFormSpice(userUser.spiceLevel);
                      setIsEditingProfile(true);
                    }}
                    className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition cursor-pointer"
                    title="Edit Name & Details"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-amber-100 font-bold mt-0.5">{userUser.phone} • {userUser.email}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-[10px] font-black bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-white border border-white/30">
                    {userUser.dietPreference}
                  </span>
                  <span className="text-[10px] font-black bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-white border border-white/30">
                    {userUser.spiceLevel}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setEditFormName(userUser.name);
                    setEditFormPhone(userUser.phone);
                    setEditFormEmail(userUser.email);
                    setEditFormDiet(userUser.dietPreference);
                    setEditFormSpice(userUser.spiceLevel);
                    setIsEditingProfile(true);
                  }}
                  className="hidden sm:inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-xs text-xs font-black text-white border border-white/40 cursor-pointer transition"
                >
                  <span>Edit Profile</span>
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-lg font-black shrink-0">
                  {userUser.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs">
              <span className="font-extrabold flex items-center gap-1">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>TasteNova Gold ACTIVE</span>
              </span>
              <span className="font-black bg-white text-[#D97706] px-3 py-1 rounded-full text-[11px]">
                ₹198 saved in 43 days
              </span>
            </div>
          </div>

          {/* PROMINENT MODE SWITCHER TOGGLE CARD ON PROFILE PAGE */}
          <div className="bg-white p-3.5 rounded-3xl border border-slate-200 shadow-md space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Active Ordering Mode</span>
              <span className="text-[10px] font-extrabold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full border border-emerald-200">
                {orderMode === 'instant' ? '⚡ Instant Delivery' : '🥗 Subscription Plan'}
              </span>
            </div>

            {/* 2-Segment Mode Toggle Bar */}
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => {
                  setOrderMode('instant');
                  setActiveScreen('home');
                  triggerToast('Switched to Instant Food Delivery Mode');
                }}
                className={`py-3 px-4 rounded-xl font-black text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  orderMode === 'instant'
                    ? 'bg-[#16A34A] text-white shadow-md ring-2 ring-emerald-400/30'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <span className="text-sm">⚡</span>
                <span>Instant Order</span>
              </button>

              <button
                onClick={() => {
                  setOrderMode('subscription');
                  setActiveScreen('home');
                  setShowSubIntro(true);
                  triggerToast('Switched to Subscription Meal Plans');
                }}
                className={`py-3 px-4 rounded-xl font-black text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  orderMode === 'subscription'
                    ? 'bg-[#0F172A] text-white shadow-md ring-2 ring-slate-400/30'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <span className="text-sm">🥗</span>
                <span>Subscription Meals</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button onClick={() => setActiveScreen('saved_addresses')} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] space-y-2 hover:border-[#16A34A] transition text-left cursor-pointer shadow-2xs group">
              <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center"><MapPin className="h-5 w-5" /></div>
              <div><span className="text-xs font-extrabold text-[#0F172A] block group-hover:text-[#16A34A]">Saved Address</span><span className="text-[10px] font-semibold text-[#64748B]">{savedAddresses.length} saved</span></div>
            </button>

            <button onClick={() => setActiveScreen('payment_modes')} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] space-y-2 hover:border-[#16A34A] transition text-left cursor-pointer shadow-2xs group">
              <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center"><CreditCard className="h-5 w-5" /></div>
              <div><span className="text-xs font-extrabold text-[#0F172A] block group-hover:text-[#16A34A]">Payment Modes</span><span className="text-[10px] font-semibold text-[#64748B]">UPI & Cards</span></div>
            </button>

            <button onClick={() => setActiveScreen('tastenova_wallet')} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] space-y-2 hover:border-[#16A34A] transition text-left cursor-pointer shadow-2xs group">
              <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center"><RotateCcw className="h-5 w-5" /></div>
              <div><span className="text-xs font-extrabold text-[#0F172A] block group-hover:text-[#16A34A]">My Refunds</span><span className="text-[10px] font-semibold text-[#64748B]">Instant</span></div>
            </button>

            <button onClick={() => setActiveScreen('tastenova_wallet')} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] space-y-2 hover:border-[#16A34A] transition text-left cursor-pointer shadow-2xs group">
              <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center"><Wallet className="h-5 w-5" /></div>
              <div><span className="text-xs font-extrabold text-[#0F172A] block group-hover:text-[#16A34A]">TasteNova Money</span><span className="text-[10px] font-black text-[#16A34A]">₹{userUser.walletBalance} Bal</span></div>
            </button>
          </div>

          {/* FEATURED SUBSCRIPTION MEAL PLAN CARD IN PROFILE */}
          <div
            onClick={() => {
              setOrderMode('subscription');
              setActiveScreen('home');
              setShowSubIntro(true);
            }}
            className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-5 text-white space-y-3 shadow-xl cursor-pointer hover:shadow-2xl transition border border-emerald-500 relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center font-black text-base shadow-inner">
                  🥗
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-black tracking-tight">Subscription Meal Plans</h3>
                    <span className="text-[10px] font-extrabold bg-[#86EFAC] text-[#0F172A] px-2 py-0.5 rounded-full">ACTIVE</span>
                  </div>
                  <p className="text-xs text-emerald-100 font-medium">Personalized 4, 6 & 26 Day Homestyle Plans</p>
                </div>
              </div>
              
              <div className="px-3.5 py-2 rounded-2xl bg-white text-[#0F172A] font-black text-xs group-hover:scale-105 transition shadow-md flex items-center space-x-1 shrink-0">
                <span>Manage Plan</span>
                <span>➔</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-emerald-500/60 text-[11px] font-bold">
              <div className="bg-white/10 p-2 rounded-xl">
                <span className="block text-emerald-200 text-[9px] uppercase">Active Plan</span>
                <span className="text-white font-black">Executive ₹199</span>
              </div>
              <div className="bg-white/10 p-2 rounded-xl">
                <span className="block text-emerald-200 text-[9px] uppercase">Next Delivery</span>
                <span className="text-white font-black">Tomorrow 12:30 PM</span>
              </div>
              <div className="bg-white/10 p-2 rounded-xl">
                <span className="block text-emerald-200 text-[9px] uppercase">Swaps Left</span>
                <span className="text-white font-black">Unlimited</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#E2E8F0] divide-y divide-slate-100 shadow-xs overflow-hidden">
            <div onClick={() => setActiveScreen('payment_modes')} className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center space-x-3"><CreditCard className="h-5 w-5 text-slate-600" /><span className="text-xs font-extrabold text-[#0F172A]">TasteNova HDFC Bank Credit Card</span></div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>

            <div onClick={() => triggerToast('My Vouchers code: TASTE50 Applied!')} className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center space-x-3"><Tag className="h-5 w-5 text-slate-600" /><span className="text-xs font-extrabold text-[#0F172A]">My Vouchers & Coupons</span></div>
              <span className="text-[10px] font-black text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full">3 Active</span>
            </div>

            <div onClick={() => triggerToast('Tax statement downloaded to device!')} className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center space-x-3"><FileText className="h-5 w-5 text-slate-600" /><span className="text-xs font-extrabold text-[#0F172A]">Account Statements & Invoices</span></div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>

            <div onClick={() => setActiveScreen('order_history')} className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center space-x-3"><Heart className="h-5 w-5 text-slate-600" /><span className="text-xs font-extrabold text-[#0F172A]">Favourites & Saved Kitchens</span></div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>

            <div onClick={() => setActiveScreen('order_history')} className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer">
              <div className="flex items-center space-x-3"><ShoppingBag className="h-5 w-5 text-slate-600" /><span className="text-xs font-extrabold text-[#0F172A]">Browse Past Orders</span></div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowGoogleChooserModal(true)}
              className="flex-1 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#16A34A] text-[#0F172A] font-extrabold text-xs flex items-center justify-center space-x-2 shadow-xs cursor-pointer transition hover:bg-emerald-50"
            >
              <span>🔴</span>
              <span>Switch Google Account</span>
            </button>
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setShowAuthModal(true);
                triggerToast('Logged out of TasteNova account');
              }}
              className="px-4 py-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 font-extrabold text-xs flex items-center justify-center space-x-1 shadow-xs cursor-pointer hover:bg-rose-100 transition"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </div>

          <button onClick={() => setActiveScreen('order_history')} className="w-full py-4 rounded-2xl bg-[#0F172A] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl cursor-pointer">BROWSE PAST ORDERS ➔</button>
        </main>
      )}

      {/* SCREEN 2: SAVED ADDRESSES MANAGER */}
      {activeScreen === 'saved_addresses' && (
        <main className="max-w-xl mx-auto px-4 pt-4 pb-32 space-y-6 animate-fade-in-up">
          {renderSubHeader('Select Delivery Location', 'Doorstep delivery near Miyapur', 'profile')}

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleUseCurrentLocation}
              disabled={isGeolocating}
              className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white text-center space-y-1.5 hover:border-[#16A34A] cursor-pointer transition shadow-2xs group"
            >
              <Navigation className={`h-5 w-5 text-[#16A34A] mx-auto ${isGeolocating ? 'animate-spin' : 'group-hover:scale-110'}`} />
              <span className="text-[11px] font-extrabold text-[#0F172A] block">{isGeolocating ? 'Locating...' : 'Use Current GPS'}</span>
            </button>

            <button
              onClick={() => setShowAddAddressModal(true)}
              className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white text-center space-y-1.5 hover:border-[#16A34A] cursor-pointer transition shadow-2xs group"
            >
              <Plus className="h-5 w-5 text-amber-600 mx-auto group-hover:scale-110" />
              <span className="text-[11px] font-extrabold text-[#0F172A] block">Add New Address</span>
            </button>

            <button
              onClick={() => triggerToast('Address request link copied to clipboard!')}
              className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white text-center space-y-1.5 hover:border-[#16A34A] cursor-pointer transition shadow-2xs group"
            >
              <MessageSquare className="h-5 w-5 text-emerald-600 mx-auto group-hover:scale-110" />
              <span className="text-[11px] font-extrabold text-[#0F172A] block">Request Address</span>
            </button>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-[#64748B] tracking-wider">YOUR SAVED ADDRESSES ({savedAddresses.length})</span>
            <div className="bg-white rounded-3xl border border-[#E2E8F0] divide-y divide-slate-100 shadow-xs overflow-hidden">
              {savedAddresses.map(addr => (
                <div
                  key={addr.id}
                  onClick={() => handleSelectAddress(addr)}
                  className={`p-4 flex items-start justify-between cursor-pointer transition ${addr.isSelected ? 'bg-[#DCFCE7]/40 border-l-4 border-l-[#16A34A]' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="p-2 rounded-xl bg-slate-100 text-[#0F172A] shrink-0 mt-0.5 text-center">
                      <Home className="h-4 w-4 text-[#16A34A]" />
                      <span className="text-[9px] font-black block mt-0.5">{addr.distanceKm} km</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-black text-[#0F172A]">{addr.label}</h4>
                        {addr.isSelected && <span className="text-[10px] font-black text-[#16A34A] bg-[#DCFCE7] border border-emerald-300 px-2 py-0.5 rounded-full">SELECTED</span>}
                      </div>
                      <p className="text-xs text-[#64748B] leading-relaxed max-w-sm">{addr.address}</p>
                    </div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); triggerToast(`Address ${addr.label} selected!`); }} className="p-1.5 rounded-full text-slate-400 hover:text-slate-700">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 3: PAYMENT MODES & UPI CENTER */}
      {activeScreen === 'payment_modes' && (
        <main className="max-w-xl mx-auto px-4 pt-4 pb-32 space-y-6 animate-fade-in-up">
          {renderSubHeader('Payment Modes & UPI Center', 'Manage saved cards, UPI IDs & Wallets', 'profile')}

          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-[#64748B] tracking-wider">UPI HANDLES</span>
            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center font-black text-xs text-[#16A34A]">UPI</div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0F172A]">TasteNova UPI Handle</h4>
                  <span className="text-[10px] text-[#64748B]">ananya.k@tastenova.upi</span>
                </div>
              </div>
              <button onClick={() => triggerToast('TasteNova UPI handle linked & active!')} className="text-xs font-extrabold text-[#16A34A] cursor-pointer">Active ✓</button>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-[#64748B] tracking-wider">WALLETS</span>
            <div className="bg-white rounded-3xl border border-[#E2E8F0] divide-y divide-slate-100 shadow-xs overflow-hidden">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#16A34A] flex items-center justify-center font-black text-xs">TN</div>
                  <span className="text-xs font-extrabold text-[#0F172A]">TasteNova Wallet</span>
                </div>
                <span className="text-xs font-black text-[#16A34A]">₹{userUser.walletBalance} Balance</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* SCREEN: FULL CART & DOORSTEP CHECKOUT (FIX #1) */}
      {activeScreen === 'cart' && (
        <main className="max-w-3xl mx-auto px-4 md:px-8 pt-4 pb-28 space-y-6 animate-fade-in-up">
          {renderSubHeader('My Cart & Doorstep Checkout', cart.length > 0 ? `${cart[0].kitchenName} • 20-30 Mins` : 'Your Cart', 'home')}

          {cart.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-[#E2E8F0] shadow-xs">
              <div className="w-20 h-20 rounded-full bg-[#DCFCE7] text-[#16A34A] mx-auto flex items-center justify-center font-black text-3xl">
                🛒
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-[#0F172A]">Your Cart is Currently Empty</h3>
                <p className="text-xs text-[#64748B]">Explore master chef kitchens near Miyapur & add your favorite dishes!</p>
              </div>
              <button
                onClick={() => setActiveScreen('home')}
                className="px-6 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-md"
              >
                BROWSE GOURMET KITCHENS ➔
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* CHECK IF CART CONTAINS A SUBSCRIPTION PLAN */}
              {(() => {
                const isSubscriptionCart = cart.some(i => i.isSubscription);
                const subCartItem = cart.find(i => i.isSubscription);

                if (isSubscriptionCart && subCartItem) {
                  const subPayableTotal = Math.max(0, subCartItem.price - (appliedCoupon ? appliedCoupon.discount : 0));

                  return (
                    <div className="space-y-6 animate-fade-in">
                      {/* VIP SUBSCRIPTION HERO HEADER BANNER */}
                      <div className="bg-gradient-to-r from-[#0F172A] via-emerald-950 to-[#15803D] rounded-3xl p-6 text-white space-y-4 shadow-xl border border-emerald-500/40 relative overflow-hidden">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 backdrop-blur-md text-emerald-400 flex items-center justify-center font-black text-xl border border-emerald-400/40 shadow-inner">
                              🥗
                            </div>
                            <div>
                              <span className="text-[10px] font-black tracking-widest uppercase text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                                ⭐ VIP SUBSCRIPTION PASS
                              </span>
                              <h2 className="text-lg sm:text-xl font-black text-white mt-1">Homestyle Daily Meal Plan Checkout</h2>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setOrderMode('subscription');
                              setActiveScreen('home');
                              setShowSubIntro(false);
                              setSubBuilderStep(1);
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs cursor-pointer transition border border-white/20"
                          >
                            🔄 Edit Plan
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-emerald-500/30 text-center text-[10px] font-extrabold">
                          <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                            <span className="text-emerald-300 block text-[9px] uppercase">Doorstep Delivery</span>
                            <span className="text-white font-black">100% FREE (₹0)</span>
                          </div>
                          <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                            <span className="text-emerald-300 block text-[9px] uppercase">Packaging Fee</span>
                            <span className="text-white font-black">100% WAIVED</span>
                          </div>
                          <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                            <span className="text-emerald-300 block text-[9px] uppercase">Pauses & Swaps</span>
                            <span className="text-white font-black">UNLIMITED</span>
                          </div>
                        </div>
                      </div>

                      {/* SUBSCRIBED PLAN SPECIFICATION CARD */}
                      <div className="bg-white rounded-3xl border-2 border-emerald-500/30 p-5 space-y-4 shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <div>
                            <h3 className="text-base font-black text-[#0F172A]">{subCartItem.name}</h3>
                            <p className="text-xs text-slate-500 font-semibold">{subCartItem.kitchenName}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xl font-black text-[#16A34A]">₹{subCartItem.price}</span>
                            <span className="text-[10px] font-extrabold text-slate-400 block">Total Plan Rate</span>
                          </div>
                        </div>

                        {/* SLOT DELIVERY SCHEDULE */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="bg-amber-50/60 p-3 rounded-2xl border border-amber-200 space-y-1">
                            <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider block">☀️ Lunch Delivery Slot</span>
                            <p className="font-extrabold text-[#0F172A]">12:00 PM – 2:00 PM Express Delivery</p>
                            <span className="text-[11px] text-slate-500 font-bold block">📍 Address: Office • HITEC City, Hyderabad</span>
                          </div>

                          <div className="bg-indigo-50/60 p-3 rounded-2xl border border-indigo-200 space-y-1">
                            <span className="text-[10px] font-black text-indigo-700 uppercase tracking-wider block">🌙 Dinner Delivery Slot</span>
                            <p className="font-extrabold text-[#0F172A]">7:00 PM – 9:00 PM Express Delivery</p>
                            <span className="text-[11px] text-slate-500 font-bold block">📍 Address: Home • Miyapur, Hyderabad</span>
                          </div>
                        </div>
                      </div>

                      {/* DYNAMIC SUBSCRIPTION BILL BREAKDOWN (NO INSTANT ORDER FEES) */}
                      <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3 shadow-xs">
                        <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider border-b border-slate-100 pb-2">
                          Subscription Fee Calculation
                        </h4>

                        <div className="flex justify-between text-xs font-bold text-slate-600">
                          <span>Base Subscription Meal Plan</span>
                          <span className="font-black text-[#0F172A]">₹{subCartItem.price}</span>
                        </div>

                        <div className="flex justify-between text-xs font-bold text-emerald-600">
                          <span>Daily Doorstep Deliveries Fee</span>
                          <div className="flex items-center space-x-1.5">
                            <span className="line-through text-slate-400 text-[11px]">₹360</span>
                            <span className="font-black">FREE (₹0)</span>
                          </div>
                        </div>

                        <div className="flex justify-between text-xs font-bold text-emerald-600">
                          <span>Eco-Friendly Bowls & Packaging Fee</span>
                          <div className="flex items-center space-x-1.5">
                            <span className="line-through text-slate-400 text-[11px]">₹120</span>
                            <span className="font-black">FREE (₹0)</span>
                          </div>
                        </div>

                        <div className="flex justify-between text-xs font-bold text-emerald-600">
                          <span>Platform Service Fee</span>
                          <div className="flex items-center space-x-1.5">
                            <span className="line-through text-slate-400 text-[11px]">₹50</span>
                            <span className="font-black">FREE (₹0)</span>
                          </div>
                        </div>

                        {appliedCoupon && (
                          <div className="flex justify-between text-xs text-[#16A34A] font-extrabold pt-1">
                            <span>Coupon Discount ({appliedCoupon.code})</span>
                            <span>-₹{appliedCoupon.discount}</span>
                          </div>
                        )}

                        <div className="border-t-2 border-slate-200 pt-3 flex justify-between items-center text-sm font-black text-[#0F172A]">
                          <span>Subscription Amount To Pay</span>
                          <span className="text-lg text-[#16A34A]">₹{subPayableTotal}</span>
                        </div>
                      </div>

                      {/* PROCEED TO PAYMENT CTA */}
                      <button
                        onClick={() => setActiveScreen('payment')}
                        className="w-full py-4 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl cursor-pointer shadow-xl transition"
                      >
                        PROCEED TO SELECT PAYMENT METHOD (₹{subPayableTotal}) ➔
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="space-y-6">
                    {/* DELIVERY LOCATION SELECTOR BANNER */}
                    <div className="bg-white rounded-3xl p-4 border border-[#E2E8F0] flex items-center justify-between gap-2 shadow-2xs">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-black uppercase text-[#64748B] tracking-wider block">DELIVERING TO</span>
                          <h4 className="text-xs font-black text-[#0F172A] truncate">{selectedAddress.label}: {selectedAddress.title}</h4>
                          <p className="text-[10px] text-[#64748B] truncate">{selectedAddress.address}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveScreen('saved_addresses')}
                        className="px-3 py-1.5 rounded-xl bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] text-xs font-extrabold cursor-pointer shrink-0"
                      >
                        CHANGE
                      </button>
                    </div>

                    {/* INSTANT ORDER CART ITEMS LIST */}
                    {(() => {
                      const uniqueKitchens = Array.from(new Set(cart.map(i => i.kitchenName || 'Simhadri Home Kitchen')));
                      const isMultiKitchen = uniqueKitchens.length > 1;
                      return (
                        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-5 space-y-4 shadow-2xs">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div className="flex items-center space-x-2">
                              <Utensils className="h-4 w-4 text-[#FF5200]" />
                              <h3 className="text-sm font-black text-[#0F172A]">
                                {isMultiKitchen ? `Order from ${uniqueKitchens.length} Kitchens` : uniqueKitchens[0]}
                              </h3>
                            </div>
                            <span className="text-[10px] font-extrabold text-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                              ⚡ 20-Min ONDC Delivery
                            </span>
                          </div>

                          <div className="divide-y divide-slate-100">
                            {cart.map(item => (
                              <div key={item.id} className="py-3.5 flex items-center justify-between space-x-3">
                                <div className="flex items-center space-x-3.5 min-w-0">
                                  <img src={item.photo} alt={item.name} className="w-14 h-14 rounded-2xl object-cover shrink-0" />
                                  <div className="space-y-0.5 min-w-0">
                                    <span className="text-[9px] font-black uppercase text-[#FF5200] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100 inline-block truncate max-w-[180px]">
                                      👩‍🍳 {item.kitchenName || 'Master Chef Kitchen'}
                                    </span>
                                    <div className="flex items-center space-x-1.5">
                                      <span className={`w-3 h-3 rounded-full border border-white shrink-0 ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                                      <h4 className="text-xs font-extrabold text-[#0F172A] truncate">{item.name}</h4>
                                    </div>
                                    <span className="text-xs font-black text-[#16A34A]">₹{item.price} each</span>
                                  </div>
                                </div>

                                <div className="flex items-center space-x-2 shrink-0">
                                  <div className="flex items-center bg-[#F1F5F9] rounded-xl border border-slate-200 p-0.5">
                                    <button
                                      onClick={() => {
                                        if (item.qty === 1) {
                                          setCart(cart.filter(i => i.id !== item.id));
                                        } else {
                                          setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i));
                                        }
                                      }}
                                      className="w-7 h-7 rounded-lg bg-white text-[#0F172A] flex items-center justify-center font-black text-xs shadow-xs cursor-pointer hover:bg-slate-100"
                                    >
                                      −
                                    </button>
                                    <span className="w-8 text-center text-xs font-black text-[#0F172A]">{item.qty}</span>
                                    <button
                                      onClick={() => setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))}
                                      className="w-7 h-7 rounded-lg bg-[#16A34A] text-white flex items-center justify-center font-black text-xs shadow-xs cursor-pointer hover:bg-[#15803D]"
                                    >
                                      +
                                    </button>
                                  </div>
                                  <span className="text-xs font-black text-[#0F172A] w-14 text-right">₹{item.price * item.qty}</span>
                                  <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    {/* INSTANT ORDER BILL BREAKDOWN */}
                    <div className="bg-white rounded-3xl border border-[#E2E8F0] p-5 space-y-2.5 shadow-2xs">
                      <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider border-b border-slate-100 pb-2">Bill Summary</h4>
                      <div className="flex justify-between text-xs text-[#64748B] font-semibold"><span>Item Subtotal</span><span className="font-extrabold text-[#0F172A]">₹{itemSubtotal}</span></div>
                      <div className="flex justify-between text-xs text-[#64748B] font-semibold"><span>Packaging Fee</span><span className="font-extrabold text-[#0F172A]">₹{packagingFee}</span></div>
                      <div className="flex justify-between text-xs text-[#64748B] font-semibold"><span>Platform Fee</span><span className="font-extrabold text-[#0F172A]">₹{platformFee}</span></div>
                      <div className="flex justify-between text-xs text-[#64748B] font-semibold"><span>Delivery Partner Fee</span><span className="font-extrabold text-[#0F172A]">₹{deliveryFee}</span></div>
                      
                      {appliedCoupon && (
                        <div className="flex justify-between text-xs text-[#16A34A] font-extrabold pt-1">
                          <span>Coupon Discount ({appliedCoupon.code})</span>
                          <span>-₹{appliedCoupon.discount}</span>
                        </div>
                      )}

                      <div className="border-t border-slate-200 pt-3 flex justify-between items-center text-sm font-black text-[#0F172A]">
                        <span>To Pay</span>
                        <span className="text-base text-[#16A34A]">₹{Math.max(0, instantGrandTotal - (appliedCoupon ? appliedCoupon.discount : 0))}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('payment')}
                      className="w-full py-4 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl cursor-pointer shadow-xl transition"
                    >
                      PROCEED TO SELECT PAYMENT METHOD (₹{Math.max(0, instantGrandTotal - (appliedCoupon ? appliedCoupon.discount : 0))}) ➔
                    </button>
                  </div>
                );
              })()}
            </div>
          )}
        </main>
      )}

      {/* SCREEN: PAYMENT METHOD SELECTION & CONFIRMATION (FIX #1) */}
      {activeScreen === 'payment' && (
        <main className="max-w-xl mx-auto px-4 md:px-8 pt-4 pb-28 space-y-6 animate-fade-in-up">
          {renderSubHeader('Select Payment Method', `Payable: ₹${Math.max(0, instantGrandTotal - (appliedCoupon ? appliedCoupon.discount : 0))}`, 'cart')}

          {/* ORDER SUMMARY BOX */}
          <div className="bg-white rounded-3xl p-5 border border-[#E2E8F0] space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <h4 className="text-xs font-black text-[#0F172A]">{cart.length > 0 ? cart[0].kitchenName : 'Gourmet Kitchen'}</h4>
                <span className="text-[10px] font-bold text-[#64748B]">{cart.reduce((a, b) => a + b.qty, 0)} Items • Delivering to {selectedAddress.label}</span>
              </div>
              <span className="text-lg font-black text-[#16A34A]">₹{Math.max(0, instantGrandTotal - (appliedCoupon ? appliedCoupon.discount : 0))}</span>
            </div>
            <div className="text-[11px] text-[#64748B] font-semibold flex items-center space-x-1">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              <span>100% Encrypted & Safe Payments via TasteNova Pay Gateway</span>
            </div>
          </div>

          {/* PAYMENT METHOD OPTIONS */}
          <div className="space-y-4">
            <span className="text-xs font-black uppercase text-[#0F172A] tracking-wider block">RECOMMENDED PAYMENT MODES</span>

            {/* 1. TasteNova Wallet */}
            <div
              onClick={() => setSelectedPaymentMethod('wallet')}
              className={`p-4 rounded-3xl border-2 transition cursor-pointer flex items-center justify-between ${
                selectedPaymentMethod === 'wallet' ? 'bg-[#DCFCE7]/50 border-[#16A34A] shadow-sm' : 'bg-white border-[#E2E8F0] hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#16A34A] to-[#15803D] text-white flex items-center justify-center font-black text-base shadow-sm">
                  🥗
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0F172A]">TasteNova Wallet</h4>
                  <span className="text-[11px] font-extrabold text-[#16A34A]">Available Balance: ₹{userUser.walletBalance}</span>
                </div>
              </div>
              {selectedPaymentMethod === 'wallet' && <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />}
            </div>

            {/* 2. Instant UPI Options (Google Pay, PhonePe, Paytm) */}
            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-4 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0F172A] block">Instant UPI Options</span>
                <span className="text-[10px] font-black text-[#16A34A] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">⚡ Zero Fee</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2.5">
                {/* Google Pay */}
                <button
                  onClick={() => setSelectedPaymentMethod('gpay')}
                  className={`p-3 rounded-2xl border-2 text-xs font-black transition cursor-pointer flex flex-col items-center justify-between min-h-[80px] ${
                    selectedPaymentMethod === 'gpay' ? 'bg-[#DCFCE7] border-[#16A34A] text-[#16A34A] shadow-xs' : 'bg-[#F8FAFC] border-slate-200 text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-2xs">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                  </div>
                  <span className="text-[11px] font-extrabold truncate">Google Pay</span>
                </button>

                {/* PhonePe */}
                <button
                  onClick={() => setSelectedPaymentMethod('phonepe')}
                  className={`p-3 rounded-2xl border-2 text-xs font-black transition cursor-pointer flex flex-col items-center justify-between min-h-[80px] ${
                    selectedPaymentMethod === 'phonepe' ? 'bg-[#DCFCE7] border-[#16A34A] text-[#16A34A] shadow-xs' : 'bg-[#F8FAFC] border-slate-200 text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[#5f259f] text-white flex items-center justify-center font-black text-xs shadow-2xs">
                    पे
                  </div>
                  <span className="text-[11px] font-extrabold truncate">PhonePe</span>
                </button>

                {/* Paytm UPI */}
                <button
                  onClick={() => setSelectedPaymentMethod('paytm')}
                  className={`p-3 rounded-2xl border-2 text-xs font-black transition cursor-pointer flex flex-col items-center justify-between min-h-[80px] ${
                    selectedPaymentMethod === 'paytm' ? 'bg-[#DCFCE7] border-[#16A34A] text-[#16A34A] shadow-xs' : 'bg-[#F8FAFC] border-slate-200 text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[#002e6e] text-white flex items-center justify-center font-black text-[9px] shadow-2xs">
                    <span className="text-[#00baf2] font-black">Pay</span>tm
                  </div>
                  <span className="text-[11px] font-extrabold truncate">Paytm UPI</span>
                </button>
              </div>
            </div>

            {/* 3. Credit / Debit Card */}
            <div
              onClick={() => setSelectedPaymentMethod('card')}
              className={`p-4 rounded-3xl border-2 transition cursor-pointer flex items-center justify-between ${
                selectedPaymentMethod === 'card' ? 'bg-[#DCFCE7]/50 border-[#16A34A] shadow-sm' : 'bg-white border-[#E2E8F0] hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
                  💳
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0F172A]">Credit / Debit Card</h4>
                  <div className="flex items-center space-x-1 pt-0.5">
                    <span className="px-1.5 py-0.2 rounded bg-blue-900 text-white font-black text-[8px]">VISA</span>
                    <span className="px-1.5 py-0.2 rounded bg-amber-600 text-white font-black text-[8px]">MC</span>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-700 text-white font-black text-[8px]">RuPay</span>
                  </div>
                </div>
              </div>
              {selectedPaymentMethod === 'card' && <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />}
            </div>

            {/* 4. Cash on Delivery */}
            <div
              onClick={() => setSelectedPaymentMethod('cod')}
              className={`p-4 rounded-3xl border-2 transition cursor-pointer flex items-center justify-between ${
                selectedPaymentMethod === 'cod' ? 'bg-[#DCFCE7]/50 border-[#16A34A] shadow-sm' : 'bg-white border-[#E2E8F0] hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black text-sm">
                  💵
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#0F172A]">Cash on Delivery (COD)</h4>
                  <span className="text-[10px] text-[#64748B]">Pay cash to rider at doorstep</span>
                </div>
              </div>
              {selectedPaymentMethod === 'cod' && <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />}
            </div>

          </div>

          {/* CONFIRM & PAY CTA */}
          <button
            onClick={() => {
              if (selectedPaymentMethod === 'cod') {
                handlePlaceOrder();
              } else {
                setShowPaymentGatewayModal(true);
              }
            }}
            className="w-full py-4 bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl cursor-pointer shadow-xl transition"
          >
            PROCEED TO AUTHORIZE PAYMENT (₹{payableAmount}) ➔
          </button>
        </main>
      )}

      {/* SCREEN: ANIMATED LIVE ORDER TRACKER (FIX #1) */}
      {activeScreen === 'tracker' && (
        <main className="max-w-2xl mx-auto px-4 md:px-8 pt-4 pb-28 space-y-6 animate-fade-in-up">
          {renderSubHeader('Live Order Tracker', `Order #${activeOrder?.orderId || 'TN-982314'}`, 'home')}

          {/* ANIMATED STEPPER HEADER CARD */}
          <div className="bg-[#0F172A] text-white rounded-3xl p-6 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-[#4ADE80] tracking-widest bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30">
                  LIVE ORDER TRACKER
                </span>
                <h2 className="text-2xl font-black pt-2">
                  {trackerStep === 1 ? 'Order Placed! 📝' : trackerStep === 2 ? 'Chef Cooking 👨‍🍳' : trackerStep === 3 ? 'Out for Delivery 🛵' : 'Delivered! 🎉'}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">ESTIMATED TIME</span>
                <div className="text-2xl font-black text-[#4ADE80]">
                  {Math.floor(trackerEtaSeconds / 60)}:{String(trackerEtaSeconds % 60).padStart(2, '0')} Mins
                </div>
              </div>
            </div>

            {/* Animated 4-Step Progress Stepper */}
            <div className="space-y-2 pt-2">
              <div className="grid grid-cols-4 gap-2">
                {[
                  { step: 1, label: 'Confirmed' },
                  { step: 2, label: 'Cooking' },
                  { step: 3, label: 'On Way' },
                  { step: 4, label: 'Delivered' }
                ].map(st => (
                  <div key={st.step} className="text-center space-y-1">
                    <div className={`h-2 rounded-full transition-all duration-500 ${
                      trackerStep >= st.step ? 'bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]' : 'bg-slate-800'
                    }`} />
                    <span className={`text-[10px] font-extrabold ${trackerStep >= st.step ? 'text-emerald-300' : 'text-slate-500'}`}>
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIDER PROFILE CARD */}
          <div className="bg-white rounded-3xl p-5 border border-[#E2E8F0] space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-black text-xl">
                  🛵
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#0F172A]">{activeOrder.riderName}</h4>
                  <span className="text-[11px] font-bold text-[#16A34A]">⭐ 4.9 Rating • TS09 EJ 4092</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => triggerToast(`Calling delivery partner ${activeOrder.riderName}...`)}
                  className="p-2.5 rounded-xl bg-[#16A34A] text-white font-extrabold text-xs cursor-pointer hover:bg-[#15803D] flex items-center space-x-1"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call</span>
                </button>
              </div>
            </div>

            {/* KITCHEN INFO */}
            <div className="flex items-center justify-between text-xs text-[#64748B] font-bold">
              <span>Preparing at: <strong className="text-[#0F172A]">{activeOrder.kitchenName}</strong></span>
              <button onClick={() => triggerToast(`Calling ${activeOrder.kitchenName}...`)} className="text-[#16A34A] hover:underline">
                Call Kitchen
              </button>
            </div>
          </div>

          {/* ORDER ITEMS RECAP */}
          <div className="bg-white rounded-3xl p-5 border border-[#E2E8F0] space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Ordered Items</h4>
              <span className="text-xs font-black text-[#16A34A]">Paid ₹{activeOrder.total}</span>
            </div>
            <ul className="divide-y divide-slate-100 text-xs font-bold text-[#0F172A]">
              {activeOrder.items && activeOrder.items.map((it, idx) => (
                <li key={idx} className="py-2 flex items-center justify-between">
                  <span>{it}</span>
                  <span className="text-slate-500 font-semibold">Ready</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT & ACTIONS */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveScreen('home')}
              className="flex-1 py-3.5 rounded-2xl bg-[#0F172A] text-white font-extrabold text-xs uppercase cursor-pointer hover:bg-slate-800 text-center"
            >
              RETURN TO HOME ➔
            </button>
            <button
              onClick={() => triggerToast('Connecting to 24/7 TasteNova Live Support...')}
              className="px-5 py-3.5 rounded-2xl bg-[#F1F5F9] text-[#0F172A] font-extrabold text-xs cursor-pointer hover:bg-slate-200"
            >
              NEED HELP?
            </button>
          </div>
        </main>
      )}

      {/* FLOATING TASTENOVA EMERALD BRAND INSTANT ORDER CART PILL WITH MINI-CART DRAWER */}
      {cart.length > 0 && orderMode === 'instant' && activeScreen !== 'cart' && activeScreen !== 'tracker' && (
        <div className="fixed bottom-20 left-0 right-0 z-45 max-w-sm sm:max-w-md mx-auto px-4 animate-spring-pop group/cartpill">
          
          {/* EXPANDABLE MINI-CART DRAWER OVERLAY ON HOVER */}
          <div className="hidden group-hover/cartpill:block absolute bottom-full mb-3 left-4 right-4 bg-white/95 backdrop-blur-xl border border-emerald-100 rounded-3xl p-4 shadow-[0_20px_50px_rgba(22,163,74,0.25)] animate-fade-in-up space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-black text-xs">
                  🥗
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#0F172A]">Instant Order Cart</h4>
                  <span className="text-[10px] font-bold text-slate-400 block">👨‍🍳 {cart[0]?.kitchenName || 'Gourmet Kitchen'} • ⚡ 20-30 Mins</span>
                </div>
              </div>
              <span className="text-xs font-mono font-black text-[#16A34A] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                {cart.reduce((a, b) => a + b.qty, 0)} Items
              </span>
            </div>

            {/* Scrollable Itemized List */}
            <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 custom-scrollbar">
              {cart.map((item, iIdx) => (
                <div key={item.id + '_' + iIdx} className="bg-slate-50 p-2.5 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    {item.photo && <img src={item.photo} alt={item.name} className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-200" />}
                    <div className="min-w-0">
                      <h5 className="text-xs font-extrabold text-[#0F172A] truncate">{item.name}</h5>
                      <span className="text-[10px] font-black text-[#16A34A]">₹{item.price} x {item.qty}</span>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center space-x-1.5 bg-white px-2 py-1 rounded-xl border border-slate-200 shadow-2xs">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.qty <= 1) {
                          setCart(cart.filter(i => i.id !== item.id));
                        } else {
                          setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i));
                        }
                      }}
                      className="w-5 h-5 rounded-lg bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-black text-[#0F172A] px-1">{item.qty}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
                      }}
                      className="w-5 h-5 rounded-lg bg-emerald-50 text-[#16A34A] font-black text-xs flex items-center justify-center hover:bg-[#16A34A] hover:text-white transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Checkout CTA inside Drawer */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold block uppercase">Total Payable</span>
                <span className="text-sm font-black text-[#0F172A]">₹{itemSubtotal}</span>
              </div>
              <button
                onClick={() => setActiveScreen('cart')}
                className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition cursor-pointer"
              >
                Checkout Now ➔
              </button>
            </div>
          </div>

          {/* MAIN FLOATING PILL BAR BUTTON - MATCHED WITH TASTENOVA EMERALD THEME */}
          <div
            onClick={() => setActiveScreen('cart')}
            className="bg-gradient-to-r from-[#DCFCE7]/95 via-white/95 to-[#DCFCE7]/95 backdrop-blur-xl border-2 border-[#16A34A]/40 shadow-[0_14px_35px_rgba(22,163,74,0.3)] rounded-full px-5 py-3 flex items-center justify-between transition-all duration-300 group-hover/cartpill:scale-[1.02] group-hover/cartpill:border-[#16A34A] group-hover/cartpill:shadow-[0_20px_45px_rgba(22,163,74,0.4)] cursor-pointer"
          >
            {/* Left: Item Count & Kitchen Subtitle */}
            <div className="flex flex-col min-w-0 pr-2">
              <span className="text-sm font-black text-[#0F172A] leading-tight group-hover/cartpill:text-[#16A34A] transition truncate">
                {cart.reduce((a, b) => a + b.qty, 0)} {cart.reduce((a, b) => a + b.qty, 0) === 1 ? 'item' : 'items'}
              </span>
              <span className="text-[11px] font-bold text-[#475569] leading-tight truncate">
                Ordering from {cart[0]?.kitchenName || 'Gourmet Kitchen'}
              </span>
            </div>

            {/* Right: Price & Glossy Emerald Brand Bag Badge */}
            <div className="flex items-center space-x-2.5 shrink-0">
              <span className="text-base sm:text-lg font-black text-[#0F172A] tracking-tight">
                ₹{itemSubtotal}
              </span>
              <div className="w-8 h-8 rounded-xl bg-[#16A34A] text-white shadow-md flex items-center justify-center shrink-0 group-hover/cartpill:scale-110 group-hover/cartpill:bg-[#15803D] transition-all">
                <ShoppingBag className="w-4 h-4 text-white fill-white/20" />
              </div>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-slate-100/80 shadow-[0_-4px_24px_rgba(0,0,0,0.07)]">
        <div className="flex items-center justify-around max-w-md mx-auto px-2 py-1.5">

          {/* Home */}
          <button onClick={() => { setSelectedKitchenId(null); setActiveScreen('home'); }}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 group">
            <div className={`w-9 h-9 flex items-center justify-center rounded-2xl transition-all duration-200 ${activeScreen === 'home' ? 'bg-[#DCFCE7]' : 'group-hover:bg-slate-50'}`}>
              <Home className={`h-5 w-5 transition-all ${activeScreen === 'home' ? 'text-[#16A34A] fill-[#16A34A]' : 'text-[#94A3B8]'}`} />
            </div>
            <span className={`text-[10px] font-extrabold transition-all ${activeScreen === 'home' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>Home</span>
          </button>

          {/* Search */}
          <button onClick={() => { setSelectedKitchenId(null); setActiveScreen('search'); }}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 group">
            <div className={`w-9 h-9 flex items-center justify-center rounded-2xl transition-all duration-200 ${activeScreen === 'search' ? 'bg-[#DCFCE7]' : 'group-hover:bg-slate-50'}`}>
              <Search className={`h-5 w-5 transition-all ${activeScreen === 'search' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`} />
            </div>
            <span className={`text-[10px] font-extrabold transition-all ${activeScreen === 'search' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>Search</span>
          </button>

          {/* Orders */}
          <button onClick={() => { setSelectedKitchenId(null); setActiveScreen('order_history'); }}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 group">
            <div className={`w-9 h-9 flex items-center justify-center rounded-2xl transition-all duration-200 ${activeScreen === 'order_history' ? 'bg-[#DCFCE7]' : 'group-hover:bg-slate-50'}`}>
              <Heart className={`h-5 w-5 transition-all ${activeScreen === 'order_history' ? 'text-[#16A34A] fill-[#16A34A]' : 'text-[#94A3B8]'}`} />
            </div>
            <span className={`text-[10px] font-extrabold transition-all ${activeScreen === 'order_history' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>Orders</span>
          </button>

          {/* Profile */}
          <button onClick={() => { setSelectedKitchenId(null); setActiveScreen('profile'); }}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 group">
            <div className={`w-9 h-9 flex items-center justify-center rounded-2xl transition-all duration-200 ${activeScreen === 'profile' || activeScreen === 'saved_addresses' || activeScreen === 'payment_modes' || activeScreen === 'tastenova_wallet' ? 'bg-[#DCFCE7]' : 'group-hover:bg-slate-50'}`}>
              <User className={`h-5 w-5 transition-all ${activeScreen === 'profile' || activeScreen === 'saved_addresses' || activeScreen === 'payment_modes' || activeScreen === 'tastenova_wallet' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`} />
            </div>
            <span className={`text-[10px] font-extrabold transition-all ${activeScreen === 'profile' || activeScreen === 'saved_addresses' || activeScreen === 'payment_modes' || activeScreen === 'tastenova_wallet' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>Profile</span>
          </button>

          {/* Cart */}
          <button onClick={() => { setSelectedKitchenId(null); setActiveScreen('cart'); }}
            className="flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-2xl cursor-pointer transition-all duration-200 group relative">
            <div className={`w-9 h-9 flex items-center justify-center rounded-2xl transition-all duration-200 ${activeScreen === 'cart' ? 'bg-[#DCFCE7]' : 'group-hover:bg-slate-50'}`}>
              <ShoppingBag className={`h-5 w-5 transition-all ${activeScreen === 'cart' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`} />
            </div>
            <span className={`text-[10px] font-extrabold transition-all ${activeScreen === 'cart' ? 'text-[#16A34A]' : 'text-[#94A3B8]'}`}>Cart</span>
            {cart.reduce((a, b) => a + b.qty, 0) > 0 && (
              <span className="absolute top-1 right-2 bg-[#16A34A] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {cart.reduce((a, b) => a + b.qty, 0)}
              </span>
            )}
          </button>

        </div>
      </nav>
      </>
      )}

      {/* REAL TASTENOVA UPI QR CODE & PAYMENT GATEWAY MODAL */}
      {showPaymentGatewayModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-5 shadow-2xl relative animate-spring-pop border border-slate-100 overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-black text-xl shadow-xs">
                  🥗
                </div>
                <div>
                  <h3 className="text-sm font-black text-[#0F172A]">TasteNova Pay Gateway</h3>
                  <span className="text-[10px] text-emerald-700 font-extrabold flex items-center space-x-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>100% Encrypted UPI Merchant Gateway</span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowPaymentGatewayModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center hover:bg-slate-200 cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            {/* Amount & Merchant Ref Bar */}
            <div className="bg-gradient-to-r from-[#0F172A] to-slate-900 text-white p-4 rounded-2xl flex items-center justify-between shadow-md">
              <div>
                <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">TOTAL AMOUNT PAYABLE</span>
                <span className="text-2xl font-black text-[#4ADE80]">₹{payableAmount}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-extrabold text-slate-400 block">MERCHANT UPI ID</span>
                <span className="text-xs font-mono font-black text-amber-300">tastenova@upi</span>
              </div>
            </div>

            {/* Payment Tabs: QR Code vs Direct UPI Apps */}
            <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              <button
                onClick={() => setActivePaymentTab('qr')}
                className={`flex-1 py-2 rounded-lg text-xs font-black cursor-pointer transition ${
                  activePaymentTab === 'qr' ? 'bg-white text-[#16A34A] shadow-xs' : 'text-slate-600'
                }`}
              >
                📱 Scan Real UPI QR
              </button>
              <button
                onClick={() => setActivePaymentTab('apps')}
                className={`flex-1 py-2 rounded-lg text-xs font-black cursor-pointer transition ${
                  activePaymentTab === 'apps' ? 'bg-white text-[#16A34A] shadow-xs' : 'text-slate-600'
                }`}
              >
                ⚡ Instant UPI Apps
              </button>
            </div>

            {/* TAB 1: REAL TASTENOVA DYNAMIC UPI QR CODE */}
            {activePaymentTab === 'qr' && (
              <div className="text-center space-y-3 py-1 animate-fade-in">
                <div className="relative inline-block p-3 bg-white border-2 border-emerald-500 rounded-3xl shadow-xl ring-4 ring-emerald-50">
                  <img
                    src={"https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=tastenova@upi%26pn=TasteNova%20Gourmet%26am=" + payableAmount + "%26cu=INR"}
                    alt="TasteNova Real UPI QR Code"
                    className="w-48 h-48 mx-auto rounded-xl"
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-md border border-emerald-300">
                    <span className="text-lg block">🥗</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-center space-x-1.5 text-xs font-black text-[#0F172A]">
                    <span>UPI ID:</span>
                    <span className="font-mono text-[#16A34A] bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">tastenova@upi</span>
                    <button
                      onClick={() => {
                        if (navigator.clipboard) navigator.clipboard.writeText('tastenova@upi');
                        triggerToast('TasteNova UPI ID copied to clipboard!');
                      }}
                      className="text-[10px] text-slate-500 hover:text-[#16A34A] underline font-extrabold cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 font-bold">Scan using Google Pay, PhonePe, Paytm, CRED or any UPI App</p>
                </div>

                <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between text-xs font-extrabold text-amber-900">
                  <span>⌛ QR Code Expiry Timer:</span>
                  <span className="font-mono text-rose-600 font-black">04:59 Mins</span>
                </div>
              </div>
            )}

            {/* TAB 2: DIRECT INSTANT UPI APPS LAUNCH */}
            {activePaymentTab === 'apps' && (
              <div className="space-y-3 py-1 animate-fade-in">
                <span className="text-xs font-black text-[#0F172A] block text-center">Tap logo to open app &amp; pay ₹{payableAmount}</span>
                <div className="grid grid-cols-3 gap-2.5">
                  
                  {/* Google Pay */}
                  <a
                    href={"gpay://upi/pay?pa=tastenova@upi&amp;pn=TasteNova%20Gourmet&amp;am=" + payableAmount + "&amp;cu=INR"}
                    onClick={() => {
                      triggerToast('Opening Google Pay app...');
                      setTimeout(() => handlePlaceOrder(), 2500);
                    }}
                    className="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-[#4285F4] bg-white flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition shadow-2xs group"
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:scale-110 transition shadow-2xs">
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      </svg>
                    </div>
                    <span className="text-[11px] font-black text-[#0F172A]">Google Pay</span>
                  </a>

                  {/* PhonePe */}
                  <a
                    href={"phonepe://pay?pa=tastenova@upi&amp;pn=TasteNova%20Gourmet&amp;am=" + payableAmount + "&amp;cu=INR"}
                    onClick={() => {
                      triggerToast('Opening PhonePe app...');
                      setTimeout(() => handlePlaceOrder(), 2500);
                    }}
                    className="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-[#5f259f] bg-white flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition shadow-2xs group"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#5f259f] text-white flex items-center justify-center font-black text-sm group-hover:scale-110 transition shadow-xs">
                      पे
                    </div>
                    <span className="text-[11px] font-black text-[#0F172A]">PhonePe</span>
                  </a>

                  {/* Paytm */}
                  <a
                    href={"paytmmp://pay?pa=tastenova@upi&amp;pn=TasteNova%20Gourmet&amp;am=" + payableAmount + "&amp;cu=INR"}
                    onClick={() => {
                      triggerToast('Opening Paytm app...');
                      setTimeout(() => handlePlaceOrder(), 2500);
                    }}
                    className="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-[#00baf2] bg-white flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition shadow-2xs group"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#002e6e] text-white flex items-center justify-center font-black text-[9px] group-hover:scale-110 transition shadow-xs">
                      <span className="text-[#00baf2] font-black">Pay</span><span>tm</span>
                    </div>
                    <span className="text-[11px] font-black text-[#0F172A]">Paytm UPI</span>
                  </a>
                </div>
              </div>
            )}

            {/* AUTHORIZE PAYMENT & PROCEED TO ORDER TRACKER */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => handlePlaceOrder()}
                className="w-full py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-xs uppercase tracking-wider shadow-lg transition cursor-pointer text-center flex items-center justify-center space-x-2"
              >
                <span>I HAVE PAID ₹{payableAmount} (CONFIRM ORDER)</span>
                <span>➔</span>
              </button>
              <span className="text-[10px] text-slate-400 font-bold text-center block">
                🔒 256-Bit SSL Secured Transaction via TasteNova ONDC Engine
              </span>
            </div>

          </div>
        </div>
      )}

      {/* INTERACTIVE SLOT ADDRESS PICKER MODAL */}
      {addressPickerModalSlot !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <span className="text-xl">📍</span>
                <div>
                  <h3 className="text-base font-black text-[#0F172A]">
                    Select {addressPickerModalSlot === 'lunch' ? '☀️ Lunch' : '🌙 Dinner'} Address
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold">Assign specific delivery location for this slot</p>
                </div>
              </div>
              <button
                onClick={() => setAddressPickerModalSlot(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center hover:bg-slate-200 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* SAVED ADDRESS OPTIONS */}
            <div className="space-y-2.5 max-h-60 overflow-y-auto no-scrollbar">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Saved Locations</span>
              {savedAddresses.map(addr => (
                <div
                  key={addr.id}
                  onClick={() => {
                    const formatted = `${addr.label}: ${addr.title}, ${addr.address.split(',')[0]}`;
                    if (addressPickerModalSlot === 'lunch') setSubLunchAddress(formatted);
                    else setSubDinnerAddress(formatted);
                    setAddressPickerModalSlot(null);
                    triggerToast(`Updated ${addressPickerModalSlot.toUpperCase()} address to ${addr.label}!`);
                  }}
                  className="p-3.5 rounded-2xl border-2 border-slate-200 hover:border-[#16A34A] bg-slate-50/50 flex items-center justify-between cursor-pointer transition group"
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black text-[#0F172A] group-hover:text-[#16A34A] transition">{addr.label}: {addr.title}</span>
                      {addr.isDefault && <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">DEFAULT</span>}
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium truncate">{addr.address}</p>
                  </div>
                  <span className="text-xs font-black text-[#16A34A] shrink-0 opacity-0 group-hover:opacity-100 transition">Select ✓</span>
                </div>
              ))}
            </div>

            {/* CUSTOM ADDRESS INPUT FORM */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Or Enter New Address</span>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={customAddressInput}
                  onChange={e => setCustomAddressInput(e.target.value)}
                  placeholder="e.g. Work: Tech Park, Floor 4, Hyd"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                />
                <button
                  onClick={() => {
                    if (customAddressInput.trim()) {
                      if (addressPickerModalSlot === 'lunch') setSubLunchAddress(customAddressInput.trim());
                      else setSubDinnerAddress(customAddressInput.trim());
                      setAddressPickerModalSlot(null);
                      triggerToast(`Set custom address for ${addressPickerModalSlot.toUpperCase()}!`);
                    } else {
                      triggerToast('Please enter address details');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-extrabold cursor-pointer hover:bg-[#15803D] shrink-0"
                >
                  SAVE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REAL WORLD INTERACTIVE EDIT PROFILE & DIET PREFERENCES MODAL */}
      {isEditingProfile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black">
                  👤
                </div>
                <div>
                  <h3 className="text-base font-black text-[#0F172A]">Edit Profile & Taste Preferences</h3>
                  <p className="text-xs text-slate-500 font-semibold">Real-world user profile & taste settings</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditingProfile(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center hover:bg-slate-200 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto no-scrollbar pr-1 text-xs">
              <div className="space-y-1">
                <label className="font-extrabold text-[#0F172A] block uppercase text-[10px] text-slate-400">Full Name</label>
                <input
                  type="text"
                  value={editFormName}
                  onChange={e => setEditFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-extrabold text-[#0F172A] block uppercase text-[10px] text-slate-400">Phone Number</label>
                  <input
                    type="text"
                    value={editFormPhone}
                    onChange={e => setEditFormPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-extrabold text-[#0F172A] block uppercase text-[10px] text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={editFormEmail}
                    onChange={e => setEditFormEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                  />
                </div>
              </div>

              {/* DIETARY PREFERENCE SELECTOR */}
              <div className="space-y-1.5 pt-2">
                <label className="font-extrabold text-[#0F172A] block uppercase text-[10px] text-slate-400">Dietary Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {['🍃 100% Pure Veg', '🍗 Non-Veg Allowed', '🥗 Vegan'].map(diet => (
                    <button
                      key={diet}
                      type="button"
                      onClick={() => setEditFormDiet(diet)}
                      className={`p-2 rounded-xl text-[10px] font-black border transition cursor-pointer text-center ${
                        editFormDiet === diet
                          ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {diet}
                    </button>
                  ))}
                </div>
              </div>

              {/* SPICE LEVEL PREFERENCE */}
              <div className="space-y-1.5 pt-2">
                <label className="font-extrabold text-[#0F172A] block uppercase text-[10px] text-slate-400">Default Spice Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {['🌶️ Mild', '🌶️🌶️ Medium Homestyle', '🌶️🌶️🌶️ Extra Hot'].map(spice => (
                    <button
                      key={spice}
                      type="button"
                      onClick={() => setEditFormSpice(spice)}
                      className={`p-2 rounded-xl text-[10px] font-black border transition cursor-pointer text-center ${
                        editFormSpice === spice
                          ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {spice}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-xs cursor-pointer hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserUser({
                    ...userUser,
                    name: editFormName,
                    phone: editFormPhone,
                    email: editFormEmail,
                    dietPreference: editFormDiet,
                    spiceLevel: editFormSpice
                  });
                  setIsEditingProfile(false);
                  triggerToast('Profile & Preferences updated live across TasteNova!');
                }}
                className="flex-1 py-3 rounded-xl bg-[#16A34A] text-white font-black text-xs uppercase tracking-wider cursor-pointer hover:bg-[#15803D] shadow-md"
              >
                Save Changes 💾
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
