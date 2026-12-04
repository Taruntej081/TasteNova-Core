import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/supabase_service.dart';
import '../theme/app_theme.dart';

class IgmSupportScreen extends StatefulWidget {
  final String? prefilledOrderId;

  const IgmSupportScreen({super.key, this.prefilledOrderId});

  @override
  State<IgmSupportScreen> createState() => _IgmSupportScreenState();
}

class _IgmSupportScreenState extends State<IgmSupportScreen> {
  final TextEditingController _descController = TextEditingController();
  late String _selectedOrderId;
  String _selectedIssueType = 'QUALITY';
  bool _isSubmitted = false;

  final List<String> _issueTypes = ['QUALITY', 'DELAY', 'WRONG_ITEM', 'MISSING_ITEM'];

  @override
  void initState() {
    super.initState();
    final orders = SupabaseService().orders;
    _selectedOrderId = widget.prefilledOrderId ?? (orders.isNotEmpty ? orders.first.id : 'ord_1001');
  }

  void _handleSubmitTicket() {
    if (_descController.text.trim().isEmpty) return;

    final newTicket = IgmTicket(
      id: "ticket_${DateTime.now().millisecondsSinceEpoch}",
      orderId: _selectedOrderId,
      issueType: _selectedIssueType,
      description: _descController.text.trim(),
      status: "OPEN",
      createdAt: DateTime.now().toIso8601String(),
    );

    SupabaseService().addIgmTicket(newTicket);
    setState(() {
      _isSubmitted = true;
      _descController.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    final tickets = SupabaseService().tickets;
    final isLight = Theme.of(context).brightness == Brightness.light;
    final textPrimary = isLight ? AppTheme.lightTextPrimary : Colors.white;
    final textSecondary = isLight ? AppTheme.lightTextSecondary : Colors.white60;
    final borderColor = isLight ? AppTheme.lightBorder : AppTheme.darkBorder;
    final innerBg = isLight ? const Color(0xFFF9F7F2) : AppTheme.darkBase;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text("ONDC IGM Helpdesk", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold, color: textPrimary)),
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        elevation: 0,
        iconTheme: IconThemeData(color: textPrimary),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header Info
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppTheme.secondaryGold.withValues(alpha: 0.15),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.secondaryGold.withValues(alpha: 0.3)),
              ),
              child: Row(
                children: [
                  const Icon(Icons.gavel_rounded, color: AppTheme.secondaryGold, size: 24),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      "Beckn v1.2 Issue & Grievance Management (IGM)\nComplaints are tracked under mandatory 24-hr resolution SLA.",
                      style: GoogleFonts.inter(color: AppTheme.secondaryGold, fontSize: 12, fontWeight: FontWeight.w600),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Form
            Text("RAISE A NEW COMPLAINT TICKET", style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 12),

            Container(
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
                  Text("Issue Category", style: GoogleFonts.inter(color: textSecondary, fontSize: 12)),
                  const SizedBox(height: 6),
                  DropdownButtonFormField<String>(
                    initialValue: _selectedIssueType,
                    dropdownColor: Theme.of(context).cardColor,
                    style: GoogleFonts.plusJakartaSans(color: textPrimary, fontWeight: FontWeight.bold),
                    decoration: InputDecoration(
                      filled: true,
                      fillColor: innerBg,
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                    items: _issueTypes.map((type) {
                      return DropdownMenuItem(value: type, child: Text(type));
                    }).toList(),
                    onChanged: (val) => setState(() => _selectedIssueType = val!),
                  ),
                  const SizedBox(height: 16),

                  Text("Description & Details", style: GoogleFonts.inter(color: textSecondary, fontSize: 12)),
                  const SizedBox(height: 6),
                  TextField(
                    controller: _descController,
                    maxLines: 3,
                    style: GoogleFonts.inter(color: textPrimary),
                    decoration: InputDecoration(
                      hintText: "Describe the issue with your meal or delivery...",
                      hintStyle: GoogleFonts.inter(color: textSecondary),
                      filled: true,
                      fillColor: innerBg,
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                  const SizedBox(height: 20),

                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: _handleSubmitTicket,
                      child: Text("SUBMIT IGM TICKET", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold)),
                    ),
                  ),

                  if (_isSubmitted) ...[
                    const SizedBox(height: 12),
                    Text("✅ Ticket registered on ONDC Network!", style: GoogleFonts.inter(color: Colors.green, fontWeight: FontWeight.bold, fontSize: 13)),
                  ],
                ],
              ),
            ),
            const SizedBox(height: 28),

            // Existing Tickets List
            Text("YOUR ACTIVE IGM COMPLAINTS", style: GoogleFonts.plusJakartaSans(fontSize: 12, fontWeight: FontWeight.bold, color: textSecondary, letterSpacing: 0.5)),
            const SizedBox(height: 12),

            tickets.isEmpty
                ? Text("No tickets logged yet.", style: GoogleFonts.inter(color: textSecondary))
                : Column(
                    children: tickets.map((t) {
                      return Container(
                        margin: const EdgeInsets.only(bottom: 12),
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: Theme.of(context).cardColor,
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: borderColor),
                          boxShadow: [
                            BoxShadow(
                              color: Colors.black.withValues(alpha: isLight ? 0.04 : 0.2),
                              blurRadius: 8,
                              offset: const Offset(0, 2),
                            )
                          ],
                        ),
                        child: Row(
                          children: [
                            const Icon(Icons.confirmation_number_rounded, color: AppTheme.primaryAmber),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text("${t.issueType} • Order #${t.orderId}", style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.bold, color: textPrimary)),
                                  const SizedBox(height: 2),
                                  Text(t.description, style: GoogleFonts.inter(color: textSecondary, fontSize: 12)),
                                ],
                              ),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                              decoration: BoxDecoration(
                                color: isLight ? Colors.orange.shade100 : Colors.orange.withValues(alpha: 0.2),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: Text(t.status, style: GoogleFonts.inter(color: isLight ? Colors.orange.shade800 : Colors.orangeAccent, fontSize: 11, fontWeight: FontWeight.bold)),
                            ),
                          ],
                        ),
                      );
                    }).toList(),
                  ),
          ],
        ),
      ),
    );
  }
}
