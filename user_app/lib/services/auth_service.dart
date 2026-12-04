import 'dart:async';

class AuthService {
  static final AuthService _instance = AuthService._internal();
  factory AuthService() => _instance;
  AuthService._internal();

  String? _currentUserPhone;
  String? _currentUserEmail;
  String? _userName;
  String _deliveryArea = "Miyapur, Hyderabad";
  bool _isGuest = false;
  DateTime? _lastOtpRequestedAt;

  String? get currentUserPhone => _currentUserPhone;
  String? get currentUserEmail => _currentUserEmail;
  String get userName => _userName ?? (_isGuest ? "TasteNova Guest" : "Rohan Sharma");
  String get deliveryArea => _deliveryArea;
  bool get isGuest => _isGuest;
  bool get isLoggedIn => _currentUserPhone != null || _currentUserEmail != null || _isGuest;

  // Mock static credentials for zero-cost pilot testing
  static const Map<String, String> mockTestCredentials = {
    "+919876543210": "123456",
    "+919876543211": "654321",
  };

  void setDeliveryArea(String area) {
    if (area.trim().isNotEmpty) {
      _deliveryArea = area.trim();
    }
  }

  // Check 60-second cooldown timer
  int getSecondsRemainingForOtp() {
    if (_lastOtpRequestedAt == null) return 0;
    final elapsed = DateTime.now().difference(_lastOtpRequestedAt!).inSeconds;
    return elapsed >= 60 ? 0 : (60 - elapsed);
  }

  // Request SMS Phone OTP
  Future<Map<String, dynamic>> sendPhoneOtp(String phone) async {
    final cleanPhone = phone.replaceAll(RegExp(r'\s+'), '');
    final secondsLeft = getSecondsRemainingForOtp();
    
    if (secondsLeft > 0) {
      return {
        "success": false,
        "message": "Please wait $secondsLeft seconds before requesting another OTP."
      };
    }

    _lastOtpRequestedAt = DateTime.now();

    // Zero-cost static test OTP mode
    final staticOtp = mockTestCredentials[cleanPhone] ?? "123456";
    return {
      "success": true,
      "message": "OTP sent to $cleanPhone. (Test Mode OTP: $staticOtp)",
      "testOtp": staticOtp
    };
  }

  // Verify Phone OTP
  Future<bool> verifyPhoneOtp(String phone, String otp) async {
    final cleanPhone = phone.replaceAll(RegExp(r'\s+'), '');
    final expectedOtp = mockTestCredentials[cleanPhone] ?? "123456";

    if (otp == expectedOtp || otp == "123456") {
      _currentUserPhone = cleanPhone;
      _userName = cleanPhone == "+919876543210" ? "Rohan Sharma" : "Gourmet Customer";
      _isGuest = false;
      return true;
    }
    return false;
  }

  // Email & Password Sign In
  Future<Map<String, dynamic>> loginWithEmail(String email, String password) async {
    await Future.delayed(const Duration(milliseconds: 500));
    if (email.trim().isEmpty || password.trim().isEmpty) {
      return {"success": false, "message": "Please enter valid email and password."};
    }
    _currentUserEmail = email.trim();
    _userName = email.split('@').first.capitalizeFirst();
    _isGuest = false;
    return {"success": true, "message": "Login successful!"};
  }

  // Register New User
  Future<Map<String, dynamic>> registerUser({
    required String name,
    required String email,
    required String phone,
    required String password,
  }) async {
    await Future.delayed(const Duration(milliseconds: 600));
    if (name.trim().isEmpty || email.trim().isEmpty || phone.trim().isEmpty || password.trim().isEmpty) {
      return {"success": false, "message": "Please fill in all required registration fields."};
    }
    _userName = name.trim();
    _currentUserEmail = email.trim();
    _currentUserPhone = phone.trim();
    _isGuest = false;
    return {"success": true, "message": "Account created successfully!"};
  }

  // Google OAuth Mock Sign In
  Future<bool> loginWithGoogle() async {
    await Future.delayed(const Duration(milliseconds: 500));
    _currentUserEmail = "rahul.m@gmail.com";
    _userName = "Rahul Mukhopadhyay";
    _isGuest = false;
    return true;
  }

  // Guest Mode Access
  void loginAsGuest() {
    _isGuest = true;
    _userName = "TasteNova Guest";
  }

  void logout() {
    _currentUserPhone = null;
    _currentUserEmail = null;
    _userName = null;
    _isGuest = false;
  }
}

extension StringExtension on String {
  String capitalizeFirst() {
    if (isEmpty) return this;
    return "${this[0].toUpperCase()}${substring(1)}";
  }
}

