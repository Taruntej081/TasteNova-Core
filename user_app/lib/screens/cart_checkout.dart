import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../theme/app_theme.dart';
import 'order_tracker.dart';

class CartCheckoutScreen extends StatefulWidget {
  final HomeKitchen? kitchen;
  final MenuItem? dish;
  final String? scheduledDate;
  final String? timeSlot;
  final int? quantity;

  const CartCheckoutScreen({
    super.key,
    this.kitchen,
    this.dish,
    this.scheduledDate,
    this.timeSlot,
    this.quantity,
  });

  @override
  State<CartCheckoutScreen> createState() => _CartCheckoutScreenState();
}

class _CartCheckoutScreenState extends State<CartCheckoutScreen> {
  bool _isProcessing = false;
  final TextEditingController _promoController = TextEditingController();
  double _discount = 0.0;
  String? _appliedPromoCode;

  @override
  void initState() {
    super.initState();
    // If passed via single dish parameters, add to SupabaseService().cart
    if (widget.dish != null && widget.kitchen != null) {
      final existingIndex = SupabaseService().cart.indexWhere((c) => c.dishName.contains(widget.dish!.name));
      if (existingIndex == -1) {
        SupabaseService().cart.add(
              CartItem(
                dishName: widget.dish!.name,
                price: widget.dish!.price,
                kitchenName: widget.kitchen!.kitchenName,
                quantity: widget.quantity ?? 1,
              ),
            );
      }
    }
  }

  @override
  void dispose() {
    _promoController.dispose();
    super.dispose();
  }

  void _applyPromo() {
    final code = _promoController.text.trim().toUpperCase();
    if (code == "TASTENOVA50" || code == "WELCOME100") {
      setState(() {
        _discount = code == "WELCOME100" ? 100.0 : 50.0;
        _appliedPromoCode = code;
      });
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text("Promo Code $code Applied! Saved ₹${_discount.toInt()}"),
          backgroundColor: AppTheme.primaryEmerald,
        ),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Invalid Promo Code. Try TASTENOVA50 or WELCOME100"),
          backgroundColor: Colors.redAccent,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final cartItems = SupabaseService().cart;

    double subtotal = 0;
    for (var c in cartItems) {
      subtotal += (c.price * c.quantity);
    }

    const deliveryFee = 35.0;
    const packagingFee = 15.0;
    final total = (subtotal + deliveryFee + packagingFee - _discount).clamp(0.0, 99999.0);

    return Scaffold(
      backgroundColor: AppTheme.lightBase,
      appBar: AppBar(
        backgroundColor: AppTheme.lightBase,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded, size: 18, color: AppTheme.lightTextPrimary),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(
          "Cart",
          style: GoogleFonts.plusJakartaSans(
            fontSize: 18,
            fontWeight: FontWeight.bold,
            color: AppTheme.lightTextPrimary,
          ),
        ),
        actions: [
          if (cartItems.isNotEmpty)
            IconButton(
              icon: const Icon(Icons.delete_outline_rounded, size: 22, color: AppTheme.lightTextSecondary),
              tooltip: "Clear Cart",
              onPressed: () {
                setState(() {
                  cartItems.clear();
                  _discount = 0;
                  _appliedPromoCode = null;
                });
              },
            ),
          const SizedBox(width: 8),
        ],
      ),
      body: cartItems.isEmpty
          ? Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Container(
                    padding: const EdgeInsets.all(24),
                    decoration: const BoxDecoration(
                      color: AppTheme.primaryLightTint,
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.shopping_bag_outlined, size: 48, color: AppTheme.primaryEmerald),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    "Your Cart is Empty",
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.lightTextPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    "Explore home kitchens and add delicious meals!",
                    style: GoogleFonts.inter(fontSize: 13, color: AppTheme.lightTextSecondary),
                  ),
                  const SizedBox(height: 20),
                  ElevatedButton(
                    onPressed: () => Navigator.pop(context),
                    child: const Text("Explore Dishes"),
                  ),
                ],
              ),
            )
          : Stack(
              children: [
                SingleChildScrollView(
                  padding: const EdgeInsets.fromLTRB(20, 10, 20, 110),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Cart Item Cards (Matching right mockup in user image)
                      ListView.separated(
                        shrinkWrap: true,
                        physics: const NeverScrollableScrollPhysics(),
                        itemCount: cartItems.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 12),
                        itemBuilder: (context, idx) {
                          final item = cartItems[idx];
                          return Container(
                            padding: const EdgeInsets.all(12),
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
                                // Dish Thumbnail Image
                                ClipRRect(
                                  borderRadius: BorderRadius.circular(14),
                                  child: Image.network(
                                    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200',
                                    height: 64,
                                    width: 64,
                                    fit: BoxFit.cover,
                                    errorBuilder: (_, __, ___) => Container(
                                      height: 64,
                                      width: 64,
                                      color: AppTheme.primaryLightTint,
                                      child: const Icon(Icons.fastfood, color: AppTheme.primaryEmerald),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 12),

                                // Title & Subtitle + Price
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        item.dishName,
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: GoogleFonts.plusJakartaSans(
                                          fontSize: 14,
                                          fontWeight: FontWeight.bold,
                                          color: AppTheme.lightTextPrimary,
                                        ),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        item.kitchenName,
                                        style: GoogleFonts.inter(
                                          fontSize: 12,
                                          color: AppTheme.lightTextSecondary,
                                        ),
                                      ),
                                      const SizedBox(height: 6),
                                      Text(
                                        "₹${(item.price * item.quantity).toStringAsFixed(0)}",
                                        style: GoogleFonts.inter(
                                          fontSize: 14,
                                          fontWeight: FontWeight.bold,
                                          color: AppTheme.primaryEmerald,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),

                                // Stepper Pill [ - 1 + ]
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: AppTheme.lightBase,
                                    borderRadius: BorderRadius.circular(20),
                                    border: Border.all(color: AppTheme.lightBorder),
                                  ),
                                  child: Row(
                                    children: [
                                      InkWell(
                                        onTap: () {
                                          setState(() {
                                            if (item.quantity > 1) {
                                              item.quantity--;
                                            } else {
                                              cartItems.removeAt(idx);
                                            }
                                          });
                                        },
                                        child: Container(
                                          padding: const EdgeInsets.all(4),
                                          decoration: BoxDecoration(
                                            color: AppTheme.primaryEmerald.withValues(alpha: 0.15),
                                            borderRadius: BorderRadius.circular(6),
                                          ),
                                          child: const Icon(Icons.remove, size: 14, color: AppTheme.primaryEmerald),
                                        ),
                                      ),
                                      Padding(
                                        padding: const EdgeInsets.symmetric(horizontal: 8),
                                        child: Text(
                                          "${item.quantity}",
                                          style: GoogleFonts.plusJakartaSans(
                                            fontSize: 13,
                                            fontWeight: FontWeight.bold,
                                            color: AppTheme.lightTextPrimary,
                                          ),
                                        ),
                                      ),
                                      InkWell(
                                        onTap: () {
                                          setState(() => item.quantity++);
                                        },
                                        child: Container(
                                          padding: const EdgeInsets.all(4),
                                          decoration: BoxDecoration(
                                            color: AppTheme.primaryEmerald,
                                            borderRadius: BorderRadius.circular(6),
                                          ),
                                          child: const Icon(Icons.add, size: 14, color: Colors.white),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          );
                        },
                      ),

                      const SizedBox(height: 20),

                      // Promo Code Box (Matching right mockup in user image)
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                        decoration: BoxDecoration(
                          color: AppTheme.lightCard,
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: AppTheme.lightBorder),
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.local_offer_outlined, color: AppTheme.lightTextSecondary, size: 20),
                            const SizedBox(width: 10),
                            Expanded(
                              child: TextField(
                                controller: _promoController,
                                decoration: const InputDecoration(
                                  hintText: "Promo code (TASTENOVA50 / WELCOME100)",
                                  border: InputBorder.none,
                                  enabledBorder: InputBorder.none,
                                  focusedBorder: InputBorder.none,
                                  contentPadding: EdgeInsets.symmetric(vertical: 12),
                                ),
                                style: GoogleFonts.inter(fontSize: 13, color: AppTheme.lightTextPrimary),
                              ),
                            ),
                            ElevatedButton(
                              onPressed: _applyPromo,
                              style: ElevatedButton.styleFrom(
                                backgroundColor: AppTheme.primaryEmerald,
                                foregroundColor: Colors.white,
                                elevation: 0,
                                padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                              ),
                              child: Text(
                                _appliedPromoCode != null ? "Applied" : "Apply",
                                style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold),
                              ),
                            ),
                          ],
                        ),
                      ),

                      const SizedBox(height: 20),

                      // Bill Summary Details
                      Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: AppTheme.lightCard,
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: AppTheme.lightBorder),
                        ),
                        child: Column(
                          children: [
                            _buildBillRow("Subtotal", "₹${subtotal.toStringAsFixed(0)}"),
                            const SizedBox(height: 8),
                            _buildBillRow("ONDC Logistics Delivery", "₹${deliveryFee.toStringAsFixed(0)}"),
                            const SizedBox(height: 8),
                            _buildBillRow("Eco Packaging", "₹${packagingFee.toStringAsFixed(0)}"),
                            if (_discount > 0) ...[
                              const SizedBox(height: 8),
                              _buildBillRow("Promo Discount ($_appliedPromoCode)", "- ₹${_discount.toStringAsFixed(0)}", isDiscount: true),
                            ],
                            const Divider(height: 24, color: AppTheme.lightBorder),
                            _buildBillRow("Total", "₹${total.toStringAsFixed(0)}", isTotal: true),
                          ],
                        ),
                      ),

                      const SizedBox(height: 16),

                      // Razorpay HMAC Security Badge
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                        decoration: BoxDecoration(
                          color: AppTheme.primaryLightTint,
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.shield_outlined, color: AppTheme.primaryEmerald, size: 18),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                "Secured by Razorpay HMAC & ONDC Gateway",
                                style: GoogleFonts.inter(fontSize: 11, fontWeight: FontWeight.bold, color: AppTheme.primaryEmerald),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),

                // Sticky Bottom Green Checkout Button
                Positioned(
                  left: 20,
                  right: 20,
                  bottom: 20,
                  child: ElevatedButton(
                    onPressed: _isProcessing
                        ? null
                        : () async {
                            setState(() => _isProcessing = true);
                            await Future.delayed(const Duration(milliseconds: 1000));

                            final newOrder = OrderModel(
                              id: "ord_${DateTime.now().millisecondsSinceEpoch}",
                              kitchenName: cartItems.first.kitchenName,
                              fssaiNo: "13324001000892",
                              dishName: cartItems.map((c) => "${c.dishName} x${c.quantity}").join(", "),
                              quantity: cartItems.length,
                              totalAmount: total,
                              scheduledDate: widget.scheduledDate ?? "Today",
                              timeSlot: widget.timeSlot ?? "Instant Dispatch",
                              deliveryAddress: SupabaseService().currentAddress,
                              orderStatus: "pending",
                              createdAt: DateTime.now().toIso8601String(),
                            );

                            SupabaseService().addOrder(newOrder);
                            cartItems.clear();

                            if (mounted) {
                              setState(() => _isProcessing = false);
                              Navigator.pushAndRemoveUntil(
                                context,
                                MaterialPageRoute(builder: (_) => const OrderTrackerScreen()),
                                (route) => route.isFirst,
                              );
                            }
                          },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppTheme.primaryEmerald,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
                    ),
                    child: _isProcessing
                        ? const SizedBox(
                            width: 22,
                            height: 22,
                            child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                          )
                        : Text(
                            "Checkout • ₹${total.toStringAsFixed(0)}",
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: Colors.white,
                            ),
                          ),
                  ),
                ),
              ],
            ),
    );
  }

  Widget _buildBillRow(String label, String amount, {bool isTotal = false, bool isDiscount = false}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: isTotal ? 15 : 13,
            fontWeight: isTotal ? FontWeight.bold : FontWeight.w400,
            color: isTotal ? AppTheme.lightTextPrimary : AppTheme.lightTextSecondary,
          ),
        ),
        Text(
          amount,
          style: GoogleFonts.plusJakartaSans(
            fontSize: isTotal ? 17 : 13,
            fontWeight: isTotal || isDiscount ? FontWeight.bold : FontWeight.w600,
            color: isDiscount
                ? AppTheme.primaryEmerald
                : (isTotal ? AppTheme.lightTextPrimary : AppTheme.lightTextPrimary),
          ),
        ),
      ],
    );
  }
}
