import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../theme/app_theme.dart';

class DishDetailModal extends StatefulWidget {
  final MenuItem item;
  final String kitchenName;

  const DishDetailModal({
    super.key,
    required this.item,
    required this.kitchenName,
  });

  @override
  State<DishDetailModal> createState() => _DishDetailModalState();
}

class _DishDetailModalState extends State<DishDetailModal> {
  int _quantity = 1;
  int _selectedSizeIndex = 1; // 0: Small, 1: Medium (Default), 2: Large
  bool _isLiked = false;

  final List<Map<String, dynamic>> _sizeOptions = [
    {"name": "Half Portion", "sub": "Serves 1", "multiplier": 0.7},
    {"name": "Regular Full", "sub": "Serves 2", "multiplier": 1.0},
    {"name": "Family Portion", "sub": "Serves 4", "multiplier": 1.7},
  ];

  final List<Map<String, dynamic>> _addons = [
    {"name": "Extra Special Raita (150g)", "price": 35.0, "checked": true},
    {"name": "Authentic Mirchi Ka Salan", "price": 45.0, "checked": false},
    {"name": "Extra Ghee Roast Gravy", "price": 40.0, "checked": false},
  ];

  double get _unitPrice {
    final base = widget.item.price;
    final mult = _sizeOptions[_selectedSizeIndex]["multiplier"] as double;
    double addonTotal = 0;
    for (var addon in _addons) {
      if (addon["checked"] == true) {
        addonTotal += (addon["price"] as double);
      }
    }
    return (base * mult) + addonTotal;
  }

  double get _totalPrice => _unitPrice * _quantity;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: MediaQuery.of(context).size.height * 0.88,
      decoration: const BoxDecoration(
        color: AppTheme.lightBase,
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
      ),
      child: Column(
        children: [
          // Drag Handle
          const SizedBox(height: 10),
          Container(
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: Colors.grey.shade300,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header Actions (Back / Drag, Heart, Share)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                IconButton(
                  icon: const Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: AppTheme.lightTextPrimary),
                  onPressed: () => Navigator.pop(context),
                ),
                Row(
                  children: [
                    IconButton(
                      icon: Icon(
                        _isLiked ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                        color: _isLiked ? Colors.red : AppTheme.lightTextPrimary,
                        size: 22,
                      ),
                      onPressed: () => setState(() => _isLiked = !_isLiked),
                    ),
                    IconButton(
                      icon: const Icon(Icons.share_outlined, size: 22, color: AppTheme.lightTextPrimary),
                      onPressed: () {},
                    ),
                  ],
                ),
              ],
            ),
          ),

          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Hero Rectangular Dish Image Container
                  Center(
                    child: Container(
                      height: 210,
                      width: double.infinity,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(24),
                        boxShadow: [
                          BoxShadow(
                            color: Colors.black.withValues(alpha: 0.08),
                            blurRadius: 20,
                            offset: const Offset(0, 8),
                          ),
                        ],
                      ),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(24),
                        child: Image.network(
                          widget.item.photoUrl,
                          fit: BoxFit.cover,
                          errorBuilder: (_, __, ___) => Image.network(
                            'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
                            fit: BoxFit.cover,
                          ),
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: 20),

                  // Title & Subtitle + Star Rating
                  Center(
                    child: Column(
                      children: [
                        Text(
                          widget.item.name,
                          textAlign: TextAlign.center,
                          style: GoogleFonts.plusJakartaSans(
                            fontSize: 22,
                            fontWeight: FontWeight.bold,
                            color: AppTheme.lightTextPrimary,
                          ),
                        ),
                        const SizedBox(height: 6),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text(
                              widget.kitchenName,
                              style: GoogleFonts.inter(
                                fontSize: 13,
                                color: AppTheme.lightTextSecondary,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                            const SizedBox(width: 8),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                              decoration: BoxDecoration(
                                color: AppTheme.primaryLightTint,
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: Row(
                                children: [
                                  const Icon(Icons.star_rounded, color: AppTheme.secondaryGold, size: 14),
                                  const SizedBox(width: 3),
                                  Text(
                                    "4.8 (2.2k)",
                                    style: GoogleFonts.plusJakartaSans(
                                      fontSize: 11,
                                      fontWeight: FontWeight.bold,
                                      color: AppTheme.primaryEmerald,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(height: 24),

                  // Size Selector Radio Cards (Matching middle mockup in user's image)
                  Text(
                    "Select Portion Size",
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.lightTextPrimary,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: List.generate(_sizeOptions.length, (idx) {
                      final size = _sizeOptions[idx];
                      final isSelected = _selectedSizeIndex == idx;
                      final calcPrice = widget.item.price * (size["multiplier"] as double);

                      return Expanded(
                        child: GestureDetector(
                          onTap: () => setState(() => _selectedSizeIndex = idx),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 200),
                            margin: EdgeInsets.only(right: idx == 2 ? 0 : 10),
                            padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
                            decoration: BoxDecoration(
                              color: isSelected ? AppTheme.primaryLightTint : AppTheme.lightCard,
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(
                                color: isSelected ? AppTheme.primaryEmerald : AppTheme.lightBorder,
                                width: isSelected ? 1.8 : 1,
                              ),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withValues(alpha: isSelected ? 0.04 : 0.02),
                                  blurRadius: 10,
                                  offset: const Offset(0, 3),
                                ),
                              ],
                            ),
                            child: Column(
                              children: [
                                Container(
                                  width: 18,
                                  height: 18,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: isSelected ? AppTheme.primaryEmerald : Colors.transparent,
                                    border: Border.all(
                                      color: isSelected ? AppTheme.primaryEmerald : Colors.grey.shade400,
                                      width: 1.5,
                                    ),
                                  ),
                                  child: isSelected
                                      ? const Icon(Icons.check, size: 12, color: Colors.white)
                                      : null,
                                ),
                                const SizedBox(height: 8),
                                Text(
                                  size["name"],
                                  style: GoogleFonts.plusJakartaSans(
                                    fontSize: 12,
                                    fontWeight: FontWeight.bold,
                                    color: AppTheme.lightTextPrimary,
                                  ),
                                ),
                                const SizedBox(height: 2),
                                Text(
                                  "₹${calcPrice.toStringAsFixed(0)}",
                                  style: GoogleFonts.inter(
                                    fontSize: 13,
                                    fontWeight: FontWeight.w700,
                                    color: AppTheme.primaryEmerald,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      );
                    }),
                  ),

                  const SizedBox(height: 24),

                  // Add Ingredients / Accompaniments Checklist
                  Text(
                    "Add Accompaniments",
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.lightTextPrimary,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Container(
                    decoration: BoxDecoration(
                      color: AppTheme.lightCard,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppTheme.lightBorder),
                    ),
                    child: ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: _addons.length,
                      separatorBuilder: (_, __) => const Divider(height: 1, color: AppTheme.lightBorder),
                      itemBuilder: (context, idx) {
                        final addon = _addons[idx];
                        return CheckboxListTile(
                          value: addon["checked"] as bool,
                          activeColor: AppTheme.primaryEmerald,
                          checkboxShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(5)),
                          onChanged: (val) {
                            setState(() {
                              _addons[idx]["checked"] = val ?? false;
                            });
                          },
                          title: Text(
                            addon["name"],
                            style: GoogleFonts.inter(
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                              color: AppTheme.lightTextPrimary,
                            ),
                          ),
                          subtitle: Text(
                            "+ ₹${(addon["price"] as double).toStringAsFixed(0)}",
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              color: AppTheme.primaryEmerald,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        );
                      },
                    ),
                  ),

                  const SizedBox(height: 20),
                ],
              ),
            ),
          ),

          // Sticky Bottom Action Bar (Stepper + Big Green CTA Button)
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            decoration: BoxDecoration(
              color: AppTheme.lightCard,
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.05),
                  blurRadius: 16,
                  offset: const Offset(0, -4),
                ),
              ],
            ),
            child: SafeArea(
              child: Row(
                children: [
                  // Stepper Pill [ Trash / Minus, Qty, Plus ]
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
                    decoration: BoxDecoration(
                      color: AppTheme.lightBase,
                      borderRadius: BorderRadius.circular(30),
                      border: Border.all(color: AppTheme.lightBorder),
                    ),
                    child: Row(
                      children: [
                        InkWell(
                          onTap: () {
                            if (_quantity > 1) {
                              setState(() => _quantity--);
                            }
                          },
                          child: Padding(
                            padding: const EdgeInsets.all(4.0),
                            child: Icon(
                              _quantity == 1 ? Icons.delete_outline_rounded : Icons.remove_rounded,
                              size: 18,
                              color: AppTheme.lightTextSecondary,
                            ),
                          ),
                        ),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 10),
                          child: Text(
                            "$_quantity",
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 15,
                              fontWeight: FontWeight.bold,
                              color: AppTheme.lightTextPrimary,
                            ),
                          ),
                        ),
                        InkWell(
                          onTap: () => setState(() => _quantity++),
                          child: const Padding(
                            padding: EdgeInsets.all(4.0),
                            child: Icon(
                              Icons.add_rounded,
                              size: 18,
                              color: AppTheme.primaryEmerald,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),

                  const SizedBox(width: 12),

                  // Big Green CTA Button "Add to Cart - ₹..."
                  Expanded(
                    child: ElevatedButton(
                      onPressed: () {
                        // Add to global cart
                        SupabaseService().cart.add(
                              CartItem(
                                dishName: "${widget.item.name} (${_sizeOptions[_selectedSizeIndex]["name"]})",
                                price: _unitPrice,
                                kitchenName: widget.kitchenName,
                                quantity: _quantity,
                              ),
                            );
                        Navigator.pop(context);
                        ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(
                            content: Text("Added ${widget.item.name} to cart!"),
                            backgroundColor: AppTheme.primaryEmerald,
                            duration: const Duration(seconds: 2),
                          ),
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppTheme.primaryEmerald,
                        padding: const EdgeInsets.symmetric(vertical: 16),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(30),
                        ),
                      ),
                      child: Text(
                        "Add to Cart • ₹${_totalPrice.toStringAsFixed(0)}",
                        style: GoogleFonts.plusJakartaSans(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
