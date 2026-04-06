# Mobile build (Capacitor – Android & iOS)

This app is built as a **static export** and wrapped with **Capacitor 8** for Android and iOS. All API logic (Odds, Ollama, Gemini, OpenAI) runs **client-side**; no server is required on device.

## Environment / tooling

| Requirement | Why |
|-------------|-----|
| **Node.js 22+** | The **Capacitor 8 CLI** exits with an error on older Node (e.g. 20). Use `node -v` and upgrade if needed. |
| **`.nvmrc`** | Contains `22` — with **nvm**, **fnm**, or **asdf**: `nvm use` / `fnm use` in this repo picks the right version. |
| **`engines` in `package.json`** | Declares `node >= 22`; `npm install` may warn if your Node is too old. |
| **`@capacitor-community/sqlite`** | Use **v8.x** with **Capacitor 8** (peer `@capacitor/core >= 8`). Standard **`npm install`** — no **`legacy-peer-deps`** needed. |
| **`npx cap sync` after native config** | Any change to **`capacitor.config.ts`**, **`appId`**, **`webDir`**, or **new Capacitor plugins** must be followed by **`npm run build:web`** and **`npx cap sync`** so **`android/`** and **`ios/`** stay in sync. |

## Commands

```bash
# Install dependencies
npm install

# Build static export (output in /out)
npm run build

# Sync web build into native projects
npm run cap:sync

# Open in Android Studio
npm run cap:open:android

# Open in Xcode (macOS only)
npm run cap:open:ios
```

**Typical workflow:** `npm run build` → `npm run cap:sync` → open Android Studio or Xcode and run on device/simulator.

## Configuration

- **Capacitor:** `capacitor.config.ts` – `appId`, `appName`, `webDir: "out"`.
- **Ollama:** In the app, set **Ollama URL** (e.g. `http://127.0.0.1:11434` or your PC’s LAN IP on mobile).
- **Odds API:** Optional. Enter your [The Odds API](https://the-odds-api.com/) key in Proline → “Odds API key”.
- **Gemini / OpenAI:** Enter API keys in the app (Generate or Proline) as before.

## Breaking changes and risks

1. **API routes removed**  
   `/api/odds`, `/api/ollama`, `/api/ai/gemini`, `/api/ai/openai` were removed so the app can use static export. All calls go from the client to the external APIs (or to the user-configured Ollama URL).

2. **API keys on device**  
   Odds, Gemini, and OpenAI keys are entered in the app and used in the client. Don’t ship pre-filled keys; treat keys as user-provided and consider device security (e.g. keychain) for production.

3. **Ollama on mobile**  
   On device, “localhost” is the phone. To use Ollama you must set **Ollama URL** to a machine on the same network (e.g. `http://192.168.1.x:11434`). Many production builds disable **cleartext (HTTP)**; then only HTTPS works unless you add a network security config (Android) or ATS exception (iOS) for your Ollama host.

4. **IndexedDB / Dexie**  
   Works in the WebView. On iOS, private browsing or strict storage limits can affect persistence; test on real devices.

5. **CORS**  
   The Odds API, Gemini, and OpenAI are called from the client. If you hit CORS in a browser, the same app in Capacitor’s WebView may still work (different origin rules). If not, you’d need a small backend or proxy.

## Safe area and dark mode

- Layout uses `viewportFit: "cover"` and `.safe-area-padding` with `env(safe-area-inset-*)` for notches and home indicators.
- The app uses a dark theme; `<html className="dark">` is set for consistency.

## Next steps

1. Run `npm run build` and `npm run cap:sync`, then open the project in Android Studio or Xcode.
2. Test on a real device (especially IndexedDB and any HTTP Ollama URL).
3. For store submission: set version and build numbers in the native projects, configure signing (Android keystore, iOS provisioning), and ensure disclaimers remain visible in the app.
