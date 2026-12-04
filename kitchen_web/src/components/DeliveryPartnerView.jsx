import React, { useState, useEffect, useRef } from 'react';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Bike, 
  PhoneCall, 
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Volume2
} from 'lucide-react';

export default function DeliveryPartnerView({ socket, activeDelivery, onStatusChange }) {
  const [isOnline, setIsOnline] = useState(true);
  const [countdown, setCountdown] = useState(24);
  const [hasAcceptedRequest, setHasAcceptedRequest] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [pickupConfirmed, setPickupConfirmed] = useState(false);
  const [orderDelivered, setOrderDelivered] = useState(false);
  const sliderRef = useRef(null);

  // Demo active request state if no prop provided
  const request = activeDelivery || {
    id: 'DEL-TN10294',
    orderId: 'TN10294',
    chefName: 'Simhadri Home Kitchen',
    chefAddress: 'Plot 42, Road No 36, Jubilee Hills, Hyderabad',
    chefDistance: '0.8 km',
    customerName: 'Dhanunjaya K.',
    customerAddress: 'Flat 402, Sai Residency, KPHB Phase 3, Hyderabad',
    dropDistance: '3.2 km',
    items: '2x Paneer Butter Masala, 3x Phulka',
    estimatedEarnings: 58,
    distanceBonus: 10,
    chefStatus: '🟢 Food Prepared & Packed'
  };

  // 30-Second Countdown Timer
  useEffect(() => {
    if (hasAcceptedRequest || !isOnline) return;
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [hasAcceptedRequest, isOnline]);

  // Handle Drag-to-Confirm Pickup Slider
  const handleTouchOrMouseDown = (e) => {
    setIsDragging(true);
  };

  const handleTouchOrMouseMove = (e) => {
    if (!isDragging || pickupConfirmed) return;
    const container = sliderRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const offset = clientX - rect.left - 24; // Handle offset
    const maxOffset = rect.width - 60; // Max slider travel

    let posPercentage = Math.max(0, Math.min(100, (offset / maxOffset) * 100));
    setSliderPosition(posPercentage);

    if (posPercentage >= 90) {
      setPickupConfirmed(true);
      setIsDragging(false);
      setSliderPosition(100);
      if (socket) {
        socket.emit('delivery:pickup_confirm', { orderId: request.orderId, timestamp: new Date().toISOString() });
      }
      if (onStatusChange) {
        onStatusChange('IN_TRANSIT');
      }
    }
  };

  const handleTouchOrMouseUp = () => {
    if (pickupConfirmed) return;
    setIsDragging(false);
    if (sliderPosition < 90) {
      setSliderPosition(0);
    }
  };

  const handleAcceptDelivery = () => {
    setHasAcceptedRequest(true);
    if (socket) {
      socket.emit('delivery:accept', { orderId: request.orderId, riderId: 'RIDER-RAHUL-902' });
    }
    if (onStatusChange) {
      onStatusChange('ACCEPTED');
    }
  };

  const handleCompleteDelivery = () => {
    setOrderDelivered(true);
    if (socket) {
      socket.emit('delivery:delivered', { orderId: request.orderId });
    }
    if (onStatusChange) {
      onStatusChange('DELIVERED');
    }
  };

  return (
    <div 
      className="min-h-screen bg-[#FAF9F6] text-[#0F172A] pb-24 font-['Plus_Jakarta_Sans',sans-serif]"
      onMouseMove={handleTouchOrMouseMove}
      onMouseUp={handleTouchOrMouseUp}
      onTouchMove={handleTouchOrMouseMove}
      onTouchEnd={handleTouchOrMouseUp}
    >
      {/* 🛵 Top Header / Status Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 shadow-sm">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF5200] to-[#FF7A00] flex items-center justify-center text-white font-bold text-lg shadow-md">
              🛵
            </div>
            <div>
              <h1 className="text-base font-bold text-[#0F172A] leading-tight">Good Morning, Rahul!</h1>
              <p className="text-xs text-[#64748B] flex items-center gap-1 font-medium">
                <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-[#10B981] animate-pulse' : 'bg-slate-400'}`}></span>
                {isOnline ? 'Active Rider • Miyapur Zone' : 'Offline'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`px-3 py-1.5 rounded-full font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm ${
              isOnline 
                ? 'bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100' 
                : 'bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-100'
            }`}
          >
            {isOnline ? '🔴 GO OFFLINE' : '🟢 GO ONLINE'}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {/* Offline Banner */}
        {!isOnline && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
            <p className="text-amber-800 font-semibold text-sm">You are currently offline</p>
            <p className="text-xs text-amber-600 mt-1">Turn your status to ONLINE to receive nearby delivery requests.</p>
          </div>
        )}

        {/* 🚨 NEW DELIVERY REQUEST (30-second Countdown Timer) */}
        {isOnline && !hasAcceptedRequest && !orderDelivered && (
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-[0_12px_32px_rgba(255,82,0,0.15)] animate-spring-pop">
            {/* Header Timer Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-200 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF5200] flex items-center justify-center font-bold">
                  <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">NEW DELIVERY REQUEST</div>
                  <div className="text-sm font-extrabold text-[#FF5200] flex items-center gap-1">
                    ⏱️ ACCEPT WITHIN 00:{countdown < 10 ? `0${countdown}` : countdown} SECONDS
                  </div>
                </div>
              </div>

              {/* Radial Progress Ring Indicator */}
              <div className="w-10 h-10 rounded-full border-4 border-orange-100 border-t-[#FF5200] flex items-center justify-center font-bold text-xs text-[#FF5200]">
                {countdown}s
              </div>
            </div>

            {/* Pickup Location */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-[#10B981] flex items-center justify-center mt-0.5 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#10B981] uppercase tracking-wider">PICKUP LOCATION</span>
                  <h3 className="text-sm font-bold text-[#0F172A]">{request.chefName}</h3>
                  <p className="text-xs text-[#64748B] font-medium">{request.chefAddress} ({request.chefDistance} away)</p>
                </div>
              </div>

              {/* Connector line */}
              <div className="w-0.5 h-4 bg-slate-200 ml-3.5 -my-1"></div>

              {/* Drop Location */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-orange-100 text-[#FF5200] flex items-center justify-center mt-0.5 shrink-0">
                  <Navigation className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#FF5200] uppercase tracking-wider">DROP LOCATION</span>
                  <h3 className="text-sm font-bold text-[#0F172A]">{request.customerName}</h3>
                  <p className="text-xs text-[#64748B] font-medium">{request.customerAddress} ({request.dropDistance})</p>
                </div>
              </div>
            </div>

            {/* Earnings Card */}
            <div className="mt-4 bg-[#FAF9F6] rounded-2xl p-3.5 border border-slate-200/60 flex justify-between items-center">
              <div>
                <span className="text-xs text-[#64748B] font-semibold">Est. Earnings for Trip</span>
                <div className="text-xl font-extrabold text-[#0F172A] flex items-baseline gap-1">
                  ₹{request.estimatedEarnings}
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                    +₹{request.distanceBonus} Bonus
                  </span>
                </div>
              </div>
              <div className="text-right text-xs text-[#64748B] font-semibold">
                Total Dist: <span className="text-[#0F172A] font-bold">4.0 km</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => setCountdown(0)}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs tracking-wide transition-all"
              >
                DECLINE
              </button>
              <button 
                onClick={handleAcceptDelivery}
                className="w-full py-3 bg-gradient-to-r from-[#FF5200] to-[#FF7A00] text-white font-bold rounded-2xl text-xs tracking-wide shadow-[0_4px_16px_rgba(255,82,0,0.3)] hover:opacity-95 transition-all flex items-center justify-center gap-1.5"
              >
                🟢 ACCEPT DELIVERY
              </button>
            </div>
          </div>
        )}

        {/* 🗺️ ACTIVE NAVIGATION & PICKUP VIEW */}
        {hasAcceptedRequest && !orderDelivered && (
          <div className="space-y-4">
            {/* Interactive Vector Map Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md">
              <div className="relative h-56 bg-slate-900 overflow-hidden">
                {/* SVG Vector Map Mock representation */}
                <svg className="w-full h-full opacity-80" viewBox="0 0 400 220" fill="none">
                  {/* Grid Lines */}
                  <path d="M0 40 H400 M0 90 H400 M0 140 H400 M0 190 H400" stroke="#1E293B" strokeWidth="1" />
                  <path d="M50 0 V220 M120 0 V220 M200 0 V220 M280 0 V220 M350 0 V220" stroke="#1E293B" strokeWidth="1" />
                  
                  {/* Road Paths */}
                  <path d="M 30 180 Q 120 120, 210 140 T 370 40" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 30 180 Q 120 120, 210 140 T 370 40" stroke="#FF5200" strokeWidth="4" strokeDasharray="8 6" className="animate-pulse" />

                  {/* Rider Position Dot */}
                  <g transform="translate(120, 140)">
                    <circle r="14" fill="#FF5200" fillOpacity="0.2" className="animate-ping" />
                    <circle r="8" fill="#FF5200" stroke="#FFFFFF" strokeWidth="2" />
                  </g>

                  {/* Kitchen Marker */}
                  <g transform="translate(210, 140)">
                    <circle r="10" fill="#10B981" />
                    <text x="0" y="4" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">🍳</text>
                  </g>

                  {/* Dropoff Marker */}
                  <g transform="translate(370, 40)">
                    <circle r="10" fill="#3B82F6" />
                    <text x="0" y="4" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">🏠</text>
                  </g>
                </svg>

                {/* Floating GPS Banner */}
                <div className="absolute top-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md rounded-2xl p-2.5 text-white flex items-center justify-between border border-slate-700/60 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">LIVE GPS ROUTE</div>
                      <div className="text-xs font-bold text-white">0.8 km to Kitchen • 3 mins</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/30">
                    {request.chefStatus}
                  </span>
                </div>
              </div>

              {/* Order Info Details */}
              <div className="p-4 bg-white space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">Order #{request.orderId}</h4>
                    <p className="text-xs text-[#64748B] font-medium">{request.items}</p>
                  </div>
                  <a href="tel:+919876543210" className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>

                {/* Chef pickup status badge */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-emerald-900">Chef Status: Ready for Pickup</div>
                    <div className="text-[11px] text-emerald-700 font-medium">Packaging inspected & sealed by home chef</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 🔴 >>> SLIDE TO CONFIRM PICKUP SLIDER <<< */}
            {!pickupConfirmed ? (
              <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-md">
                <div className="text-center mb-2">
                  <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">CONFIRM PICKUP AT KITCHEN</span>
                </div>

                <div 
                  ref={sliderRef}
                  onMouseDown={handleTouchOrMouseDown}
                  onTouchStart={handleTouchOrMouseDown}
                  className="relative h-14 bg-gradient-to-r from-orange-100 via-orange-50 to-orange-100 rounded-2xl p-1 overflow-hidden border border-orange-200 flex items-center justify-center select-none cursor-pointer"
                >
                  <span className="text-xs font-extrabold text-[#FF5200] uppercase tracking-wider pointer-events-none flex items-center gap-1">
                    &gt;&gt;&gt; SLIDE TO CONFIRM PICKUP &gt;&gt;&gt;
                  </span>

                  {/* Drag Handle Knob */}
                  <div 
                    style={{ left: `${sliderPosition}%` }}
                    className="absolute top-1 bottom-1 w-12 bg-gradient-to-r from-[#FF5200] to-[#FF7A00] rounded-xl flex items-center justify-center text-white shadow-lg transition-all duration-75"
                  >
                    <ArrowRight className="w-5 h-5 font-bold" />
                  </div>
                </div>
              </div>
            ) : (
              /* Out for delivery state */
              <div className="bg-emerald-600 text-white rounded-3xl p-5 shadow-lg space-y-4 animate-fade-in-up">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                    📦
                  </div>
                  <div>
                    <h3 className="text-base font-bold">Food Picked Up! Out for Delivery</h3>
                    <p className="text-xs text-emerald-100">Heading to {request.customerName} ({request.customerAddress})</p>
                  </div>
                </div>

                <button 
                  onClick={handleCompleteDelivery}
                  className="w-full py-3.5 bg-white text-emerald-700 font-extrabold rounded-2xl text-xs uppercase tracking-wider shadow-md hover:bg-emerald-50 transition-all"
                >
                  ✅ MARK ORDER DELIVERED TO CUSTOMER
                </button>
              </div>
            )}
          </div>
        )}

        {/* Order Completed Screen */}
        {orderDelivered && (
          <div className="bg-white rounded-3xl p-6 text-center border border-slate-200/80 shadow-md space-y-3 animate-spring-pop">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl">
              🎉
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Trip Completed Successfully!</h3>
            <p className="text-xs text-[#64748B]">Earnings of ₹{request.estimatedEarnings} added to your daily wallet settlement.</p>

            <button 
              onClick={() => {
                setHasAcceptedRequest(false);
                setPickupConfirmed(false);
                setOrderDelivered(false);
                setCountdown(30);
              }}
              className="w-full py-3 bg-[#FF5200] text-white font-bold rounded-2xl text-xs transition-all shadow-md mt-2"
            >
              READY FOR NEXT TRIP
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
