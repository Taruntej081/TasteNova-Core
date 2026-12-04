import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../theme/app_theme.dart';
import 'igm_support_screen.dart';

class OrderTrackerScreen extends StatefulWidget {
  const OrderTrackerScreen({super.key});

  @override
  State<OrderTrackerScreen> createState() => _OrderTrackerScreenState();
}

class _OrderTrackerScreenState extends State<OrderTrackerScreen> {
  late List<OrderModel> orders;

  @override
  void initState() {
    super.initState();
    orders = SupabaseService().orders;
  }

  void _handleCancelOrder(OrderModel order) {
    final isLight = Theme.of(context).brightness == Brightness.light;
    final textPrimary = isLight ? AppTheme.lightTextPrimary : Colors.white;
    final textSecondary = isLight ? AppTheme.lightTextSecondary : Colors.white60;

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: Theme.of(context).cardColor,
        title: Text("Cancel Order?", style: GoogleFonts.plusJakartaSans(color: textPrimary, fontWeight: FontWeight.bold)),
        content: Text(
          order.orderStatus == 'pending'
              ? "Order is pending kitchen acceptance. You will receive a 100% full refund."
              : "Cooking has already started! Cancelling now incurs a 100% penalty (0% refund) to compensate the home chef for ingredients.",
          style: GoogleFonts.inter(color: textSecondary),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text("Keep Order", style: GoogleFonts.inter(color: textSecondary)),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: Colors.redAccent),
            onPressed: () {
              Navigator.pop(ctx);
              final success = SupabaseService().cancelOrder(order.id);
              setState(() {});

              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  backgroundColor: Theme.of(context).cardColor,
                  content: Text(success ? "Order Cancelled. Refund of ₹${order.totalAmount.toInt()} initiated to original payment source." : "Cancellation failed.", style: GoogleFonts.inter(color: textPrimary)),
                ),
              );
            },
            child: Text("CONFIRM CANCEL", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final isLight = Theme.of(context).brightness == Brightness.light;
    final textPrimary = isLight ? AppTheme.lightTextPrimary : Colors.white;
    final textSecondary = isLight ? AppTheme.lightTextSecondary : Colors.white60;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text("Live Order Tracker", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold, color: textPrimary)),
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        elevation: 0,
        iconTheme: IconThemeData(color: textPrimary),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh_rounded, color: AppTheme.secondaryGold),
            onPressed: () => setState(() {}),
          ),
        ],
      ),
      body: orders.isEmpty
          ? Center(child: Text("No active orders placed yet.", style: GoogleFonts.inter(color: textSecondary)))
          : ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: orders.length,
              separatorBuilder: (_, __) => const SizedBox(height: 20),
              itemBuilder: (context, index) {
                final order = orders[index];
                return _buildOrderCard(context, order, textPrimary, textSecondary);
              },
            ),
    );
  }

  Widget _buildOrderCard(BuildContext context, OrderModel order, Color textPrimary, Color textSecondary) {
    final isLight = Theme.of(context).brightness == Brightness.light;
    final isCancelled = order.orderStatus == 'cancelled';
    final borderColor = isLight ? AppTheme.lightBorder : AppTheme.darkBorder;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: borderColor),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: isLight ? 0.05 : 0.3),
            blurRadius: 12,
            offset: const Offset(0, 4),
          )
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Order Header
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(order.kitchenName, style: GoogleFonts.plusJakartaSans(fontSize: 16, fontWeight: FontWeight.bold, color: textPrimary)),
                  Text("FSSAI: ${order.fssaiNo}", style: GoogleFonts.inter(color: textSecondary, fontSize: 11)),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: isCancelled
                      ? (isLight ? Colors.red.shade50 : Colors.red.withValues(alpha: 0.2))
                      : AppTheme.primaryAmber.withValues(alpha: 0.15),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  order.orderStatus.toUpperCase().replaceAll('_', ' '),
                  style: GoogleFonts.plusJakartaSans(
                    color: isCancelled ? Colors.redAccent : AppTheme.primaryAmber,
                    fontWeight: FontWeight.bold,
                    fontSize: 11,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),

          Text("${order.dishName} x${order.quantity}", style: GoogleFonts.plusJakartaSans(color: AppTheme.secondaryGold, fontWeight: FontWeight.w600, fontSize: 14)),
          const SizedBox(height: 4),
          Text("Scheduled: ${order.scheduledDate} • ${order.timeSlot}", style: GoogleFonts.inter(color: textSecondary, fontSize: 12)),
          const SizedBox(height: 16),

          // Stepper Indicator (if active)
          if (!isCancelled) ...[
            Text("PREPARATION & FULFILLMENT STEPPER", style: GoogleFonts.plusJakartaSans(fontSize: 10, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 12),
            _buildStepper(context, order.orderStatus, textPrimary, textSecondary),
            const SizedBox(height: 20),
          ] else ...[
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: isLight ? Colors.red.shade50 : Colors.redAccent.withValues(alpha: 0.1),
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: isLight ? Colors.red.shade200 : Colors.redAccent.withValues(alpha: 0.3)),
              ),
              child: Text(
                "Cancellation Refund Status: ${order.refundStatus ?? 'NONE'}\n${order.cancellationReason ?? ''}",
                style: GoogleFonts.inter(color: Colors.redAccent, fontSize: 12),
              ),
            ),
            const SizedBox(height: 16),
          ],

          // Footer Action Buttons
          Row(
            children: [
              if (!isCancelled && order.orderStatus != 'delivered')
                Expanded(
                  child: OutlinedButton(
                    style: OutlinedButton.styleFrom(
                      foregroundColor: Colors.redAccent,
                      side: const BorderSide(color: Colors.redAccent),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                    onPressed: () => _handleCancelOrder(order),
                    child: Text("CANCEL ORDER", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold)),
                  ),
                ),
              if (!isCancelled && order.orderStatus != 'delivered') const SizedBox(width: 10),

              Expanded(
                child: OutlinedButton.icon(
                  icon: const Icon(Icons.gavel_rounded, size: 16, color: AppTheme.secondaryGold),
                  label: Text("RAISE IGM TICKET", style: GoogleFonts.plusJakartaSans(fontSize: 11, fontWeight: FontWeight.bold, color: AppTheme.secondaryGold)),
                  style: OutlinedButton.styleFrom(
                    side: const BorderSide(color: AppTheme.secondaryGold),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                  onPressed: () {
                    Navigator.push(context, MaterialPageRoute(builder: (_) => const IgmSupportScreen()));
                  },
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildStepper(BuildContext context, String currentStatus, Color textPrimary, Color textSecondary) {
    final steps = [
      {"key": "pending", "label": "Placed"},
      {"key": "accepted", "label": "Accepted"},
      {"key": "cooking", "label": "Cooking"},
      {"key": "ready_for_pickup", "label": "Ready"},
      {"key": "out_for_delivery", "label": "On Way"},
      {"key": "delivered", "label": "Delivered"},
    ];

    int currentIndex = steps.indexWhere((s) => s["key"] == currentStatus);
    if (currentIndex == -1) currentIndex = 0;

    return Row(
      children: List.generate(steps.length, (idx) {
        final step = steps[idx];
        final isCompleted = idx <= currentIndex;
        final isCurrent = idx == currentIndex;

        return Expanded(
          child: Column(
            children: [
              Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 3,
                      color: idx == 0 ? Colors.transparent : (idx <= currentIndex ? AppTheme.primaryAmber : textSecondary.withValues(alpha: 0.3)),
                    ),
                  ),
                  Container(
                    width: 22,
                    height: 22,
                    decoration: BoxDecoration(
                      color: isCompleted ? AppTheme.primaryAmber : textSecondary.withValues(alpha: 0.2),
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: isCurrent ? AppTheme.secondaryGold : Colors.transparent,
                        width: 2,
                      ),
                    ),
                    child: isCompleted
                        ? const Icon(Icons.check, size: 12, color: Colors.white)
                        : null,
                  ),
                  Expanded(
                    child: Container(
                      height: 3,
                      color: idx == steps.length - 1 ? Colors.transparent : (idx < currentIndex ? AppTheme.primaryAmber : textSecondary.withValues(alpha: 0.3)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Text(
                step["label"]!,
                style: GoogleFonts.inter(
                  fontSize: 9,
                  fontWeight: isCurrent ? FontWeight.bold : FontWeight.normal,
                  color: isCurrent ? AppTheme.primaryAmber : textSecondary,
                ),
              ),
            ],
          ),
        );
      }),
    );
  }
}
