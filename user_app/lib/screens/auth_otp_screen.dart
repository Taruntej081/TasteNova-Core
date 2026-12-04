import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../services/auth_service.dart';
import '../theme/app_theme.dart';
import 'home_screen.dart';

class AuthOtpScreen extends StatefulWidget {
  const AuthOtpScreen({super.key});

  @override
  State<AuthOtpScreen> createState() => _AuthOtpScreenState();
}

class _AuthOtpScreenState extends State<AuthOtpScreen> {
  // Auth Screen Step / Sub-Screen:
  // 1 = Phone Number Entry Sub-Screen
  // 2 = OTP Code Verification Sub-Screen
  // 3 = Email & Password Sign-In / Register Sub-Screen
  int _currentStep = 1;

  // HD Gourmet Food Banner Carousel Images
  final List<Map<String, String>> _bannerSlides = [
    {
      "url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
      "title": "Claypot Dum Biryani",
      "subtitle": "Charcoal slow-cooked with Kashmiri saffron"
    },
    {
      "url": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
      "title": "Executive Andhra Thali",
      "subtitle": "Homestyle Gongura Pappu & Ghee Phulkas"
    },
    {
      "url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
      "title": "Woodfired Sourdough Pizza",
      "subtitle": "San Marzano tomatoes & fresh Mozzarella"
    },
    {
      "url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
      "title": "Artisanal Cheeseburger",
      "subtitle": "Double melted cheddar & secret house sauce"
    },
    {
      "url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
      "title": "Belgium Dark Chocolate Cake",
      "subtitle": "70% Cocoa layered pastry by master baker"
    },
  ];

  late final PageController _pageController;
  int _activeSlideIndex = 0;
  Timer? _carouselTimer;

  // Controllers
  final TextEditingController _phoneController = TextEditingController(text: "9876543210");
  final TextEditingController _emailController = TextEditingController(text: "rahul.m@gmail.com");
  final TextEditingController _passwordController = TextEditingController(text: "••••••••");
  final TextEditingController _nameController = TextEditingController(text: "Rahul Mukhopadhyay");
  bool _isSignUpMode = false;

  final List<TextEditingController> _otpDigitControllers = List.generate(6, (_) => TextEditingController());
  final List<FocusNode> _otpFocusNodes = List.generate(6, (_) => FocusNode());

  bool _isLoading = false;
  bool _obscurePassword = true;
  String? _errorMessage;
  String? _testOtpBadge;
  int _cooldownSeconds = 0;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _pageController = PageController(initialPage: 0);
    _startCarouselTimer();
  }

  void _startCarouselTimer() {
    _carouselTimer?.cancel();
    _carouselTimer = Timer.periodic(const Duration(seconds: 4), (timer) {
      if (_pageController.hasClients) {
        final nextIndex = (_activeSlideIndex + 1) % _bannerSlides.length;
        _pageController.animateToPage(
          nextIndex,
          duration: const Duration(milliseconds: 700),
          curve: Curves.easeInOutCubic,
        );
      }
    });
  }

  void _startTimer() {
    _timer?.cancel();
    _cooldownSeconds = AuthService().getSecondsRemainingForOtp();
    if (_cooldownSeconds <= 0) _cooldownSeconds = 60;

    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_cooldownSeconds <= 1) {
        timer.cancel();
        if (mounted) setState(() => _cooldownSeconds = 0);
      } else {
        if (mounted) setState(() => _cooldownSeconds--);
      }
    });
  }

  @override
  void dispose() {
    _carouselTimer?.cancel();
    _timer?.cancel();
    _pageController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _passwordController.dispose();
    _nameController.dispose();
    for (var c in _otpDigitControllers) {
      c.dispose();
    }
    for (var f in _otpFocusNodes) {
      f.dispose();
    }
    super.dispose();
  }

  String get _enteredOtpCode {
    return _otpDigitControllers.map((c) => c.text).join();
  }

  void _prefillOtpDigits(String otpStr) {
    final digits = otpStr.split('');
    for (int i = 0; i < 6 && i < digits.length; i++) {
      _otpDigitControllers[i].text = digits[i];
    }
  }

  void _handleSendOtp() async {
    final rawPhone = _phoneController.text.trim();
    final phoneNum = rawPhone.startsWith("+91") ? rawPhone : "+91 $rawPhone";

    if (rawPhone.length < 10) {
      setState(() => _errorMessage = "Please enter a valid 10-digit mobile number.");
      return;
    }

    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    final res = await AuthService().sendPhoneOtp(phoneNum);
    setState(() => _isLoading = false);

    if (res["success"] == true) {
      setState(() {
        _currentStep = 2; // Transition to OTP Verification Sub-Screen
        _testOtpBadge = res["testOtp"];
      });
      if (_testOtpBadge != null) {
        _prefillOtpDigits(_testOtpBadge!);
      }
      _startTimer();
    } else {
      setState(() => _errorMessage = res["message"]);
    }
  }

  void _handleVerifyOtp() async {
    final otpCode = _enteredOtpCode;
    if (otpCode.length < 6) {
      setState(() => _errorMessage = "Please enter the complete 6-digit OTP code.");
      return;
    }

    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    final rawPhone = _phoneController.text.trim();
    final phoneNum = rawPhone.startsWith("+91") ? rawPhone : "+91 $rawPhone";

    final success = await AuthService().verifyPhoneOtp(phoneNum, otpCode);
    setState(() => _isLoading = false);

    if (success && mounted) {
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (_) => const HomeScreen()),
      );
    } else {
      setState(() => _errorMessage = "Invalid OTP code. Use static test OTP: 123456");
    }
  }

  void _handleEmailSubmit() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    Map<String, dynamic> res;
    if (_isSignUpMode) {
      res = await AuthService().registerUser(
        name: _nameController.text,
        email: _emailController.text,
        phone: _phoneController.text,
        password: _passwordController.text,
      );
    } else {
      res = await AuthService().loginWithEmail(_emailController.text, _passwordController.text);
    }

    setState(() => _isLoading = false);

    if (res["success"] == true && mounted) {
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (_) => const HomeScreen()),
      );
    } else {
      setState(() => _errorMessage = res["message"]);
    }
  }

  void _showGoogleAccountPicker() {
    final isLight = Theme.of(context).brightness == Brightness.light;
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (ctx) {
        return Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: isLight ? Colors.white : const Color(0xFF1E293B),
            borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(width: 40, height: 4, decoration: BoxDecoration(color: Colors.grey.shade300, borderRadius: BorderRadius.circular(2))),
              const SizedBox(height: 16),
              Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(color: AppTheme.primarySaffron.withValues(alpha: 0.1), shape: BoxShape.circle),
                    child: const Icon(Icons.account_circle_rounded, color: AppTheme.primarySaffron, size: 24),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "Sign in with Google",
                          style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.w800, fontSize: 16),
                        ),
                        Text(
                          "Select account for TasteNova Gourmet",
                          style: GoogleFonts.inter(color: Colors.grey.shade600, fontSize: 12),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              _buildGoogleUserTile(
                name: "Rahul Mukhopadhyay",
                email: "rahul.m@gmail.com",
                avatarColor: AppTheme.primarySaffron,
                initials: "RM",
                onTap: () async {
                  Navigator.pop(ctx);
                  setState(() => _isLoading = true);
                  await AuthService().loginWithGoogle();
                  setState(() => _isLoading = false);
                  if (mounted) {
                    Navigator.of(context).pushReplacement(
                      MaterialPageRoute(builder: (_) => const HomeScreen()),
                    );
                  }
                },
              ),
              const Divider(height: 12),
              _buildGoogleUserTile(
                name: "Ananya Kumar",
                email: "ananya.k@gmail.com",
                avatarColor: const Color(0xFF10B981),
                initials: "AK",
                onTap: () async {
                  Navigator.pop(ctx);
                  setState(() => _isLoading = true);
                  await AuthService().loginWithGoogle();
                  setState(() => _isLoading = false);
                  if (mounted) {
                    Navigator.of(context).pushReplacement(
                      MaterialPageRoute(builder: (_) => const HomeScreen()),
                    );
                  }
                },
              ),
              const SizedBox(height: 14),
              OutlinedButton.icon(
                onPressed: () async {
                  Navigator.pop(ctx);
                  setState(() => _isLoading = true);
                  await AuthService().loginWithGoogle();
                  setState(() => _isLoading = false);
                  if (mounted) {
                    Navigator.of(context).pushReplacement(
                      MaterialPageRoute(builder: (_) => const HomeScreen()),
                    );
                  }
                },
                icon: const Icon(Icons.add_rounded, size: 18),
                label: const Text("Use another Google account"),
                style: OutlinedButton.styleFrom(
                  minimumSize: const Size(double.infinity, 46),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildGoogleUserTile({
    required String name,
    required String email,
    required Color avatarColor,
    required String initials,
    required VoidCallback onTap,
  }) {
    return ListTile(
      onTap: onTap,
      contentPadding: EdgeInsets.zero,
      leading: CircleAvatar(
        backgroundColor: avatarColor,
        child: Text(initials, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13)),
      ),
      title: Text(name, style: GoogleFonts.plusJakartaSans(fontWeight: FontWeight.w700, fontSize: 14)),
      subtitle: Text(email, style: GoogleFonts.inter(fontSize: 12, color: Colors.grey.shade600)),
      trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 14, color: Colors.grey),
    );
  }

  void _handleAppleSignIn() async {
    setState(() => _isLoading = true);
    await AuthService().loginWithGoogle();
    setState(() => _isLoading = false);
    if (mounted) {
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (_) => const HomeScreen()),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final isLight = Theme.of(context).brightness == Brightness.light;
    const primarySaffron = AppTheme.primarySaffron; // #FF5200
    final textPrimary = isLight ? const Color(0xFF0F172A) : Colors.white;
    final textSecondary = isLight ? const Color(0xFF64748B) : Colors.white70;
    final sheetBg = isLight ? Colors.white : const Color(0xFF1E293B);
    final borderGray = isLight ? const Color(0xFFE2E8F0) : const Color(0xFF334155);

    return Scaffold(
      resizeToAvoidBottomInset: true,
      backgroundColor: isLight ? const Color(0xFFFAF9F6) : const Color(0xFF0F172A),
      body: SafeArea(
        top: false,
        bottom: false,
        child: Center(
          child: Container(
            constraints: const BoxConstraints(maxWidth: 480),
            child: Column(
              children: [
                // 1. TOP HD FOOD SLIDESHOW HEADER (38% HEIGHT)
                Expanded(
                  flex: 38,
                  child: Stack(
                    fit: StackFit.expand,
                    children: [
                      PageView.builder(
                        controller: _pageController,
                        onPageChanged: (idx) => setState(() => _activeSlideIndex = idx),
                        itemCount: _bannerSlides.length,
                        itemBuilder: (context, index) {
                          final slide = _bannerSlides[index];
                          return Stack(
                            fit: StackFit.expand,
                            children: [
                              Image.network(slide["url"]!, fit: BoxFit.cover),
                              Container(
                                decoration: BoxDecoration(
                                  gradient: LinearGradient(
                                    colors: [
                                      Colors.black.withValues(alpha: 0.5),
                                      Colors.transparent,
                                      Colors.black.withValues(alpha: 0.75),
                                    ],
                                    begin: Alignment.topCenter,
                                    end: Alignment.bottomCenter,
                                  ),
                                ),
                              ),
                              Positioned(
                                bottom: 28,
                                left: 20,
                                right: 20,
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                      decoration: BoxDecoration(
                                        color: primarySaffron,
                                        borderRadius: BorderRadius.circular(16),
                                      ),
                                      child: Text(
                                        "SPECIALTY DISH",
                                        style: GoogleFonts.plusJakartaSans(
                                          color: Colors.white,
                                          fontSize: 8.5,
                                          fontWeight: FontWeight.w900,
                                          letterSpacing: 0.8,
                                        ),
                                      ),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      slide["title"]!,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: GoogleFonts.plusJakartaSans(
                                        color: Colors.white,
                                        fontSize: 18,
                                        fontWeight: FontWeight.w900,
                                        shadows: [
                                          Shadow(color: Colors.black.withValues(alpha: 0.5), blurRadius: 6, offset: const Offset(0, 2)),
                                        ],
                                      ),
                                    ),
                                    Text(
                                      slide["subtitle"]!,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: GoogleFonts.inter(
                                        color: Colors.white.withValues(alpha: 0.9),
                                        fontSize: 11,
                                        fontWeight: FontWeight.w500,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          );
                        },
                      ),

                      // TOP TASTENOVA LUXE BRAND EMBLEM
                      Positioned(
                        top: 44,
                        left: 16,
                        right: 16,
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
                              decoration: BoxDecoration(
                                color: Colors.white.withValues(alpha: 0.94),
                                borderRadius: BorderRadius.circular(20),
                                boxShadow: [
                                  BoxShadow(color: Colors.black.withValues(alpha: 0.12), blurRadius: 10, offset: const Offset(0, 3)),
                                ],
                              ),
                              child: Row(
                                children: [
                                  const Icon(Icons.restaurant_menu_rounded, color: primarySaffron, size: 18),
                                  const SizedBox(width: 6),
                                  RichText(
                                    text: TextSpan(
                                      children: [
                                        TextSpan(text: "Taste", style: GoogleFonts.plusJakartaSans(color: primarySaffron, fontSize: 15, fontWeight: FontWeight.w900)),
                                        TextSpan(text: "Nova", style: GoogleFonts.plusJakartaSans(color: const Color(0xFFF59E0B), fontSize: 15, fontWeight: FontWeight.w900)),
                                        TextSpan(text: " GOURMET", style: GoogleFonts.plusJakartaSans(color: const Color(0xFF64748B), fontSize: 9.5, fontWeight: FontWeight.w800, letterSpacing: 1.0)),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            ),

                            if (_currentStep != 1)
                              InkWell(
                                onTap: () => setState(() {
                                  _currentStep = 1;
                                  _errorMessage = null;
                                }),
                                child: Container(
                                  padding: const EdgeInsets.all(8),
                                  decoration: BoxDecoration(
                                    color: Colors.white.withValues(alpha: 0.94),
                                    shape: BoxShape.circle,
                                    boxShadow: [
                                      BoxShadow(color: Colors.black.withValues(alpha: 0.12), blurRadius: 8)
                                    ],
                                  ),
                                  child: const Icon(Icons.arrow_back_rounded, color: Color(0xFF0F172A), size: 18),
                                ),
                              ),
                          ],
                        ),
                      ),

                      // SLIDESHOW INDICATOR DOTS
                      Positioned(
                        bottom: 10,
                        left: 0,
                        right: 0,
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: List.generate(_bannerSlides.length, (idx) {
                            final isActive = idx == _activeSlideIndex;
                            return AnimatedContainer(
                              duration: const Duration(milliseconds: 300),
                              margin: const EdgeInsets.symmetric(horizontal: 2.5),
                              width: isActive ? 18 : 6,
                              height: 6,
                              decoration: BoxDecoration(
                                color: isActive ? primarySaffron : Colors.white.withValues(alpha: 0.6),
                                borderRadius: BorderRadius.circular(3),
                              ),
                            );
                          }),
                        ),
                      ),
                    ],
                  ),
                ),

                // 2. BOTTOM SHEET CARD (62% VIEWPORT HEIGHT, NO OVERFLOW)
                Expanded(
                  flex: 62,
                  child: Container(
                    width: double.infinity,
                    padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                    decoration: BoxDecoration(
                      color: sheetBg,
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(28)),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: isLight ? 0.08 : 0.4),
                          blurRadius: 20,
                          offset: const Offset(0, -4),
                        )
                      ],
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        // Sheet Drag Handle
                        Container(
                          width: 36,
                          height: 4,
                          decoration: BoxDecoration(color: borderGray, borderRadius: BorderRadius.circular(2)),
                        ),

                        // SUB-SCREEN 1: PHONE NUMBER ENTRY
                        if (_currentStep == 1) ...[
                          Column(
                            children: [
                              Text(
                                "Let's start with your phone number",
                                textAlign: TextAlign.center,
                                style: GoogleFonts.inter(color: textSecondary, fontSize: 12.5, fontWeight: FontWeight.w600),
                              ),
                              const SizedBox(height: 14),

                              Row(
                                children: [
                                  Container(
                                    height: 48,
                                    padding: const EdgeInsets.symmetric(horizontal: 12),
                                    decoration: BoxDecoration(
                                      color: sheetBg,
                                      borderRadius: BorderRadius.circular(14),
                                      border: Border.all(color: borderGray, width: 1.2),
                                    ),
                                    child: Row(
                                      children: [
                                        Text("+91", style: GoogleFonts.inter(color: textPrimary, fontSize: 14, fontWeight: FontWeight.w700)),
                                        const SizedBox(width: 4),
                                        Icon(Icons.keyboard_arrow_down_rounded, color: textSecondary, size: 18),
                                      ],
                                    ),
                                  ),
                                  const SizedBox(width: 10),
                                  Expanded(
                                    child: Container(
                                      height: 48,
                                      padding: const EdgeInsets.symmetric(horizontal: 14),
                                      decoration: BoxDecoration(
                                        color: sheetBg,
                                        borderRadius: BorderRadius.circular(14),
                                        border: Border.all(color: borderGray, width: 1.2),
                                      ),
                                      alignment: Alignment.centerLeft,
                                      child: TextField(
                                        controller: _phoneController,
                                        keyboardType: TextInputType.phone,
                                        style: GoogleFonts.inter(color: textPrimary, fontSize: 14, fontWeight: FontWeight.w700),
                                        decoration: InputDecoration(
                                          hintText: "Enter phone number",
                                          hintStyle: GoogleFonts.inter(color: textSecondary.withValues(alpha: 0.6), fontSize: 13, fontWeight: FontWeight.w500),
                                          border: InputBorder.none,
                                          isDense: true,
                                          contentPadding: EdgeInsets.zero,
                                        ),
                                      ),
                                    ),
                                  ),
                                ],
                              ),

                              if (_errorMessage != null) ...[
                                const SizedBox(height: 6),
                                Text(_errorMessage!, textAlign: TextAlign.center, style: GoogleFonts.inter(color: Colors.redAccent, fontSize: 11, fontWeight: FontWeight.w600)),
                              ],

                              const SizedBox(height: 14),

                              SizedBox(
                                width: double.infinity,
                                height: 48,
                                child: ElevatedButton(
                                  onPressed: _isLoading ? null : _handleSendOtp,
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: primarySaffron,
                                    foregroundColor: Colors.white,
                                    elevation: 2,
                                    shadowColor: primarySaffron.withValues(alpha: 0.3),
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
                                    textStyle: GoogleFonts.plusJakartaSans(fontSize: 14, fontWeight: FontWeight.w800),
                                  ),
                                  child: _isLoading
                                      ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                                      : const Text("Send OTP"),
                                ),
                              ),
                            ],
                          ),
                        ],

                        // SUB-SCREEN 2: 6-DIGIT OTP VERIFICATION
                        if (_currentStep == 2) ...[
                          Column(
                            children: [
                              Text(
                                "TasteNova sent a 6-digit OTP to +91 ${_phoneController.text}",
                                textAlign: TextAlign.center,
                                style: GoogleFonts.inter(color: textSecondary, fontSize: 12, fontWeight: FontWeight.w500),
                              ),
                              const SizedBox(height: 12),

                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: List.generate(
                                  6,
                                  (index) => SizedBox(
                                    width: 40,
                                    height: 46,
                                    child: Container(
                                      decoration: BoxDecoration(
                                        color: sheetBg,
                                        borderRadius: BorderRadius.circular(12),
                                        border: Border.all(color: borderGray, width: 1.2),
                                      ),
                                      child: TextField(
                                        controller: _otpDigitControllers[index],
                                        focusNode: _otpFocusNodes[index],
                                        keyboardType: TextInputType.number,
                                        textAlign: TextAlign.center,
                                        maxLength: 1,
                                        style: GoogleFonts.plusJakartaSans(color: textPrimary, fontSize: 18, fontWeight: FontWeight.w900),
                                        decoration: const InputDecoration(counterText: "", border: InputBorder.none, contentPadding: EdgeInsets.zero),
                                        onChanged: (val) {
                                          if (val.isNotEmpty && index < 5) {
                                            _otpFocusNodes[index + 1].requestFocus();
                                          } else if (val.isEmpty && index > 0) {
                                            _otpFocusNodes[index - 1].requestFocus();
                                          }
                                        },
                                      ),
                                    ),
                                  ),
                                ),
                              ),

                              const SizedBox(height: 6),

                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  if (_testOtpBadge != null)
                                    Text("🔑 Static OTP: $_testOtpBadge", style: GoogleFonts.inter(color: const Color(0xFFD97706), fontSize: 10.5, fontWeight: FontWeight.w800)),
                                  TextButton(
                                    onPressed: _cooldownSeconds > 0 ? null : _handleSendOtp,
                                    style: TextButton.styleFrom(padding: EdgeInsets.zero, minimumSize: Size.zero),
                                    child: Text(
                                      _cooldownSeconds > 0 ? "Resend in ${_cooldownSeconds}s" : "Resend OTP",
                                      style: GoogleFonts.inter(color: _cooldownSeconds > 0 ? textSecondary : primarySaffron, fontSize: 11.5, fontWeight: FontWeight.w700),
                                    ),
                                  ),
                                ],
                              ),

                              if (_errorMessage != null) ...[
                                const SizedBox(height: 4),
                                Text(_errorMessage!, textAlign: TextAlign.center, style: GoogleFonts.inter(color: Colors.redAccent, fontSize: 11, fontWeight: FontWeight.w600)),
                              ],

                              const SizedBox(height: 12),

                              SizedBox(
                                width: double.infinity,
                                height: 48,
                                child: ElevatedButton(
                                  onPressed: _isLoading ? null : _handleVerifyOtp,
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: primarySaffron,
                                    foregroundColor: Colors.white,
                                    elevation: 2,
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
                                    textStyle: GoogleFonts.plusJakartaSans(fontSize: 14, fontWeight: FontWeight.w800),
                                  ),
                                  child: _isLoading
                                      ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                                      : const Text("Continue"),
                                ),
                              ),
                            ],
                          ),
                        ],

                        // SUB-SCREEN 3: EMAIL & PASSWORD / REGISTER
                        if (_currentStep == 3) ...[
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  ChoiceChip(
                                    label: const Text("Sign In"),
                                    selected: !_isSignUpMode,
                                    onSelected: (val) => setState(() => _isSignUpMode = !val),
                                    selectedColor: primarySaffron,
                                    labelStyle: GoogleFonts.plusJakartaSans(color: !_isSignUpMode ? Colors.white : textPrimary, fontSize: 12, fontWeight: FontWeight.w700),
                                  ),
                                  const SizedBox(width: 10),
                                  ChoiceChip(
                                    label: const Text("Create Account"),
                                    selected: _isSignUpMode,
                                    onSelected: (val) => setState(() => _isSignUpMode = val),
                                    selectedColor: primarySaffron,
                                    labelStyle: GoogleFonts.plusJakartaSans(color: _isSignUpMode ? Colors.white : textPrimary, fontSize: 12, fontWeight: FontWeight.w700),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 10),

                              if (_isSignUpMode) ...[
                                SizedBox(
                                  height: 42,
                                  child: TextField(
                                    controller: _nameController,
                                    style: GoogleFonts.inter(fontSize: 13, color: textPrimary),
                                    decoration: InputDecoration(
                                      hintText: "Full Name",
                                      contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                                    ),
                                  ),
                                ),
                                const SizedBox(height: 8),
                              ],

                              SizedBox(
                                height: 42,
                                child: TextField(
                                  controller: _emailController,
                                  keyboardType: TextInputType.emailAddress,
                                  style: GoogleFonts.inter(fontSize: 13, color: textPrimary),
                                  decoration: InputDecoration(
                                    hintText: "Email Address",
                                    contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                                  ),
                                ),
                              ),
                              const SizedBox(height: 8),

                              SizedBox(
                                height: 42,
                                child: TextField(
                                  controller: _passwordController,
                                  obscureText: _obscurePassword,
                                  style: GoogleFonts.inter(fontSize: 13, color: textPrimary),
                                  decoration: InputDecoration(
                                    hintText: "Password",
                                    contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                                    suffixIcon: IconButton(
                                      icon: Icon(_obscurePassword ? Icons.visibility_off_outlined : Icons.visibility_outlined, size: 18),
                                      onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                                    ),
                                  ),
                                ),
                              ),

                              if (_errorMessage != null) ...[
                                const SizedBox(height: 4),
                                Text(_errorMessage!, style: GoogleFonts.inter(color: Colors.redAccent, fontSize: 11)),
                              ],

                              const SizedBox(height: 10),

                              SizedBox(
                                height: 44,
                                child: ElevatedButton(
                                  onPressed: _isLoading ? null : _handleEmailSubmit,
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor: primarySaffron,
                                    foregroundColor: Colors.white,
                                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                                  ),
                                  child: Text(_isSignUpMode ? "Create Account" : "Sign In with Email"),
                                ),
                              ),
                            ],
                          ),
                        ],

                        // Divider Line: ————— or with —————
                        Row(
                          children: [
                            Expanded(child: Divider(color: borderGray, thickness: 1)),
                            Padding(
                              padding: const EdgeInsets.symmetric(horizontal: 10),
                              child: Text("or with", style: GoogleFonts.inter(color: textSecondary, fontSize: 11, fontWeight: FontWeight.w500)),
                            ),
                            Expanded(child: Divider(color: borderGray, thickness: 1)),
                          ],
                        ),

                        // Social Buttons & Sub-Screen Switches
                        Column(
                          children: [
                            Row(
                              children: [
                                Expanded(
                                  child: SizedBox(
                                    height: 44,
                                    child: OutlinedButton(
                                      onPressed: _showGoogleAccountPicker,
                                      style: OutlinedButton.styleFrom(
                                        side: BorderSide(color: borderGray, width: 1.2),
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(22)),
                                        padding: EdgeInsets.zero,
                                      ),
                                      child: Row(
                                        mainAxisAlignment: MainAxisAlignment.center,
                                        children: [
                                          const Text("G", style: TextStyle(color: Color(0xFFEA4335), fontWeight: FontWeight.w900, fontSize: 15)),
                                          const SizedBox(width: 6),
                                          Text("Google", style: GoogleFonts.inter(color: textPrimary, fontSize: 13, fontWeight: FontWeight.w700)),
                                        ],
                                      ),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),

                                Expanded(
                                  child: SizedBox(
                                    height: 44,
                                    child: OutlinedButton(
                                      onPressed: _handleAppleSignIn,
                                      style: OutlinedButton.styleFrom(
                                        side: BorderSide(color: borderGray, width: 1.2),
                                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(22)),
                                        padding: EdgeInsets.zero,
                                      ),
                                      child: Row(
                                        mainAxisAlignment: MainAxisAlignment.center,
                                        children: [
                                          Icon(Icons.apple, color: textPrimary, size: 18),
                                          const SizedBox(width: 6),
                                          Text("Apple", style: GoogleFonts.inter(color: textPrimary, fontSize: 13, fontWeight: FontWeight.w700)),
                                        ],
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),

                            const SizedBox(height: 6),

                            TextButton(
                              onPressed: () => setState(() {
                                _currentStep = _currentStep == 3 ? 1 : 3;
                                _errorMessage = null;
                              }),
                              style: TextButton.styleFrom(padding: EdgeInsets.zero, minimumSize: Size.zero),
                              child: Text(
                                _currentStep == 3 ? "← Back to Mobile OTP Login" : "Use Email & Password instead ➔",
                                style: GoogleFonts.inter(color: primarySaffron, fontSize: 11, fontWeight: FontWeight.w700),
                              ),
                            ),
                          ],
                        ),

                        // Legal Disclaimer Footer & Guest Link
                        Column(
                          children: [
                            Text(
                              "By continuing, you accept Terms & Conditions, Privacy Policy & Cookies Policy.",
                              textAlign: TextAlign.center,
                              style: GoogleFonts.inter(color: textSecondary.withValues(alpha: 0.8), fontSize: 9.5),
                            ),
                            const SizedBox(height: 2),
                            InkWell(
                              onTap: () {
                                AuthService().loginAsGuest();
                                Navigator.of(context).pushReplacement(
                                  MaterialPageRoute(builder: (_) => const HomeScreen()),
                                );
                              },
                              child: Text(
                                "Skip & Explore Menu as Guest →",
                                style: GoogleFonts.plusJakartaSans(color: textPrimary, fontSize: 11, fontWeight: FontWeight.w800),
                              ),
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
        ),
      ),
    );
  }
}
