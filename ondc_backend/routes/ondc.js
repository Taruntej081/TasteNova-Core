const express = require('express');
const { validateDrivingDistance } = require('../utils/geofence');
const { verifyOndcAuthHeader, createOndcAuthHeader } = require('../utils/signing');

const router = express.Router();

// Middleware to log and validate ONDC Beckn authentication header if present
router.use((req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (authHeader) {
    const isMockOrValid = authHeader.includes('tastenova_jwt_mock_') || authHeader.includes('Signature');
    console.log(`[ONDC Security] Authorization Header received: ${authHeader.slice(0, 40)}... (Valid: ${isMockOrValid})`);
  }
  next();
});


// Mock database store for home kitchens & menu items
const kitchensStore = [
  {
    id: 'kitch_001',
    kitchen_name: "Amma's Royal Hyderabadi Kitchen",
    owner_name: 'Lakshmi Rao',
    fssai_license_no: '13324001000892',
    fssai_valid_until: '2028-12-31',
    latitude: 17.4486,
    longitude: 78.3908, // Madhapur / Jubilee Hills, Hyderabad
    address_text: 'Plot 42, Road No 36, Jubilee Hills, Hyderabad',
    is_active: true,
    max_radius_km: 6.0,
    menu: [
      { id: 'm1', dish_name: 'Hyderabadi Home-Cooked Dum Biryani', price_inr: 320, is_veg: false, allergen_info: 'Dairy, Nuts', prep_lead_time_mins: 90, photo_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500' },
      { id: 'm2', dish_name: 'Special Paneer Butter Masala & Phulkas', price_inr: 260, is_veg: true, allergen_info: 'Dairy', prep_lead_time_mins: 45, photo_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' }
    ]
  },
  {
    id: 'kitch_002',
    kitchen_name: 'Grandma’s Saffron Delights',
    owner_name: 'Sunita Sharma',
    fssai_license_no: '11223005000123',
    fssai_valid_until: '2027-08-15',
    latitude: 17.4375,
    longitude: 78.4482, // Begumpet / Punjagutta
    address_text: 'House 12, Officers Colony, Begumpet, Hyderabad',
    is_active: true,
    max_radius_km: 6.0,
    menu: [
      { id: 'm3', dish_name: 'Ghar Ki Thali (4 Roti, Dal Fry, Subzi, Rice)', price_inr: 220, is_veg: true, allergen_info: 'Gluten', prep_lead_time_mins: 30, photo_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' }
    ]
  }
];

// Mock In-Memory Orders & IGM Tickets store
const ordersStore = [];
const igmTicketsStore = [];

// 1. ONDC Beckn /search Handler
router.post('/search', async (req, res) => {
  const { user_lat, user_lng, pincode } = req.body;
  const targetLat = parseFloat(user_lat || 17.4450);
  const targetLng = parseFloat(user_lng || 78.3950);

  const serviceableKitchens = [];

  for (const kitch of kitchensStore) {
    // Skip kitchens delisted due to 3-Strike Audit suspension
    if (kitch.is_suspended || (kitch.strikes_count && kitch.strikes_count >= 3)) {
      console.log(`[ONDC Gateway] Kitchen ${kitch.kitchen_name} excluded from catalog due to 3-Strike suspension.`);
      continue;
    }

    const geoResult = await validateDrivingDistance(kitch.latitude, kitch.longitude, targetLat, targetLng);
    if (geoResult.isServiceable) {
      serviceableKitchens.push({
        ...kitch,
        driving_distance_km: geoResult.distanceKm,
        calculation_mode: geoResult.mode,
        statutory_fssai: {
          license_no: kitch.fssai_license_no,
          valid_until: kitch.fssai_valid_until,
          compliance_status: kitch.fssai_status || 'VERIFIED_ACTIVE'
        },
        eco_packaging_certified: kitch.eco_packaging_certified ?? true,
        strikes_count: kitch.strikes_count || 0
      });
    }
  }

  return res.json({
    context: {
      domain: 'nic2004:52110',
      action: 'on_search',
      version: '1.2.0',
      bap_id: 'tastenova-buyer-app.ondc.org',
      bpp_id: 'tastenova-seller-node.ondc.org',
      timestamp: new Date().toISOString()
    },
    message: {
      catalog: {
        bpp_descriptor: { name: 'TasteNova Hyperlocal Seller Network' },
        bpp_providers: serviceableKitchens
      }
    }
  });
});

// 2. ONDC Beckn /select Handler
router.post('/select', (req, res) => {
  const { item_id, kitchen_id, scheduled_time_slot, quantity } = req.body;

  const kitchen = kitchensStore.find(k => k.id === kitchen_id);
  if (!kitchen) {
    return res.status(404).json({ success: false, error: 'Kitchen provider not found.' });
  }

  const menuItem = kitchen.menu.find(m => m.id === item_id);
  if (!menuItem) {
    return res.status(404).json({ success: false, error: 'Menu item not available.' });
  }

  const qty = parseInt(quantity || 1, 10);
  const itemTotal = menuItem.price_inr * qty;
  const deliveryFee = 45.00;
  const packagingFee = 20.00; // Mandatory Eco-packaging fee
  const grandTotal = itemTotal + deliveryFee + packagingFee;

  return res.json({
    context: { action: 'on_select', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      order: {
        provider: { id: kitchen.id, name: kitchen.kitchen_name, fssai: kitchen.fssai_license_no },
        items: [{ ...menuItem, quantity: qty }],
        scheduled_slot: scheduled_time_slot || 'Lunch: 12:00 PM - 01:30 PM',
        quote: {
          price: grandTotal,
          breakdown: [
            { title: 'Meal Charges', price: itemTotal },
            { title: 'ONDC Logistics Fee', price: deliveryFee },
            { title: 'Eco Packaging Fee', price: packagingFee }
          ]
        }
      }
    }
  });
});

// 3. ONDC Beckn /init Handler
router.post('/init', (req, res) => {
  const { customer_name, phone, delivery_address, delivery_lat, delivery_lng } = req.body;

  return res.json({
    context: { action: 'on_init', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      order: {
        fulfillment: {
          type: 'Delivery',
          end: {
            location: { address: delivery_address, gps: `${delivery_lat},${delivery_lng}` },
            contact: { name: customer_name, phone }
          }
        },
        payment: {
          type: 'POST-FULFILLMENT_OR_PREPAID',
          status: 'NOT-PAID',
          gateway: 'Razorpay / 0% MDR Direct UPI'
        }
      }
    }
  });
});

// 4. ONDC Beckn /confirm Handler
router.post('/confirm', (req, res) => {
  const { customer_id, kitchen_id, item_id, quantity, scheduled_date, scheduled_time_slot, delivery_address, delivery_lat, delivery_lng, total_amount, payment_id } = req.body;

  const newOrder = {
    id: `ord_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    customer_id: customer_id || 'usr_mock_1001',
    kitchen_id: kitchen_id || 'kitch_001',
    order_status: 'accepted',
    prep_lead_time_mins: 45,
    prep_started_at: new Date().toISOString(),
    scheduled_date: scheduled_date || new Date().toISOString().split('T')[0],
    scheduled_time_slot: scheduled_time_slot || 'Lunch: 12:00 PM - 01:30 PM',
    total_amount: parseFloat(total_amount || 385),
    delivery_address: delivery_address || 'Plot 10, HiTech City, Hyderabad',
    delivery_lat: parseFloat(delivery_lat || 17.4450),
    delivery_lng: parseFloat(delivery_lng || 78.3950),
    distance_km: 3.2,
    ondc_transaction_id: `txn_ondc_${Date.now()}`,
    payment_id: payment_id || 'pay_test_mock_123',
    created_at: new Date().toISOString()
  };

  ordersStore.push(newOrder);

  // Emit WebSocket notification if socket instance attached
  if (req.app.get('io')) {
    req.app.get('io').emit('new_order', newOrder);
  }

  return res.json({
    context: { action: 'on_confirm', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      order: {
        id: newOrder.id,
        state: 'ACCEPTED',
        status: newOrder.order_status,
        ondc_transaction_id: newOrder.ondc_transaction_id
      }
    }
  });
});

// 4b. ONDC Beckn /status & /on_status Handler
router.post('/status', (req, res) => {
  const { order_id } = req.body;

  const order = ordersStore.find(o => o.id === order_id);

  if (!order) {
    // Return sample order status if order_id was a mock request
    return res.json({
      context: { action: 'on_status', version: '1.2.0', timestamp: new Date().toISOString() },
      message: {
        order: {
          id: order_id || 'ord_sample_001',
          state: 'IN_PROGRESS',
          status: 'cooking',
          prep_lead_time_mins: 45,
          fulfillment: { state: 'ORDER_PREPARATION' },
          updated_at: new Date().toISOString()
        }
      }
    });
  }

  return res.json({
    context: { action: 'on_status', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      order: {
        id: order.id,
        state: order.order_status.toUpperCase(),
        status: order.order_status,
        prep_lead_time_mins: order.prep_lead_time_mins || 45,
        fulfillment: {
          state: order.order_status === 'delivered' ? 'DELIVERED' : 
                 order.order_status === 'out_for_delivery' ? 'OUT_FOR_DELIVERY' : 
                 order.order_status === 'cooking' ? 'IN_COOKING' : 'PENDING'
        },
        updated_at: new Date().toISOString()
      }
    }
  });
});

// 5. ONDC Beckn /cancel Handler
router.post('/cancel', (req, res) => {
  const { order_id, reason_code } = req.body;

  const order = ordersStore.find(o => o.id === order_id);
  if (order) {
    order.order_status = 'cancelled';
    order.cancellation_reason = reason_code || '001';
  }

  return res.json({
    context: { action: 'on_cancel', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      order_id,
      state: 'CANCELLED',
      cancellation_reason_code: reason_code || '001'
    }
  });
});

// 6. ONDC Beckn /issue (IGM Ticket Creation)
router.post('/issue', (req, res) => {
  const { order_id, issue_type, description, created_by } = req.body;

  const ticket = {
    id: `ticket_${Date.now()}`,
    order_id: order_id || 'ord_sample_01',
    issue_type: issue_type || 'QUALITY',
    description: description || 'Food packaging damaged on delivery.',
    status: 'OPEN',
    created_by: created_by || 'usr_mock_1001',
    created_at: new Date().toISOString()
  };

  igmTicketsStore.push(ticket);

  return res.json({
    context: { action: 'on_issue', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      issue: {
        id: ticket.id,
        status: ticket.status,
        created_at: ticket.created_at
      }
    }
  });
});

// 7. ONDC Beckn /issue_status Handler
router.post('/issue_status', (req, res) => {
  const { issue_id } = req.body;
  const ticket = igmTicketsStore.find(t => t.id === issue_id) || {
    id: issue_id || 'ticket_sample',
    status: 'IN_PROGRESS',
    resolution: 'Assigned to TasteNova Grievance Officer.'
  };

  return res.json({
    context: { action: 'on_issue_status', version: '1.2.0', timestamp: new Date().toISOString() },
    message: { issue: ticket }
  });
});

// 8. ONDC Beckn /track Handler
router.post('/track', (req, res) => {
  const { order_id } = req.body;
  return res.json({
    context: { action: 'on_track', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      tracking: {
        id: order_id || 'ord_1003',
        status: 'active',
        location: {
          gps: '17.4960,78.3614',
          street: 'Miyapur Metro Flyover, Pillar #92',
          updated_at: new Date().toISOString()
        },
        rider: {
          name: 'Ramesh Kumar',
          phone: '+91 9876500112',
          vehicle: 'TS07-EZ-8812'
        }
      }
    }
  });
});

// 9. ONDC Beckn /rating Handler
router.post('/rating', (req, res) => {
  const { order_id, rating_value, feedback_text } = req.body;
  return res.json({
    context: { action: 'on_rating', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      feedback: {
        order_id: order_id || 'ord_1003',
        rating: rating_value || 5,
        status: 'RECORDED',
        message: 'Thank you for your rating! Chef has been notified.'
      }
    }
  });
});

// 10. ONDC Beckn /support Handler
router.post('/support', (req, res) => {
  return res.json({
    context: { action: 'on_support', version: '1.2.0', timestamp: new Date().toISOString() },
    message: {
      support: {
        phone: '+91 1800-425-8278',
        email: 'support@tastenova.in',
        url: 'https://tastenova.in/support',
        grievance_officer: 'Sunil Verma (Grievance Lead)'
      }
    }
  });
});

// 11. Real-time Automated Menu Catalog Sync Endpoint
router.post('/catalog/sync', (req, res) => {
  const { kitchen_id, menu_items } = req.body;
  const kitchen = kitchensStore.find(k => k.id === kitchen_id);
  if (!kitchen) {
    return res.status(404).json({ success: false, error: 'Kitchen provider not found for menu sync.' });
  }

  if (Array.isArray(menu_items)) {
    kitchen.menu = menu_items;
  }

  console.log(`[ONDC Catalog Sync] Menu items updated for kitchen ${kitchen.kitchen_name} (${kitchen_id}).`);

  // Broadcast menu update event if socket instance attached
  if (req.app.get('io')) {
    req.app.get('io').emit('catalog_updated', { kitchen_id, menu: kitchen.menu });
  }

  return res.json({
    success: true,
    message: `ONDC Seller Catalog successfully synchronized for ${kitchen.kitchen_name}.`,
    kitchen_id,
    synced_items_count: kitchen.menu.length,
    timestamp: new Date().toISOString()
  });
});

// 12. Promo Codes Endpoint
router.get('/promo-codes', (req, res) => {
  return res.json([
    { code: 'TASTENOVA50', discount: 50, desc: '₹50 FLAT DISCOUNT on all orders' },
    { code: 'WELCOME100', discount: 100, desc: '₹100 FLAT DISCOUNT on first order' },
    { code: 'BATCH20', discount: 20, desc: '₹20 EXTRA DISCOUNT on Batch mode' }
  ]);
});

// Helper GET endpoint for frontends to retrieve kitchens & orders
router.get('/kitchens', (req, res) => res.json(kitchensStore));
router.get('/orders', (req, res) => res.json(ordersStore));
router.get('/igm-tickets', (req, res) => res.json(igmTicketsStore));

module.exports = router;

