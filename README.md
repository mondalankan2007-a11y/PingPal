# 🏓 PingPal — Simple Chat

A lightweight real-time chat app built with **Expo** (React Native + TypeScript + Expo Router).  
Runs on physical Android and iOS phones via **Expo Go** — no simulator needed.

---

## Purpose

PingPal is a commit-by-commit tutorial project that builds a WhatsApp-style messaging app from the ground up. Each commit adds one meaningful feature so you can follow along and learn modern React Native patterns.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Expo SDK 53 |
| Language | TypeScript (strict) |
| Navigation | Expo Router v4 (file-based) |
| Styling | StyleSheet + Theme tokens |
| Runtime target | Expo Go (physical device) |

---

## Project Structure

```
PingPal/
├── app/                    # Expo Router screens (file = route)
│   ├── _layout.tsx         # Root stack + theme provider
│   ├── +not-found.tsx      # 404 screen
│   └── (tabs)/             # Bottom tab group
│       ├── _layout.tsx     # Tab bar config
│       ├── index.tsx       # Chats screen (home)
│       └── explore.tsx     # Explore screen
├── components/             # Reusable UI components
│   ├── ThemedText.tsx
│   ├── ThemedView.tsx
│   ├── HapticTab.tsx
│   └── ui/
│       ├── IconSymbol.tsx  # SF Symbol → MaterialIcons bridge
│       └── TabBarBackground.tsx
├── constants/
│   ├── Colors.ts           # Light / dark colour palette
│   └── Theme.ts            # Spacing, radii, font sizes, shadows
├── hooks/
│   ├── useColorScheme.ts
│   └── useThemeColor.ts
├── types/
│   └── index.ts            # Shared domain types (Contact, Message, …)
├── data/
│   └── seed.ts             # Local dev seed data
├── assets/
│   ├── fonts/
│   │   └── SpaceMono-Regular.ttf
│   └── images/             # icon, splash, adaptive-icon, favicon
├── app.json                # Expo config (name: "PingPal — Simple Chat")
├── package.json
├── tsconfig.json
├── babel.config.js
└── metro.config.js
```

---

## Getting Started on Your Phone

### 1 — Install Expo Go

| Platform | Store link |
|----------|------------|
| Android | [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent) |
| iOS | [App Store](https://apps.apple.com/app/expo-go/id982107779) |

### 2 — Install dependencies

```bash
cd PingPal
npm install
```

### 3 — Start the dev server

```bash
npx expo start
```

A QR code appears in the terminal.

### 4 — Open on your phone

- **Android:** Open Expo Go → tap **"Scan QR code"** and scan the terminal QR.  
- **iOS:** Open the **Camera** app → point at the QR code → tap the Expo Go banner.

> Make sure your phone and computer are on the **same Wi-Fi network**.

---

## Available Scripts

```bash
npm start          # Start Expo dev server (alias: npx expo start)
npm run android    # Open on connected Android device / emulator
npm run ios        # Open on connected iOS simulator
npm run web        # Open in browser (Metro web)
```

---

## Commit Roadmap

| # | Commit | What it adds |
|---|--------|--------------|
| 1 | `chore: create PingPal Expo starter` | ← **you are here** — project skeleton |
| 2 | _coming soon_ | Contacts list screen |
| 3 | _coming soon_ | Conversation / chat screen |
| 4 | _coming soon_ | Message input & send |
| … | … | … |

---

## License

MIT
