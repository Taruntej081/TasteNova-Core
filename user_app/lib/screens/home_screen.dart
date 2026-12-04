import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../services/mappls_service.dart';
import '../theme/app_theme.dart';
import '../widgets/business_widgets.dart';
import 'dish_detail_modal.dart';
import 'cart_checkout.dart';
import 'order_tracker.dart';
import 'igm_support_screen.dart';
import 'schedule_picker.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late List<HomeKitchen> kitchens;
  String _selectedMode = 'instant'; // 'instant', 'preorder', 'subscription', 'multicuisine'
  String _selectedCategory = "All";
  bool _isGridView = true;
  int _activeNavIndex = 0;
  final TextEditingController _searchController = TextEditingController();

  final List<Map<String, String>> _categories = [
    {"name": "All", "icon": "🍽️"},
    {"name": "Biryani", "icon": "👑"},
    {"name": "Thalis", "icon": "🍱"},
    {"name": "Bowls", "icon": "🥗"},
    {"name": "Kebabs", "icon": "🍢"},
    {"name": "Curries", "icon": "🍛"},
  ];

  final List<Map<String, String>> _modes = [
    {
      "key": "instant",
      "label": "⚡ Instant (30m)",
      "tag": "30m Dispatch",
      "desc": "Freshly cooked meals in 25-35m",
      "bgImage": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500"
    },
    {
      "key": "preorder",
      "label": "📅 Pre-Orders",
      "tag": "Slot Booking",
      "desc": "Book tomorrow's lunch/dinner",
      "bgImage": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    },
    {
      "key": "subscription",
      "label": "🔄 Subscriptions",
      "tag": "TasteNova Fit",
      "desc": "Daily macro bowls ₹149/day",
      "bgImage": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
    },
    {
      "key": "multicuisine",
      "label": "🍲 Multi-Cuisines",
      "tag": "Party Combos",
      "desc": "Bulk handis for 10-15 people",
      "bgImage": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
    },
  ];

  @override
  void initState() {
    super.initState();
    kitchens = SupabaseService().getKitchens();
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _openDishDetail(MenuItem item, String kitchenName) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => DishDetailModal(item: item, kitchenName: kitchenName),
    );
  }

  void _onModeSelected(String key) {
    setState(() => _selectedMode = key);
    if (key == 'preorder') {
      final k = kitchens.firstWhere((element) => element.supportsPreorder, orElse: () => kitchens.first);
      final item = k.menu.firstWhere((element) => element.isPreorder, orElse: () => k.menu.first);
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => SchedulePickerScreen(kitchen: k, dish: item),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final cartItemCount = SupabaseService().cart.fold(0, (sum, item) => sum + item.quantity);

    final filteredDishes = <Map<String, dynamic>>[];
    for (var k in kitchens) {
      if (_selectedMode == 'instant' && !k.supportsInstant) continue;
      if (_selectedMode == 'preorder' && !k.supportsPreorder) continue;
      if (_selectedMode == 'subscription' && !k.supportsSubscription) continue;
      if (_selectedMode == 'multicuisine' && !k.supportsMultiCuisine) continue;

      for (var item in k.menu) {
        if (_selectedCategory != "All") {
          final cat = _selectedCategory.toLowerCase();
          final name = item.dishName.toLowerCase();
          final modeCat = item.modeCategory.toLowerCase();
          if (!name.contains(cat) && !modeCat.contains(cat)) continue;
        }

        if (_searchController.text.isNotEmpty) {
          final query = _searchController.text.toLowerCase();
          if (!item.dishName.toLowerCase().contains(query) && !k.kitchenName.toLowerCase().contains(query)) {
            continue;
          }
        }

        filteredDishes.add({
          "item": item,
          "kitchen": k,
        });
      }
    }

    return Scaffold(
      backgroundColor: AppTheme.lightBase,
      body: SafeArea(
        child: Stack(
          children: [
            SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 100),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // 1. Top Header Bar (Greeting + User Address + Support & Order Tracker)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Text(
                                "Good Evening 👋",
                                style: GoogleFonts.inter(
                                  fontSize: 12,
                                  color: AppTheme.lightTextSecondary,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 2),
                          InkWell(
                            onTap: () => _showMapplsAddressPicker(context),
                            child: Row(
                              children: [
                                const Icon(Icons.location_on, color: AppTheme.primaryEmerald, size: 16),
                                const SizedBox(width: 4),
                                Text(
                                  SupabaseService().currentAddress.split(',').first,
                                  style: GoogleFonts.plusJakartaSans(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: AppTheme.lightTextPrimary,
                                  ),
                                ),
                                const Icon(Icons.keyboard_arrow_down_rounded, size: 18, color: AppTheme.lightTextPrimary),
                              ],
                            ),
                          ),
                        ],
                      ),
                      Row(
                        children: [
                          Container(
                            decoration: BoxDecoration(
                              color: AppTheme.lightCard,
                              shape: BoxShape.circle,
                              border: Border.all(color: AppTheme.lightBorder),
                            ),
                            child: IconButton(
                              icon: const Icon(Icons.support_agent_rounded, size: 20, color: AppTheme.lightTextPrimary),
                              tooltip: "ONDC Support",
                              onPressed: () {
                                Navigator.push(context, MaterialPageRoute(builder: (_) => const IgmSupportScreen()));
                              },
                            ),
                          ),
                          const SizedBox(width: 8),
                          Container(
                            decoration: BoxDecoration(
                              color: AppTheme.lightCard,
                              shape: BoxShape.circle,
                              border: Border.all(color: AppTheme.lightBorder),
                            ),
                            child: IconButton(
                              icon: const Icon(Icons.local_shipping_outlined, size: 20, color: AppTheme.primaryEmerald),
                              tooltip: "Order Tracker",
                              onPressed: () {
                                Navigator.push(context, MaterialPageRoute(builder: (_) => const OrderTrackerScreen()));
                              },
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),

                  const SizedBox(height: 14),

                  // 2. SPACE-SAVING COMPACT HERO IMAGE MODE CAROUSEL BAR (4 Core Modes with Relative Dish Photos)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        "Delivery Mode",
                        style: GoogleFonts.plusJakartaSans(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                          color: AppTheme.lightTextPrimary,
                        ),
                      ),
                      Text(
                        "Swipe to explore",
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          color: AppTheme.lightTextSecondary,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),

                  SizedBox(
                    height: 100, // Compact height saving 60% vertical space!
                    child: ListView.separated(
                      scrollDirection: Axis.horizontal,
                      itemCount: _modes.length,
                      separatorBuilder: (_, __) => const SizedBox(width: 10),
                      itemBuilder: (context, idx) {
                        final mode = _modes[idx];
                        final isSelected = _selectedMode == mode["key"];

                        return GestureDetector(
                          onTap: () => _onModeSelected(mode["key"]!),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            width: 160,
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(18),
                              border: Border.all(
                                color: isSelected ? AppTheme.primaryEmerald : AppTheme.lightBorder,
                                width: isSelected ? 2.5 : 1,
                              ),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withValues(alpha: isSelected ? 0.12 : 0.04),
                                  blurRadius: 10,
                                  offset: const Offset(0, 4),
                                ),
                              ],
                            ),
                            child: Stack(
                              children: [
                                // Background Dish Image Cover
                                Positioned.fill(
                                  child: ClipRRect(
                                    borderRadius: BorderRadius.circular(16),
                                    child: Image.network(
                                      mode["bgImage"]!,
                                      fit: BoxFit.cover,
                                    ),
                                  ),
                                ),

                                // Dark Gradient Overlay
                                Positioned.fill(
                                  child: Container(
                                    decoration: BoxDecoration(
                                      borderRadius: BorderRadius.circular(16),
                                      gradient: LinearGradient(
                                        colors: [
                                          Colors.black.withValues(alpha: isSelected ? 0.65 : 0.55),
                                          Colors.black.withValues(alpha: 0.35),
                                        ],
                                        begin: Alignment.bottomCenter,
                                        end: Alignment.topCenter,
                                      ),
                                    ),
                                  ),
                                ),

                                // Selected Emerald Indicator Icon
                                if (isSelected)
                                  Positioned(
                                    top: 8,
                                    right: 8,
                                    child: Container(
                                      padding: const EdgeInsets.all(3),
                                      decoration: const BoxDecoration(
                                        color: AppTheme.primaryEmerald,
                                        shape: BoxShape.circle,
                                      ),
                                      child: const Icon(Icons.check, size: 12, color: Colors.white),
                                    ),
                                  ),

                                // Mode Details & Tag
                                Padding(
                                  padding: const EdgeInsets.all(10),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Container(
                                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                        decoration: BoxDecoration(
                                          color: isSelected ? AppTheme.primaryEmerald : Colors.black45,
                                          borderRadius: BorderRadius.circular(6),
                                        ),
                                        child: Text(
                                          mode["tag"]!,
                                          style: GoogleFonts.plusJakartaSans(
                                            fontSize: 9,
                                            fontWeight: FontWeight.bold,
                                            color: Colors.white,
                                          ),
                                        ),
                                      ),
                                      Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            mode["label"]!,
                                            style: GoogleFonts.plusJakartaSans(
                                              fontSize: 12,
                                              fontWeight: FontWeight.bold,
                                              color: Colors.white,
                                            ),
                                          ),
                                          Text(
                                            mode["desc"]!,
                                            maxLines: 1,
                                            overflow: TextOverflow.ellipsis,
                                            style: GoogleFonts.inter(
                                              fontSize: 9,
                                              color: Colors.white70,
                                            ),
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
                  ),

                  const SizedBox(height: 16),

                  // 3. Search Input Bar
                  TextField(
                    controller: _searchController,
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(
                      hintText: "Search dishes, protein bowls, thalis, or biryani...",
                      prefixIcon: const Icon(Icons.search_rounded, color: AppTheme.primaryEmerald),
                      suffixIcon: _searchController.text.isNotEmpty
                          ? IconButton(
                              icon: const Icon(Icons.clear, size: 18),
                              onPressed: () {
                                _searchController.clear();
                                setState(() {});
                              },
                            )
                          : null,
                    ),
                  ),

                  const SizedBox(height: 14),

                  // 4. Horizontal Category Filter Chips
                  SizedBox(
                    height: 38,
                    child: ListView.separated(
                      scrollDirection: Axis.horizontal,
                      itemCount: _categories.length,
                      separatorBuilder: (_, __) => const SizedBox(width: 8),
                      itemBuilder: (context, idx) {
                        final cat = _categories[idx];
                        final isSelected = _selectedCategory == cat["name"];
                        return GestureDetector(
                          onTap: () => setState(() => _selectedCategory = cat["name"]!),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                            decoration: BoxDecoration(
                              color: isSelected ? AppTheme.primaryEmerald : AppTheme.lightCard,
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(
                                color: isSelected ? AppTheme.primaryEmerald : AppTheme.lightBorder,
                              ),
                            ),
                            child: Row(
                              children: [
                                Text(cat["icon"]!, style: const TextStyle(fontSize: 14)),
                                const SizedBox(width: 6),
                                Text(
                                  cat["name"]!,
                                  style: GoogleFonts.plusJakartaSans(
                                    fontSize: 12,
                                    fontWeight: isSelected ? FontWeight.bold : FontWeight.w600,
                                    color: isSelected ? Colors.white : AppTheme.lightTextPrimary,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
                  ),

                  const SizedBox(height: 16),

                  // Mode-Specific Featured Banner Cards
                  if (_selectedMode == 'subscription') ...[
                    const TasteNovaFitSubscriptionWidget(),
                    const SizedBox(height: 16),
                  ] else if (_selectedMode == 'multicuisine') ...[
                    const PartyCateringHandiWidget(),
                    const SizedBox(height: 16),
                  ] else ...[
                    const CorporateMealPassWidget(),
                    const SizedBox(height: 16),
                  ],

                  // 5. Section Header & Layout Switcher (Grid vs List)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        "Dishes & Meals (${filteredDishes.length})",
                        style: GoogleFonts.plusJakartaSans(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: AppTheme.lightTextPrimary,
                        ),
                      ),
                      Row(
                        children: [
                          IconButton(
                            icon: Icon(
                              Icons.grid_view_rounded,
                              size: 20,
                              color: _isGridView ? AppTheme.primaryEmerald : AppTheme.lightTextSecondary,
                            ),
                            onPressed: () => setState(() => _isGridView = true),
                          ),
                          IconButton(
                            icon: Icon(
                              Icons.view_agenda_outlined,
                              size: 20,
                              color: !_isGridView ? AppTheme.primaryEmerald : AppTheme.lightTextSecondary,
                            ),
                            onPressed: () => setState(() => _isGridView = false),
                          ),
                        ],
                      ),
                    ],
                  ),

                  const SizedBox(height: 12),

                  // 6. Food Cards Display (Full Rectangular Food Containers with Macro Metrics)
                  _isGridView
                      ? GridView.builder(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2,
                            childAspectRatio: 0.64,
                            crossAxisSpacing: 14,
                            mainAxisSpacing: 14,
                          ),
                          itemCount: filteredDishes.length,
                          itemBuilder: (context, idx) {
                            final dishObj = filteredDishes[idx];
                            final MenuItem item = dishObj["item"];
                            final HomeKitchen kitchen = dishObj["kitchen"];
                            return _buildRectangularGridCard(item, kitchen);
                          },
                        )
                      : ListView.separated(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          itemCount: filteredDishes.length,
                          separatorBuilder: (_, __) => const SizedBox(height: 14),
                          itemBuilder: (context, idx) {
                            final dishObj = filteredDishes[idx];
                            final MenuItem item = dishObj["item"];
                            final HomeKitchen kitchen = dishObj["kitchen"];
                            return _buildRectangularListCard(item, kitchen);
                          },
                        ),

                  const SizedBox(height: 20),

                  // Trust Badges
                  const OndcFssaiTrustWidget(),
                ],
              ),
            ),

            // 7. Floating Glassmorphic Bottom Navigation Bar with Live Cart Counter
            Positioned(
              left: 16,
              right: 16,
              bottom: 16,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                decoration: BoxDecoration(
                  color: AppTheme.lightCard,
                  borderRadius: BorderRadius.circular(40),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.12),
                      blurRadius: 24,
                      offset: const Offset(0, 8),
                    ),
                  ],
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _buildNavItem(0, Icons.home_rounded, "Home"),
                    _buildNavItem(1, Icons.explore_outlined, "Explore"),
                    _buildNavItem(
                      2,
                      Icons.shopping_bag_outlined,
                      "Cart",
                      badgeCount: cartItemCount,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const CartCheckoutScreen())),
                    ),
                    _buildNavItem(
                      3,
                      Icons.receipt_long_outlined,
                      "Orders",
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const OrderTrackerScreen())),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // 📦 Full Rectangular Container Card (Grid Layout)
  Widget _buildRectangularGridCard(MenuItem item, HomeKitchen kitchen) {
    return GestureDetector(
      onTap: () => _openDishDetail(item, kitchen.kitchenName),
      child: Container(
        decoration: BoxDecoration(
          color: AppTheme.lightCard,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: AppTheme.lightBorder),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.04),
              blurRadius: 12,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              flex: 6,
              child: Stack(
                children: [
                  Positioned.fill(
                    child: ClipRRect(
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
                      child: Image.network(
                        item.photoUrl,
                        fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => Image.network(
                          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
                          fit: BoxFit.cover,
                        ),
                      ),
                    ),
                  ),
                  Positioned.fill(
                    child: Container(
                      decoration: BoxDecoration(
                        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
                        gradient: LinearGradient(
                          colors: [Colors.transparent, Colors.black.withValues(alpha: 0.4)],
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                        ),
                      ),
                    ),
                  ),
                  Positioned(
                    top: 10,
                    left: 10,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(8)),
                      child: Row(
                        children: [
                          Container(width: 8, height: 8, decoration: BoxDecoration(shape: BoxShape.circle, color: item.isVeg ? Colors.green : Colors.red)),
                          const SizedBox(width: 4),
                          Text(item.isVeg ? "VEG" : "NON-VEG", style: GoogleFonts.plusJakartaSans(fontSize: 9, fontWeight: FontWeight.bold, color: item.isVeg ? Colors.green.shade800 : Colors.red.shade800)),
                        ],
                      ),
                    ),
                  ),
                  if (item.discountPercentage > 0)
                    Positioned(
                      top: 10,
                      right: 10,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
                        decoration: BoxDecoration(color: AppTheme.primaryEmerald, borderRadius: BorderRadius.circular(8)),
                        child: Text("-${item.discountPercentage}%", style: GoogleFonts.plusJakartaSans(fontSize: 9, fontWeight: FontWeight.bold, color: Colors.white)),
                      ),
                    ),
                  Positioned(
                    bottom: 8,
                    left: 10,
                    child: Row(
                      children: [
                        const Icon(Icons.star_rounded, color: AppTheme.secondaryGold, size: 14),
                        const SizedBox(width: 2),
                        Text("${item.rating}", style: GoogleFonts.plusJakartaSans(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.white)),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              flex: 5,
              child: Padding(
                padding: const EdgeInsets.all(10),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(item.dishName, maxLines: 1, overflow: TextOverflow.ellipsis, style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: AppTheme.lightTextPrimary)),
                        const SizedBox(height: 2),
                        Text(kitchen.kitchenName, maxLines: 1, overflow: TextOverflow.ellipsis, style: GoogleFonts.inter(fontSize: 10, color: AppTheme.lightTextSecondary)),
                      ],
                    ),
                    if (item.isMacroTracked && item.proteinGrams > 0)
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                        decoration: BoxDecoration(color: AppTheme.primaryLightTint, borderRadius: BorderRadius.circular(6)),
                        child: Text("${item.proteinGrams}g Protein • ${item.calories} kcal", style: GoogleFonts.plusJakartaSans(fontSize: 9, fontWeight: FontWeight.bold, color: AppTheme.primaryEmerald)),
                      )
                    else
                      Row(
                        children: [
                          const Icon(Icons.access_time, size: 11, color: AppTheme.lightTextSecondary),
                          const SizedBox(width: 2),
                          Text("${item.prepLeadTimeMins}m", style: GoogleFonts.inter(fontSize: 10, color: AppTheme.lightTextSecondary)),
                          const SizedBox(width: 8),
                          const Icon(Icons.local_fire_department, size: 12, color: AppTheme.flameOrange),
                          Text("${item.calories} Cal", style: GoogleFonts.inter(fontSize: 10, color: AppTheme.lightTextSecondary)),
                        ],
                      ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text("₹${item.priceInr.toStringAsFixed(0)}", style: GoogleFonts.plusJakartaSans(fontSize: 14, fontWeight: FontWeight.bold, color: AppTheme.primaryEmerald)),
                            if (item.effectiveOriginalPrice > item.priceInr)
                              Text("₹${item.effectiveOriginalPrice.toStringAsFixed(0)}", style: GoogleFonts.inter(fontSize: 10, color: Colors.grey, decoration: TextDecoration.lineThrough)),
                          ],
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                          decoration: BoxDecoration(color: AppTheme.primaryEmerald, borderRadius: BorderRadius.circular(10)),
                          child: Text("+ ADD", style: GoogleFonts.plusJakartaSans(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.white)),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // 📦 Full Rectangular Container Card (List Layout)
  Widget _buildRectangularListCard(MenuItem item, HomeKitchen kitchen) {
    return GestureDetector(
      onTap: () => _openDishDetail(item, kitchen.kitchenName),
      child: Container(
        height: 120,
        decoration: BoxDecoration(
          color: AppTheme.lightCard,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: AppTheme.lightBorder),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.03),
              blurRadius: 10,
              offset: const Offset(0, 3),
            ),
          ],
        ),
        child: Row(
          children: [
            SizedBox(
              width: 120,
              height: double.infinity,
              child: ClipRRect(
                borderRadius: const BorderRadius.horizontal(left: Radius.circular(20)),
                child: Image.network(item.photoUrl, fit: BoxFit.cover, errorBuilder: (_, __, ___) => Container(color: AppTheme.primaryLightTint)),
              ),
            ),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Expanded(child: Text(item.dishName, maxLines: 1, overflow: TextOverflow.ellipsis, style: GoogleFonts.plusJakartaSans(fontSize: 14, fontWeight: FontWeight.bold, color: AppTheme.lightTextPrimary))),
                        Container(width: 8, height: 8, decoration: BoxDecoration(shape: BoxShape.circle, color: item.isVeg ? Colors.green : Colors.red)),
                      ],
                    ),
                    Text(kitchen.kitchenName, style: GoogleFonts.inter(fontSize: 11, color: AppTheme.lightTextSecondary)),
                    if (item.isMacroTracked)
                      Text("${item.proteinGrams}g Protein • ${item.carbsGrams}g Carbs • ${item.calories} kcal", style: GoogleFonts.plusJakartaSans(fontSize: 10, fontWeight: FontWeight.bold, color: AppTheme.primaryEmerald))
                    else
                      Row(
                        children: [
                          const Icon(Icons.star_rounded, color: AppTheme.secondaryGold, size: 14),
                          const SizedBox(width: 2),
                          Text("${item.rating}", style: GoogleFonts.plusJakartaSans(fontSize: 11, fontWeight: FontWeight.bold)),
                          const SizedBox(width: 10),
                          const Icon(Icons.access_time, size: 12, color: AppTheme.lightTextSecondary),
                          const SizedBox(width: 2),
                          Text("${item.prepLeadTimeMins}m", style: GoogleFonts.inter(fontSize: 11, color: AppTheme.lightTextSecondary)),
                        ],
                      ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text("₹${item.priceInr.toStringAsFixed(0)}", style: GoogleFonts.plusJakartaSans(fontSize: 15, fontWeight: FontWeight.bold, color: AppTheme.primaryEmerald)),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(color: AppTheme.primaryEmerald, borderRadius: BorderRadius.circular(10)),
                          child: Text("+ ADD", style: GoogleFonts.plusJakartaSans(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.white)),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildNavItem(int index, IconData icon, String label, {int badgeCount = 0, VoidCallback? onTap}) {
    final isSelected = _activeNavIndex == index;
    return GestureDetector(
      onTap: () {
        setState(() => _activeNavIndex = index);
        if (onTap != null) onTap();
      },
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: isSelected ? const EdgeInsets.symmetric(horizontal: 16, vertical: 8) : const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: isSelected ? AppTheme.primaryEmerald : Colors.transparent,
              borderRadius: BorderRadius.circular(30),
            ),
            child: Row(
              children: [
                Icon(icon, size: 20, color: isSelected ? Colors.white : AppTheme.lightTextSecondary),
                if (isSelected && label.isNotEmpty) ...[
                  const SizedBox(width: 6),
                  Text(label, style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.white)),
                ],
              ],
            ),
          ),
          if (badgeCount > 0)
            Positioned(
              right: -2,
              top: -2,
              child: Container(
                padding: const EdgeInsets.all(4),
                decoration: const BoxDecoration(color: Colors.redAccent, shape: BoxShape.circle),
                child: Text("$badgeCount", style: const TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.bold)),
              ),
            ),
        ],
      ),
    );
  }

  void _showMapplsAddressPicker(BuildContext context) {
    final controller = TextEditingController();
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (modalCtx) {
        return StatefulBuilder(
          builder: (ctx, setModalState) {
            final searchResults = MapplsService().searchResults;
            return Container(
              height: MediaQuery.of(context).size.height * 0.75,
              padding: const EdgeInsets.all(20),
              decoration: const BoxDecoration(
                color: AppTheme.lightCard,
                borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(width: 40, height: 4, decoration: BoxDecoration(color: Colors.grey.shade300, borderRadius: BorderRadius.circular(2))),
                  ),
                  const SizedBox(height: 16),
                  Text("Select Delivery Location", style: GoogleFonts.plusJakartaSans(fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  TextField(
                    controller: controller,
                    onChanged: (val) async {
                      await MapplsService().searchLocations(val);
                      setModalState(() {});
                    },
                    decoration: const InputDecoration(
                      hintText: "Search location in Hyderabad...",
                      prefixIcon: Icon(Icons.search_rounded, color: AppTheme.primaryEmerald),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Expanded(
                    child: searchResults.isEmpty
                        ? Center(child: Text("Type any area name in Hyderabad", style: GoogleFonts.inter(color: AppTheme.lightTextSecondary)))
                        : ListView.separated(
                            itemCount: searchResults.length,
                            separatorBuilder: (_, __) => const Divider(height: 1),
                            itemBuilder: (_, i) {
                              final place = searchResults[i];
                              return ListTile(
                                leading: const Icon(Icons.location_on, color: AppTheme.primaryEmerald),
                                title: Text(place.placeName, style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.w600, fontSize: 14)),
                                subtitle: Text(place.address, style: GoogleFonts.inter(fontSize: 12)),
                                onTap: () {
                                  setState(() {
                                    SupabaseService().currentAddress = place.placeName;
                                  });
                                  Navigator.pop(modalCtx);
                                },
                              );
                            },
                          ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}
