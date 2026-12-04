import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../theme/app_theme.dart';
import 'cart_checkout.dart';

class SchedulePickerScreen extends StatefulWidget {
  final HomeKitchen kitchen;
  final MenuItem dish;

  const SchedulePickerScreen({
    super.key,
    required this.kitchen,
    required this.dish,
  });

  @override
  State<SchedulePickerScreen> createState() => _SchedulePickerScreenState();
}

class _SchedulePickerScreenState extends State<SchedulePickerScreen> {
  String _selectedDate = "Today";
  String _selectedSlot = "Lunch: 12:00 PM - 01:30 PM";
  int _quantity = 1;

  final List<String> _timeSlots = [
    "Lunch: 12:00 PM - 01:30 PM",
    "Lunch: 01:30 PM - 03:00 PM",
    "Dinner: 07:30 PM - 09:00 PM",
    "Dinner: 09:00 PM - 10:30 PM",
  ];

  @override
  Widget build(BuildContext context) {
    final isLight = Theme.of(context).brightness == Brightness.light;
    final textPrimary = isLight ? AppTheme.lightTextPrimary : Colors.white;
    final textSecondary = isLight ? AppTheme.lightTextSecondary : Colors.white60;
    final cardColor = Theme.of(context).cardColor;
    final borderColor = isLight ? AppTheme.lightBorder : AppTheme.darkBorder;
    final unselectedCardBg = isLight ? const Color(0xFFF7F4EC) : AppTheme.darkCard;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text(
          "Select Delivery Schedule",
          style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold, color: textPrimary),
        ),
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        elevation: 0,
        iconTheme: IconThemeData(color: textPrimary),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Selected Dish Summary Card
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: cardColor,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: borderColor),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withValues(alpha: isLight ? 0.05 : 0.3),
                    blurRadius: 10,
                    offset: const Offset(0, 3),
                  )
                ],
              ),
              child: Row(
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: Image.network(
                      widget.dish.photoUrl,
                      width: 70,
                      height: 70,
                      fit: BoxFit.cover,
                      errorBuilder: (_, __, ___) => Container(width: 70, height: 70, color: Colors.grey.shade300),
                    ),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(widget.dish.dishName, style: GoogleFonts.plusJakartaSans(fontSize: 16, fontWeight: FontWeight.bold, color: textPrimary)),
                        const SizedBox(height: 4),
                        Text(widget.kitchen.kitchenName, style: GoogleFonts.inter(color: AppTheme.secondaryGold, fontSize: 12, fontWeight: FontWeight.w600)),
                        const SizedBox(height: 4),
                        Text("Prep Lead Buffer: ${widget.dish.prepLeadTimeMins} mins", style: GoogleFonts.inter(color: textSecondary, fontSize: 11)),
                      ],
                    ),
                  ),
                  Text("₹${(widget.dish.priceInr * _quantity).toInt()}", style: GoogleFonts.plusJakartaSans(fontSize: 18, fontWeight: FontWeight.bold, color: AppTheme.primaryAmber)),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Date Picker (Today / Tomorrow)
            Text("1. SELECT DELIVERY DATE", style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 10),
            Row(
              children: ["Today", "Tomorrow"].map((dateStr) {
                final isSelected = _selectedDate == dateStr;
                return Expanded(
                  child: GestureDetector(
                    onTap: () => setState(() => _selectedDate = dateStr),
                    child: Container(
                      margin: const EdgeInsets.only(right: 10),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      decoration: BoxDecoration(
                        color: isSelected ? AppTheme.primaryAmber.withValues(alpha: 0.15) : unselectedCardBg,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: isSelected ? AppTheme.primaryAmber : borderColor, width: isSelected ? 2 : 1),
                      ),
                      child: Center(
                        child: Text(
                          dateStr,
                          style: GoogleFonts.plusJakartaSans(
                            color: isSelected ? AppTheme.primaryAmber : textPrimary,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 24),

            // Time Slot Picker Chips
            Text("2. SELECT TIME SLOT (MAX 10 MEALS / SLOT)", style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 10),
            Column(
              children: _timeSlots.map((slotStr) {
                final isSelected = _selectedSlot == slotStr;
                return GestureDetector(
                  onTap: () => setState(() => _selectedSlot = slotStr),
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 10),
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                    decoration: BoxDecoration(
                      color: isSelected ? AppTheme.secondaryGold.withValues(alpha: 0.15) : unselectedCardBg,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: isSelected ? AppTheme.secondaryGold : borderColor, width: isSelected ? 2 : 1),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            Icon(
                              isSelected ? Icons.access_time_filled_rounded : Icons.access_time_rounded,
                              color: isSelected ? AppTheme.secondaryGold : textSecondary,
                            ),
                            const SizedBox(width: 10),
                            Text(
                              slotStr,
                              style: GoogleFonts.inter(
                                color: isSelected ? textPrimary : textSecondary,
                                fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                              ),
                            ),
                          ],
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: isLight ? Colors.green.shade100 : Colors.green.withValues(alpha: 0.2),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text("Slots Available", style: GoogleFonts.inter(color: isLight ? Colors.green.shade800 : Colors.greenAccent, fontSize: 10, fontWeight: FontWeight.bold)),
                        ),
                      ],
                    ),
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 24),

            // Quantity Counter
            Text("3. SELECT QUANTITY", style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 10),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              decoration: BoxDecoration(
                color: unselectedCardBg,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: borderColor),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("Meal Quantity", style: GoogleFonts.inter(color: textPrimary, fontWeight: FontWeight.w600)),
                  Row(
                    children: [
                      IconButton(
                        icon: const Icon(Icons.remove_circle_outline_rounded, color: AppTheme.primaryAmber),
                        onPressed: _quantity > 1 ? () => setState(() => _quantity--) : null,
                      ),
                      Text("$_quantity", style: GoogleFonts.plusJakartaSans(fontSize: 18, fontWeight: FontWeight.bold, color: textPrimary)),
                      IconButton(
                        icon: const Icon(Icons.add_circle_outline_rounded, color: AppTheme.primaryAmber),
                        onPressed: () => setState(() => _quantity++),
                      ),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 32),

            // Proceed Button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => CartCheckoutScreen(
                        kitchen: widget.kitchen,
                        dish: widget.dish,
                        scheduledDate: _selectedDate,
                        timeSlot: _selectedSlot,
                        quantity: _quantity,
                      ),
                    ),
                  );
                },
                child: Text("PROCEED TO CHECKOUT", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
