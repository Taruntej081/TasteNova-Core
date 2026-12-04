import 'package:flutter/material.dart';
import 'theme/app_theme.dart';
import 'screens/auth_otp_screen.dart';
import 'screens/home_screen.dart';
import 'services/auth_service.dart';
import 'services/mappls_service.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize MapmyIndia / Mappls SDK & REST Client
  try {
    MapplsService.instance.initialize(
      restApiKey: const String.fromEnvironment('MAPPLS_REST_KEY', defaultValue: ''),
      atlasClientId: const String.fromEnvironment('MAPPLS_CLIENT_ID', defaultValue: ''),
      atlasClientSecret: const String.fromEnvironment('MAPPLS_CLIENT_SECRET', defaultValue: ''),
    );
  } catch (e) {
    debugPrint('Mappls SDK initialization fallback active: $e');
  }

  runApp(const TasteNovaApp());
}

class TasteNovaApp extends StatelessWidget {
  const TasteNovaApp({super.key});

  @override
  Widget build(BuildContext context) {
    final isLoggedIn = AuthService().isLoggedIn;

    return MaterialApp(
      title: 'TasteNova | Luxury Home-Cooked Food Delivery',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: isLoggedIn ? const HomeScreen() : const AuthOtpScreen(),
    );
  }
}
