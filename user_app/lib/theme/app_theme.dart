import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// TasteNova Modern Saffron Orange & Porcelain Design System v5.0
class AppTheme {
  // Primary Palette Tokens
  static const Color primarySaffron = Color(0xFFFF5200);  // Warm Energetic Orange
  static const Color primarySaffronLight = Color(0xFFFF7A00);
  static const Color primaryLightTint = Color(0xFFFFF1EB); // Soft Orange Tint
  static const Color accentEmerald = Color(0xFF10B981);   // Pure Emerald for Veg Badges
  static const Color accentAmber = Color(0xFFF59E0B);     // Warm Amber Gold for Ratings

  // Light Theme Tokens (Porcelain & Soft Surface)
  static const Color lightBase = Color(0xFFFAF9F6);        // Soft Porcelain Off-White
  static const Color lightCard = Color(0xFFFFFFFF);        // Crisp White Surface
  static const Color lightBorder = Color(0xFFE2E8F0);      // Subtle Border (1px)
  static const Color lightTextPrimary = Color(0xFF0F172A); // Deep Slate Charcoal
  static const Color lightTextSecondary = Color(0xFF64748B); // Muted Cool Slate

  // Legacy Aliases
  static const Color primaryEmerald = accentEmerald;
  static const Color primaryAmber = accentAmber;
  static const Color secondaryGold = accentAmber;
  static const Color flameOrange = primarySaffron;
  static const Color lightText = lightTextPrimary;
  static const Color textSecondary = lightTextSecondary;
  static const Color darkBase = Color(0xFF0F172A);
  static const Color darkCard = Color(0xFF1E293B);
  static const Color darkBorder = Color(0xFF334155);

  static ThemeData get lightTheme {
    final baseTextTheme = ThemeData.light().textTheme;
    final googleTextTheme = GoogleFonts.plusJakartaSansTextTheme(baseTextTheme);

    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      scaffoldBackgroundColor: lightBase,
      primaryColor: primarySaffron,
      textTheme: googleTextTheme.copyWith(
        displayLarge: GoogleFonts.plusJakartaSans(
          color: lightTextPrimary,
          fontSize: 30,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.7,
        ),
        titleLarge: GoogleFonts.plusJakartaSans(
          color: lightTextPrimary,
          fontSize: 18,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.4,
        ),
        titleMedium: GoogleFonts.plusJakartaSans(
          color: lightTextPrimary,
          fontSize: 15,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.2,
        ),
        bodyLarge: GoogleFonts.inter(
          color: lightTextPrimary,
          fontSize: 14,
          fontWeight: FontWeight.w500,
        ),
        bodyMedium: GoogleFonts.inter(
          color: lightTextSecondary,
          fontSize: 12,
          fontWeight: FontWeight.w400,
        ),
      ),
      colorScheme: const ColorScheme.light(
        primary: primarySaffron,
        secondary: accentAmber,
        surface: lightCard,
        onSurface: lightTextPrimary,
      ),
      cardTheme: CardThemeData(
        color: lightCard,
        elevation: 0,
        shadowColor: const Color(0x0F0F172A),
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: const BorderSide(color: lightBorder, width: 0.8),
        ),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: lightBase,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        titleTextStyle: GoogleFonts.plusJakartaSans(
          color: lightTextPrimary,
          fontSize: 18,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.3,
        ),
        iconTheme: const IconThemeData(color: lightTextPrimary),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: lightCard,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: lightBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: lightBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: const BorderSide(color: primarySaffron, width: 1.5),
        ),
        hintStyle: GoogleFonts.inter(color: lightTextSecondary, fontSize: 13),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primarySaffron,
          foregroundColor: Colors.white,
          elevation: 2,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 15),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
          ),
          textStyle: GoogleFonts.plusJakartaSans(
            fontSize: 15,
            fontWeight: FontWeight.w800,
            letterSpacing: 0.1,
          ),
        ),
      ),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: lightCard,
        selectedItemColor: primarySaffron,
        unselectedItemColor: lightTextSecondary,
        type: BottomNavigationBarType.fixed,
        elevation: 8,
      ),
    );
  }

  static ThemeData get darkTheme => lightTheme;
}
