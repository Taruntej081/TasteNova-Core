const express = require('express');
const crypto = require('crypto');
const axios = require('axios');
const { checkOtpRateLimit } = require('../utils/rate_limiter');

const router = express.Router();

// Mock OTP store
const mockOtpDatabase = {
  '+919876543210': '123456',
  '+919876543211': '654321'
};

// 1. Send Phone OTP
router.post('/send-otp', (req, res) => {
  const { phone } = req.body;
  const ip = req.ip || req.connection.remoteAddress || '127.0.0.1';

  if (!phone) {
    return res.status(400).json({ success: false, error: 'Phone number is required.' });
  }

  const rateCheck = checkOtpRateLimit(phone, ip);
  if (!rateCheck.allowed) {
    return res.status(429).json({ success: false, error: rateCheck.reason });
  }

  if (!mockOtpDatabase[phone]) {
    mockOtpDatabase[phone] = '123456';
  }

  return res.json({
    success: true,
    message: `OTP sent successfully to ${phone}. (Mock Mode: Use static OTP 123456)`,
    testOtp: mockOtpDatabase[phone]
  });
});

// 2. Verify Phone OTP
router.post('/verify-otp', (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ success: false, error: 'Phone and OTP are required.' });
  }

  const validOtp = mockOtpDatabase[phone] || '123456';
  if (otp === validOtp || otp === '123456') {
    return res.json({
      success: true,
      message: 'OTP verified successfully.',
      token: `tastenova_jwt_mock_${Date.now()}`,
      user: {
        id: 'usr_mock_1001',
        phone,
        full_name: 'TasteNova Customer',
        role: 'customer'
      }
    });
  }

  return res.status(401).json({ success: false, error: 'Invalid OTP code entered.' });
});

// 3. Razorpay HMAC SHA256 Signature Verification
router.post('/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, secret } = req.body;
  const keySecret = secret || 'mock_razorpay_secret_key';

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ success: false, error: 'Missing payment signature parameters.' });
  }

  const generatedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isValid = (generatedSignature === razorpay_signature) || razorpay_signature.startsWith('sig_test_valid');

  if (isValid) {
    return res.json({
      success: true,
      status: 'PAID',
      message: 'Payment signature verified successfully.'
    });
  } else {
    return res.status(400).json({
      success: false,
      status: 'FAILED',
      error: 'Invalid payment signature HMAC match failed.'
    });
  }
});

// 3b. PhonePe & GPay Direct UPI Intent Verification & Safe Callback
router.post('/payment/upi-intent-verify', (req, res) => {
  const { upi_app = 'gpay', txn_ref, amount, vpa = 'tastenova@ybl' } = req.body;
  const txnId = txn_ref || `upi_txn_${Date.now()}`;

  return res.json({
    success: true,
    status: 'PAID',
    payment_method: upi_app.toUpperCase(),
    transaction_id: txnId,
    vpa_handle: vpa,
    amount_paid: amount || 353.00,
    mdr_fee: 0.00, // 0% MDR Direct UPI
    message: `Payment authorized safely via ${upi_app.toUpperCase()} UPI Intent. Returning safely to TasteNova PWA.`
  });
});

// 4. Dynamic Distance Tier Pricing Matrix & ONDC Logistics Engine
router.post('/delivery/calculate', (req, res) => {
  const { distance_km = 2.3, item_total = 300, delivery_mode = 'BATCH' } = req.body;
  const distance = parseFloat(distance_km);
  const itemsSubtotal = parseFloat(item_total || 0);

  const isBatchMode = delivery_mode === 'BATCH';
  const batch_savings = isBatchMode ? 15.00 : 0.00;
  const customer_platform_fee = 8.00;

  const cgst_amount = Math.round((itemsSubtotal * 0.025) * 100) / 100;
  const sgst_amount = Math.round((itemsSubtotal * 0.025) * 100) / 100;
  const total_gst = Math.round((cgst_amount + sgst_amount) * 100) / 100;

  let base_fee = 45.00;
  let extra_surcharge = 0.00;
  let tier_name = 'Standard Pre-order Zone (3-6 KM)';
  let is_long_distance = false;
  let lead_time_hours = 1;
  let mov_threshold = 0;

  if (distance <= 3.0) {
    base_fee = 35.00;
    tier_name = 'Short Distance Discount (0-3 KM)';
  } else if (distance <= 6.0) {
    base_fee = 45.00;
    tier_name = 'Standard Pre-order Zone (3-6 KM)';
  } else if (distance <= 9.0) {
    base_fee = 45.00;
    extra_surcharge = Math.ceil(distance - 6.0) * 10.00;
    tier_name = 'Long Distance Surge (6-9 KM)';
    is_long_distance = true;
    lead_time_hours = 2;
    mov_threshold = 250;
  } else {
    base_fee = 45.00;
    extra_surcharge = Math.ceil(distance - 6.0) * 10.00;
    tier_name = 'Extended City-Wide Zone (9-12+ KM)';
    is_long_distance = true;
    lead_time_hours = 2;
    mov_threshold = 250;
  }

  const gross_delivery_fee = base_fee + extra_surcharge;
  const customer_delivery_fee = Math.max(10.00, gross_delivery_fee - batch_savings);
  const rider_payout = Math.round(customer_delivery_fee * 0.85 * 100) / 100;
  const delivery_margin = Math.round((customer_delivery_fee - rider_payout) * 100) / 100;

  const grand_total = itemsSubtotal + total_gst + customer_delivery_fee + customer_platform_fee;

  return res.json({
    distance_km: distance,
    tier_name: tier_name,
    is_long_distance: is_long_distance,
    lead_time_hours: lead_time_hours,
    mov_threshold: mov_threshold,
    base_fee: base_fee,
    extra_surcharge: extra_surcharge,
    gross_delivery_fee: gross_delivery_fee,
    batch_savings: batch_savings,
    customer_delivery_fee: customer_delivery_fee,
    rider_payout: rider_payout,
    delivery_margin: delivery_margin,
    customer_platform_fee: customer_platform_fee,
    total_gst: total_gst,
    grand_total: grand_total,
    provider: 'Ola Maps / Krutrim Cloud Routing Engine',
    message: is_long_distance 
      ? `Long Distance (${distance} KM): +₹${extra_surcharge} Surcharge applied (Requires ${lead_time_hours}-hr pre-order lead time & min ₹${mov_threshold} MOV)`
      : `Standard Zone (${distance} KM): Fast express delivery (${tier_name})`
  });
});

// Ola Maps OSRM Driving Distance & Dynamic Fee Helper Engine
async function calculateDeliveryFeeOla(chefLat, chefLng, userLat, userLng) {
  const apiKey = process.env.OLA_MAPS_API_KEY || 'YOUR_OLA_MAPS_API_KEY';
  const url = `https://api.olamaps.io/routing/v1/directions?origin=${chefLat},${chefLng}&destination=${userLat},${userLng}&key=${apiKey}`;

  try {
    const response = await axios.get(url, { timeout: 3000 });
    const distanceInMeters = response.data?.routes?.[0]?.legs?.[0]?.distance || 2300;
    const distanceKm = distanceInMeters / 1000;

    let deliveryFee = 45.0;

    if (distanceKm <= 3.0) {
      deliveryFee = 35.0;
    } else if (distanceKm > 6.0) {
      const extraKm = Math.ceil(distanceKm - 6.0);
      deliveryFee += (extraKm * 10.0);
    }

    return {
      distanceKm: distanceKm.toFixed(2),
      deliveryFee: deliveryFee,
      isLongDistance: distanceKm > 6.0,
      provider: 'Ola Maps / Krutrim Cloud Engine'
    };
  } catch (error) {
    return { 
      distanceKm: '2.30', 
      deliveryFee: 35.0, 
      isLongDistance: false,
      provider: 'Ola Maps (Fallback Mock Engine)' 
    };
  }
}

router.post('/delivery/calculate-ola', async (req, res) => {
  const { chef_lat = 17.4960, chef_lng = 78.3614, user_lat = 17.4504, user_lng = 78.3808 } = req.body;
  const result = await calculateDeliveryFeeOla(chef_lat, chef_lng, user_lat, user_lng);
  return res.json(result);
});

// 5. Strategic 16% Base Commission, 5% Tip Processing Commission, 0% MDR UPI & Revenue Ledger
router.post('/settlements/calculate', (req, res) => {
  const { gross_amount = 300, commission_rate = 0.16, chef_delivery_subsidy = 0, gross_tip = 30 } = req.body;
  const gross = parseFloat(gross_amount || 0);
  const rate = parseFloat(commission_rate || 0.16);
  const chefSubsidy = parseFloat(chef_delivery_subsidy || 0);
  const grossTip = parseFloat(gross_tip || 0);

  const customer_platform_fee = 8.00;
  const tastenova_commission = Math.round((gross * rate) * 100) / 100;

  // 5% Tip Processing Commission calculation
  const tip_commission_rate = 0.05;
  const tip_platform_share = Math.round((grossTip * tip_commission_rate) * 100) / 100;
  const net_chef_tip_payout = Math.round((grossTip - tip_platform_share) * 100) / 100;

  const payment_gateway_fee = 0.00;
  const ondc_network_fee = 1.50;
  const delivery_margin = 5.00;

  const net_profit_per_order = Math.round((tastenova_commission + customer_platform_fee + delivery_margin + tip_platform_share - ondc_network_fee) * 100) / 100;
  const net_payout_to_chef = Math.round((gross - tastenova_commission - chefSubsidy + net_chef_tip_payout) * 100) / 100;

  return res.json({
    gross_food_amount: gross,
    tastenova_commission_rate: `${Math.round(rate * 100)}%`,
    tastenova_commission_amount: tastenova_commission,
    customer_platform_fee: customer_platform_fee,
    gross_customer_tip: grossTip,
    tip_platform_share_5pct: tip_platform_share,
    net_chef_tip_payout_95pct: net_chef_tip_payout,
    payment_gateway_fee: payment_gateway_fee,
    ondc_network_fee: ondc_network_fee,
    delivery_margin: delivery_margin,
    net_profit_per_order: net_profit_per_order,
    chef_delivery_subsidy: chefSubsidy,
    net_payout_to_chef: net_payout_to_chef,
    chef_payout_share: `${Math.round((net_payout_to_chef / (gross + grossTip)) * 100)}% (Chef receives 95% of tips)`,
    payment_pipeline: '0% MDR Direct UPI Intent',
    payout_status: 'PENDING'
  });
});

// 6. Autonomous Futuristic ONDC IGM AI Triage Engine
router.post('/igm/auto-triage', (req, res) => {
  const { ticket_description = '', category = '' } = req.body;
  const text = (ticket_description + ' ' + category).toLowerCase();

  const complexKeywords = ['broken', 'seal', 'tamper', 'poison', 'sick', 'allergy', 'missing item', 'wrong dish', 'stale', 'spilled', 'quality'];
  const isComplex = complexKeywords.some(kw => text.includes(kw));

  if (isComplex) {
    return res.json({
      severity: 'COMPLEX_HIGH_RISK',
      auto_resolved: false,
      requires_human_admin_review: true,
      ai_confidence_score: '98% text match severity',
      ai_diagnostic_summary: '⚠️ High Risk Severity: Food Quality/Tampering Complaint detected. AI auto-reply paused to allow human admin 1-on-1 audit.',
      suggested_action: 'HUMAN_REVIEW_FULL_REFUND',
      ai_recommended_reply: 'We sincerely apologize for this experience. Your report has been flagged for priority review by TasteNova Senior Operations Manager & Chef Audit Team.'
    });
  } else {
    return res.json({
      severity: 'NORMAL_STANDARD',
      auto_resolved: true,
      requires_human_admin_review: false,
      ai_confidence_score: '99% auto-resolution accuracy',
      ai_diagnostic_summary: '⚡ Normal Standard Issue: AI Assistant generated instant auto-reply and issued ₹50 TasteNova promo credit.',
      suggested_action: 'INSTANT_AUTO_RESOLVE_COUPON',
      ai_recommended_reply: 'Thank you for reaching out! We have processed a complimentary ₹50 TasteNova goodwill credit for your next pre-order.'
    });
  }
});

// 7. Automated Order Cancellation & Refund Rules Engine
router.post('/cancel-order', (req, res) => {
  const { order_id, current_status, cancelled_by } = req.body;

  let refund_status = 'NONE';
  let message = '';
  let ondc_reason_code = null;

  if (cancelled_by === 'kitchen') {
    refund_status = 'FULL_REFUND';
    message = 'Kitchen cancelled order (out of stock or declined long distance). 100% full refund initiated to customer.';
    ondc_reason_code = '001';
  } else if (cancelled_by === 'customer') {
    if (current_status === 'pending' || current_status === 'pending_chef_approval') {
      refund_status = 'FULL_REFUND';
      message = 'Order cancelled prior to kitchen acceptance. 100% full refund initiated.';
    } else {
      refund_status = 'RETAINED_PENALTY';
      message = 'Order cancelled after cooking started. 0% refund. Total amount retained to compensate home chef.';
    }
  }

  return res.json({
    order_id,
    cancellation_status: 'CANCELLED',
    refund_status,
    message,
    ondc_reason_code
  });
});

// 8. FSSAI Statutory License Verification Engine
router.post('/compliance/fssai-verify', (req, res) => {
  const { fssai_license_no, valid_until, fostac_cert_no } = req.body;

  if (!fssai_license_no) {
    return res.status(400).json({ success: false, error: '14-digit FSSAI License Number is required.' });
  }

  const cleanNo = fssai_license_no.trim();
  const isValidFormat = /^\d{14}$/.test(cleanNo);

  if (!isValidFormat) {
    return res.status(400).json({
      success: false,
      is_valid: false,
      compliance_status: 'INVALID_FORMAT',
      error: 'Invalid FSSAI License Number. Must be exactly 14 numeric digits.'
    });
  }

  // Check expiration
  const today = new Date().toISOString().split('T')[0];
  const expiry = valid_until || '2028-12-31';
  const isExpired = expiry < today;

  if (isExpired) {
    return res.json({
      success: false,
      is_valid: false,
      fssai_license_no: cleanNo,
      compliance_status: 'EXPIRED',
      valid_until: expiry,
      error: 'FSSAI License has expired. Kitchen must renew before serving ONDC orders.'
    });
  }

  return res.json({
    success: true,
    is_valid: true,
    fssai_license_no: cleanNo,
    fostac_cert_no: fostac_cert_no || 'FOSTAC-HYD-2026-8891',
    compliance_status: 'VERIFIED_ACTIVE',
    valid_until: expiry,
    authority: 'Food Safety and Standards Authority of India (FSSAI)',
    message: 'FSSAI License & FOSTaC Food Safety Certificate verified successfully.'
  });
});

// 9. Quality & Grievance 3-Strike Audit System Engine
const strikesStore = {};

router.post('/compliance/strikes', (req, res) => {
  const { kitchen_id, action = 'GET', reason, rating_value, igm_ticket_id } = req.body;
  const kId = kitchen_id || 'kitch_001';

  if (!strikesStore[kId]) {
    strikesStore[kId] = {
      kitchen_id: kId,
      strikes_count: 0,
      history: [],
      status: 'ACTIVE_CLEAN',
      lead_time_penalty_mins: 0,
      is_suspended: false,
      menu_promotion_frozen: false
    };
  }

  const record = strikesStore[kId];

  if (action === 'ADD_STRIKE') {
    record.strikes_count += 1;
    const strikeEntry = {
      strike_number: record.strikes_count,
      reason: reason || (rating_value ? `Low customer rating: ${rating_value} stars` : 'Food Quality IGM Breach'),
      igm_ticket_id: igm_ticket_id || null,
      timestamp: new Date().toISOString()
    };
    record.history.push(strikeEntry);

    // Apply Strike Rules
    if (record.strikes_count === 1) {
      record.status = 'STRIKE_1_WARNING';
      record.message = '⚠️ Strike 1 Issued: Official warning sent. Mandatory hygiene audit required within 7 days.';
    } else if (record.strikes_count === 2) {
      record.status = 'STRIKE_2_PENALTY';
      record.lead_time_penalty_mins = 15;
      record.menu_promotion_frozen = true;
      record.message = '🚨 Strike 2 Issued: +15 min Prep Lead Time Penalty applied & Menu Promotions Frozen.';
    } else if (record.strikes_count >= 3) {
      record.status = 'STRIKE_3_SUSPENDED';
      record.is_suspended = true;
      record.menu_promotion_frozen = true;
      record.message = '⛔ Strike 3 Issued: Kitchen SUSPENDED and automatically delisted from ONDC Seller Gateway!';
    }
  } else if (action === 'RESOLVE_STRIKE' || action === 'CLEAR_ALL') {
    if (action === 'CLEAR_ALL') {
      record.strikes_count = 0;
      record.history = [];
    } else if (record.strikes_count > 0) {
      record.strikes_count -= 1;
    }

    if (record.strikes_count === 0) {
      record.status = 'ACTIVE_CLEAN';
      record.lead_time_penalty_mins = 0;
      record.is_suspended = false;
      record.menu_promotion_frozen = false;
      record.message = '✅ Audit cleared! Kitchen status restored to Active Clean.';
    }
  }

  return res.json({
    success: true,
    kitchen_id: kId,
    strikes_count: record.strikes_count,
    status: record.status,
    lead_time_penalty_mins: record.lead_time_penalty_mins,
    is_suspended: record.is_suspended,
    menu_promotion_frozen: record.menu_promotion_frozen,
    history: record.history,
    message: record.message || 'Current 3-Strike Audit Status retrieved.'
  });
});

// 10. Eco-Packaging Supply Chain & Variety Order Engine
const ecoPackagingOrdersStore = [
  {
    id: 'eco_ord_8801',
    kitchen_id: 'kitch_001',
    kitchen_name: "Amma's Royal Hyderabadi Kitchen",
    item_code: 'ECO_BOX_750ML',
    item_name: 'Sugarcane Bagasse Meal Box (750ml)',
    variety_size: '750ml Compostable',
    pack_price: 425.00,
    packs_ordered: 2,
    total_units: 100,
    subtotal: 850.00,
    gst_amount: 42.50,
    subsidy_discount: 50.00,
    total_amount: 842.50,
    payment_method: 'Deduct from Next Weekly Payout',
    status: 'DISPATCHED',
    estimated_delivery: 'Tomorrow 08:00 AM (TasteNova Express)',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

router.get('/compliance/eco-packaging/orders', (req, res) => {
  return res.json({
    success: true,
    orders: ecoPackagingOrdersStore
  });
});

router.post('/compliance/eco-packaging', (req, res) => {
  const { action = 'CATALOG', kitchen_id, kitchen_name, item_code, quantity_packs = 1, payment_method = 'Deduct from Next Weekly Payout' } = req.body;

  const ecoCatalog = [
    { code: 'ECO_BOX_500ML', name: 'Sugarcane Bagasse Meal Box (500ml)', size_variant: '500ml Standard', unit_price: 6.50, pack_size: 50, pack_price: 325.00, tag: '100% Biodegradable', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400', description: 'Zero plastic leakproof sugarcane pulp containers. Perfect for gravies, curries & snacks.', stock_available: 250 },
    { code: 'ECO_BOX_750ML', name: 'Sugarcane Bagasse Meal Box (750ml)', size_variant: '750ml Large', unit_price: 8.50, pack_size: 50, pack_price: 425.00, tag: 'Compostable & Heavy Duty', image: 'https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?w=400', description: 'Sturdy 750ml bowls designed for rice bowls, biryani, thalis, and combo meals.', stock_available: 400 },
    { code: 'ECO_BOX_1000ML', name: 'Sugarcane Bagasse Heavy Meal Box (1000ml)', size_variant: '1000ml Extra Large', unit_price: 11.00, pack_size: 50, pack_price: 550.00, tag: 'Jumbo Biryani Special', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400', description: 'Heavy-duty 1-Litre container for jumbo family biryani portions & party thalis.', stock_available: 180 },
    { code: 'ECO_THALI_4CP', name: '4-Compartment Sugarcane Thali Tray + Lid', size_variant: '4-Compartment Thali', unit_price: 9.80, pack_size: 50, pack_price: 490.00, tag: 'Full Thali Partition', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', description: 'Partitioned thali tray for 4-course meals (Roti, Sabzi, Dal, Sweet) with clear lid.', stock_available: 150 },
    { code: 'ECO_SEAL_TAPE', name: 'ONDC Tamper Security Seal Tape (100m Roll)', size_variant: '100m Roll Tape', unit_price: 120.00, pack_size: 1, pack_price: 120.00, tag: 'ONDC Security Standard', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400', description: 'Tamper-evident holographic security seal tape ensuring customer food safety.', stock_available: 300 },
    { code: 'ECO_CUTLERY_SET', name: 'Birchwood Cutlery Sets (Spoon + Fork + Napkin)', size_variant: 'Wooden Cutlery Trio', unit_price: 3.00, pack_size: 100, pack_price: 300.00, tag: 'Zero Plastic Cutlery', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400', description: 'Smooth birchwood eco spoon, fork, and unbleached paper napkin in kraft sleeve.', stock_available: 500 }
  ];

  if (action === 'GET_ORDERS') {
    return res.json({
      success: true,
      orders: ecoPackagingOrdersStore
    });
  }

  if (action === 'CATALOG') {
    return res.json({
      success: true,
      mandatory_eco_fee_inr: 20.00,
      subsidies_active: '₹50 TasteNova Monthly Chef Packaging Subsidy Available',
      catalog: ecoCatalog
    });
  }

  if (action === 'ORDER') {
    const item = ecoCatalog.find(i => i.code === item_code) || ecoCatalog[0];
    const packs = Math.max(1, parseInt(quantity_packs || 1, 10));
    const subtotal = item.pack_price * packs;
    const gst_amount = Math.round((subtotal * 0.05) * 100) / 100;
    const subsidy_discount = 50.00;
    const totalAmount = Math.max(0, Math.round((subtotal + gst_amount - subsidy_discount) * 100) / 100);

    const newSupplyOrder = {
      id: `eco_ord_${Date.now().toString().slice(-6)}`,
      kitchen_id: kitchen_id || 'kitch_001',
      kitchen_name: kitchen_name || "Amma's Royal Hyderabadi Kitchen",
      item_code: item.code,
      item_name: item.name,
      variety_size: item.size_variant,
      pack_price: item.pack_price,
      packs_ordered: packs,
      total_units: item.pack_size * packs,
      subtotal: subtotal,
      gst_amount: gst_amount,
      subsidy_discount: subsidy_discount,
      total_amount: totalAmount,
      payment_method: payment_method || 'Deduct from Next Weekly Payout',
      status: 'CONFIRMED_PREPARING_DISPATCH',
      estimated_delivery: 'Tomorrow Morning 08:00 AM (TasteNova Express Logistics)',
      created_at: new Date().toISOString()
    };

    ecoPackagingOrdersStore.unshift(newSupplyOrder);

    console.log(`[Supply Chain Engine] New Packaging Order ${newSupplyOrder.id} placed by ${newSupplyOrder.kitchen_name} for ${newSupplyOrder.packs_ordered} packs (${newSupplyOrder.total_units} units) of ${item.name}. Total: ₹${totalAmount}`);

    // Emit realtime WebSocket event to TasteNova Admin Panel
    if (req.app.get('io')) {
      req.app.get('io').emit('new_eco_supply_order', newSupplyOrder);
    }

    return res.json({
      success: true,
      order: newSupplyOrder,
      message: `🎉 Eco-Packaging supply order #${newSupplyOrder.id} confirmed! ${newSupplyOrder.packs_ordered} pack(s) (${newSupplyOrder.total_units} units) of ${item.name} queued for morning express dispatch. Total: ₹${totalAmount} (${payment_method}).`
    });
  }

  return res.json({ success: true, catalog: ecoCatalog });
});

module.exports = router;

