# Changelog

## 0.1.0 — Mobile hybrid (internal testing) — 2026-03-25

- **Capacitor 8 + Next.js App Router** static export (`out/`) shipped inside Android APK/AAB and iOS app.
- **Offline-first draws**: CSV import, SQLite on native, analysis and local generation without network (except live AI/odds).
- **Premium**: RevenueCat paywall, sandbox-ready purchase/restore flow.
- **Native UX**: bottom tabs, safe areas, haptics, share, theme sync, status bar / Android navigation bar, keyboard handling.
- **Production hygiene**: HTTPS-only in release (`usesCleartextTraffic` false; main `network_security_config` strict); debug builds still allow localhost/LAN for dev.
- **Logging**: `[Lotto]` logger — production consoles show **errors only** unless `NEXT_PUBLIC_DEBUG_LOGS=true`.
- **Crash reporting**: global `error` / `unhandledrejection` handlers; optional `NEXT_PUBLIC_ERROR_REPORT_URL` POST; optional **`@sentry/capacitor`** via `NEXT_PUBLIC_SENTRY_DSN`.

Known limitations for v0.1: very large “all draws” lists can stress memory/UI; store screenshots, legal copy, and full Play/App Store listings are out of scope for this tag.
