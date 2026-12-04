import 'dart:math';

class HomeKitchen {
  final String id;
  final String kitchenName;
  final String ownerName;
  final String fssaiLicenseNo;
  final String fssaiValidUntil;
  final double latitude;
  final double longitude;
  final String addressText;
  final List<MenuItem> menu;
  final double distanceKm;
  final bool isServiceable;
  final bool supportsInstant;
  final bool supportsPreorder;
  final bool supportsSubscription;
  final bool supportsMultiCuisine;
  final String kitchenType;
  final double rating;

  HomeKitchen({
    required this.id,
    required this.kitchenName,
    required this.ownerName,
    required this.fssaiLicenseNo,
    required this.fssaiValidUntil,
    required this.latitude,
    required this.longitude,
    required this.addressText,
    required this.menu,
    required this.distanceKm,
    required this.isServiceable,
    this.supportsInstant = true,
    this.supportsPreorder = true,
    this.supportsSubscription = false,
    this.supportsMultiCuisine = false,
    this.kitchenType = 'home_chef',
    this.rating = 4.9,
  });
}

class MenuItem {
  final String id;
  final String dishName;
  final double priceInr;
  final double originalPriceInr;
  final bool isVeg;
  final String allergenInfo;
  final int prepLeadTimeMins;
  final String photoUrl;
  final bool isInstant;
  final bool isPreorder;
  final bool isSubscription;
  final bool isMultiCuisine;
  final String modeCategory;
  final String description;
  final double rating;
  final int calories;
  final int spiceLevel;
  final bool isBestSeller;
  final int discountPercentage;

  // Macra.in Macro-Tracking Metrics
  final bool isMacroTracked;
  final int proteinGrams;
  final int carbsGrams;
  final int fatsGrams;
  final String planDuration; // '4-Day Trial', '6-Day Weekly', '24-Day Monthly'

  MenuItem({
    required this.id,
    required this.dishName,
    required this.priceInr,
    this.originalPriceInr = 0.0,
    required this.isVeg,
    required this.allergenInfo,
    required this.prepLeadTimeMins,
    required this.photoUrl,
    this.isInstant = true,
    this.isPreorder = true,
    this.isSubscription = false,
    this.isMultiCuisine = false,
    this.modeCategory = 'Instant',
    this.description = "Freshly prepared home meal using organic spices.",
    this.rating = 4.9,
    this.calories = 380,
    this.spiceLevel = 2,
    this.isBestSeller = false,
    this.discountPercentage = 0,
    this.isMacroTracked = false,
    this.proteinGrams = 0,
    this.carbsGrams = 0,
    this.fatsGrams = 0,
    this.planDuration = 'Per Meal',
  });

  String get name => dishName;
  double get price => priceInr;
  double get effectiveOriginalPrice => originalPriceInr > 0 ? originalPriceInr : (priceInr * 1.25);
}

class CartItem {
  final String dishName;
  final double price;
  final String kitchenName;
  int quantity;
  final String photoUrl;

  CartItem({
    required this.dishName,
    required this.price,
    required this.kitchenName,
    this.quantity = 1,
    this.photoUrl = 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200',
  });
}

class OrderModel {
  final String id;
  final String kitchenName;
  final String fssaiNo;
  final String dishName;
  final int quantity;
  final double totalAmount;
  final String scheduledDate;
  final String timeSlot;
  final String deliveryAddress;
  String orderStatus;
  String? cancellationReason;
  String? refundStatus;
  final String createdAt;

  OrderModel({
    required this.id,
    required this.kitchenName,
    required this.fssaiNo,
    required this.dishName,
    required this.quantity,
    required this.totalAmount,
    required this.scheduledDate,
    required this.timeSlot,
    required this.deliveryAddress,
    required this.orderStatus,
    this.cancellationReason,
    this.refundStatus,
    required this.createdAt,
  });
}

class IgmTicket {
  final String id;
  final String orderId;
  final String issueType;
  final String description;
  String status;
  final String createdAt;

  IgmTicket({
    required this.id,
    required this.orderId,
    required this.issueType,
    required this.description,
    required this.status,
    required this.createdAt,
  });
}

class SupabaseService {
  static final SupabaseService _instance = SupabaseService._internal();
  factory SupabaseService() => _instance;
  SupabaseService._internal();

  double userLat = 17.4450;
  double userLng = 78.3950;
  String currentAddress = "Plot 10, HiTech City Rd, Madhapur, Hyderabad";

  final List<CartItem> cart = [];
  final List<OrderModel> orders = [
    OrderModel(
      id: "ord_17001",
      kitchenName: "Macra Macro-Tracked Nutrition",
      fssaiNo: "13324001000892",
      dishName: "High Protein Lean Chicken Bowl x1",
      quantity: 1,
      totalAmount: 599.0,
      scheduledDate: "Today",
      timeSlot: "Lunch: 12:30 PM - 01:30 PM",
      deliveryAddress: "Plot 10, HiTech City Rd, Madhapur, Hyderabad",
      orderStatus: "cooking",
      createdAt: DateTime.now().subtract(const Duration(minutes: 20)).toIso8601String(),
    ),
  ];
  final List<IgmTicket> tickets = [];

  void addOrder(OrderModel order) {
    orders.insert(0, order);
  }

  bool cancelOrder(String orderId, [String reason = "User Requested Cancellation"]) {
    final idx = orders.indexWhere((o) => o.id == orderId);
    if (idx != -1) {
      orders[idx].orderStatus = 'cancelled';
      orders[idx].cancellationReason = reason;
      orders[idx].refundStatus = 'REFUND_PROCESSING_24HRS';
      return true;
    }
    return false;
  }

  void addIgmTicket(IgmTicket ticket) {
    tickets.insert(0, ticket);
  }

  List<HomeKitchen> getKitchens() {
    return [
      HomeKitchen(
        id: "kitch_tastenova_fit",
        kitchenName: "TasteNova Fit Macro-Tracked Kitchens",
        ownerName: "TasteNova Nutrition Co",
        fssaiLicenseNo: "13324001000892",
        fssaiValidUntil: "2028-12-31",
        latitude: 17.4486,
        longitude: 78.3908,
        addressText: "Plot 42, Hitech City, Hyderabad",
        distanceKm: 1.5,
        isServiceable: true,
        supportsInstant: true,
        supportsPreorder: true,
        supportsSubscription: true,
        supportsMultiCuisine: true,
        kitchenType: 'cloud_kitchen',
        rating: 4.9,
        menu: [
          // TasteNova Fit Subscription Meal Passes
          MenuItem(
            id: 'fit_pass_4day',
            dishName: 'TasteNova Fit 4-Day Trial Bowl Pass (₹149/bowl)',
            priceInr: 599,
            originalPriceInr: 799,
            isVeg: false,
            allergenInfo: 'None',
            prepLeadTimeMins: 0,
            photoUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
            isInstant: false,
            isPreorder: false,
            isSubscription: true,
            modeCategory: 'Subscription',
            description: '4-day trial pass: Get fresh macro-tracked protein bowls delivered daily (Lunch or Dinner) with free delivery.',
            rating: 4.9,
            calories: 420,
            spiceLevel: 1,
            isBestSeller: true,
            discountPercentage: 25,
            isMacroTracked: true,
            proteinGrams: 35,
            carbsGrams: 40,
            fatsGrams: 12,
            planDuration: '4-Day Trial',
          ),
          MenuItem(
            id: 'fit_pass_monthly',
            dishName: 'TasteNova Pro 24-Day Monthly Pass (₹149/bowl)',
            priceInr: 3576,
            originalPriceInr: 4776,
            isVeg: false,
            allergenInfo: 'None',
            prepLeadTimeMins: 0,
            photoUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
            isInstant: false,
            isPreorder: false,
            isSubscription: true,
            modeCategory: 'Subscription',
            description: 'Monthly Pro Pass: Plan your weekly lunch & dinner every Sunday. Full flexibility to pause, resume or swap meals anytime.',
            rating: 5.0,
            calories: 440,
            spiceLevel: 1,
            isBestSeller: true,
            discountPercentage: 25,
            isMacroTracked: true,
            proteinGrams: 38,
            carbsGrams: 42,
            fatsGrams: 14,
            planDuration: '24-Day Monthly',
          ),

          // Macra Individual Macro Bowls
          MenuItem(
            id: 'macra_bowl_lean',
            dishName: 'High Protein Grilled Chicken & Quinoa Bowl',
            priceInr: 249,
            originalPriceInr: 299,
            isVeg: false,
            allergenInfo: 'None',
            prepLeadTimeMins: 25,
            photoUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600',
            isInstant: true,
            isPreorder: true,
            isMultiCuisine: true,
            modeCategory: 'Instant',
            description: 'Herb grilled chicken breast, organic quinoa, steamed broccoli, edamame & cold-pressed olive dressing.',
            rating: 4.9,
            calories: 410,
            spiceLevel: 1,
            isBestSeller: true,
            discountPercentage: 17,
            isMacroTracked: true,
            proteinGrams: 42,
            carbsGrams: 35,
            fatsGrams: 10,
          ),
          MenuItem(
            id: 'macra_bowl_keto',
            dishName: 'Keto Low-Carb Paneer & Avocado Bowl',
            priceInr: 229,
            originalPriceInr: 279,
            isVeg: true,
            allergenInfo: 'Dairy',
            prepLeadTimeMins: 20,
            photoUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
            isInstant: true,
            isPreorder: true,
            isSubscription: true,
            modeCategory: 'Instant',
            description: 'Grilled cottage cheese, sliced avocado, baby spinach, roasted pumpkin seeds & extra virgin olive oil.',
            rating: 4.8,
            calories: 380,
            spiceLevel: 1,
            isBestSeller: true,
            discountPercentage: 18,
            isMacroTracked: true,
            proteinGrams: 28,
            carbsGrams: 12,
            fatsGrams: 24,
          ),
        ],
      ),
      HomeKitchen(
        id: "kitch_001",
        kitchenName: "Amma's Royal Hyderabadi Kitchen",
        ownerName: "Lakshmi Rao",
        fssaiLicenseNo: "13324001000892",
        fssaiValidUntil: "2028-12-31",
        latitude: 17.4486,
        longitude: 78.3908,
        addressText: "Plot 42, Road No 36, Jubilee Hills, Hyderabad",
        distanceKm: 1.8,
        isServiceable: true,
        supportsInstant: true,
        supportsPreorder: true,
        supportsSubscription: true,
        supportsMultiCuisine: true,
        kitchenType: 'home_chef',
        rating: 4.9,
        menu: [
          MenuItem(
            id: 'm1',
            dishName: 'Royal Hyderabadi Mutton Dum Biryani',
            priceInr: 380,
            originalPriceInr: 450,
            isVeg: false,
            allergenInfo: 'Dairy, Spices',
            prepLeadTimeMins: 35,
            photoUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
            isInstant: true,
            isPreorder: true,
            isMultiCuisine: true,
            modeCategory: 'Instant',
            description: 'Slow-cooked in clay handi with long-grain basmati, original saffron, pure desi ghee and tender mutton.',
            rating: 4.9,
            calories: 520,
            spiceLevel: 3,
            isBestSeller: true,
            discountPercentage: 15,
            isMacroTracked: true,
            proteinGrams: 32,
            carbsGrams: 55,
            fatsGrams: 18,
          ),
          MenuItem(
            id: 'm2',
            dishName: 'Special Paneer Butter Masala & 4 Phulkas',
            priceInr: 240,
            originalPriceInr: 290,
            isVeg: true,
            allergenInfo: 'Dairy, Gluten',
            prepLeadTimeMins: 25,
            photoUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600',
            isInstant: true,
            isPreorder: true,
            modeCategory: 'Instant',
            description: 'Rich tomato cashew gravy with fresh cottage cheese cubes served with soft whole wheat phulkas.',
            rating: 4.8,
            calories: 410,
            spiceLevel: 1,
            isBestSeller: true,
            discountPercentage: 17,
            isMacroTracked: true,
            proteinGrams: 22,
            carbsGrams: 48,
            fatsGrams: 14,
          ),
        ],
      ),
    ];
  }

  double calculateHaversine(double lat1, double lon1, double lat2, double lon2) {
    var p = 0.017453292519943295;
    var c = cos;
    var a = 0.5 - c((lat2 - lat1) * p) / 2 + c(lat1 * p) * c(lat2 * p) * (1 - c((lon2 - lon1) * p)) / 2;
    return double.parse((12742 * asin(sqrt(a))).toStringAsFixed(1));
  }
}
