import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Production checklist:
 * - Do NOT set `server.url` or `server.cleartext: true` (ship bundled `out/` only).
 * - Android: release builds use strict network security (no cleartext); debug allows localhost/LAN.
 * - External APIs (RevenueCat, Gemini, etc.) must use HTTPS; Ollama on device LAN is debug-only.
 */
const config: CapacitorConfig = {
  appId: "com.canadalotto.analyzer",
  appName: "Canada Lotto Analyzer",
  webDir: "out",
  server: {
    androidScheme: "https",
    iosScheme: "capacitor",
    // Live reload (dev only): uncomment BOTH lines; never ship with these set.
    // url: "http://192.168.1.x:3000",
    // cleartext: true,
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: "DARK",
      backgroundColor: "#020617",
    },
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#020617",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      androidSplashResourceName: "splash",
      splashFullScreen: true,
      splashImmersive: true,
    },
    CapacitorSQLite: {
      iosDatabaseLocation: "Library/CapacitorDatabase",
      iosIsEncryption: false,
      androidIsEncryption: false,
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;
