# 🏓 PingPal

A lightweight chat app built with **Expo** (React Native + TypeScript + Expo Router).
Runs on physical Android and iOS phones via **Expo Go** — no simulator or dev build needed.

> Messages are stored locally on the device. PingPal does not send messages between
> users in real time — it is a UI-focused learning project.

---

## Features

| Feature | Description |
|---------|-------------|
| **Conversation list** | Sorted chat rows with avatars, preview text, timestamps, and unread badges |
| **Chat screen** | Message bubbles with incoming/outgoing styles, timestamps, and auto-scroll |
| **Send messages** | Compose and send text; the list preview and time update immediately |
| **Search** | Filter conversations by contact name or message text, case-insensitive |
| **New chat** | Pick a contact to start a conversation; opens an existing one if it already exists |
| **Profile** | Editable display name and status message, saved between launches |
| **Persistence** | Conversations and profile are saved to the device with AsyncStorage |
| **Dark mode** | Adapts to the system appearance automatically |

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Expo SDK 58 |
| Language | TypeScript (strict) |
| Navigation | Expo Router v4 (file-based) |
| State | React Context |
| Storage | @react-native-async-storage/async-storage |
| Styling | StyleSheet + design-token constants |
| Runtime target | Expo Go on a physical device |

---

## Project Structure

```
PingPal/
├── app/                        # Expo Router screens (file = route)
│   ├── _layout.tsx             # Root stack + providers + theme
│   ├── +not-found.tsx          # 404 screen
│   ├── chat/
│   │   └── [id].tsx            # Conversation detail screen
│   ├── contacts.tsx            # Contact picker for new chats
│   ├── profile.tsx             # Editable user profile
│   └── (tabs)/                 # Bottom tab group
│       ├── _layout.tsx         # Tab bar config
│       ├── index.tsx           # Chats list (home)
│       └── explore.tsx         # Explore placeholder
├── components/                 # Reusable UI components
│   ├── ConversationRow.tsx     # Chat list row
│   ├── ThemedText.tsx
│   ├── ThemedView.tsx
│   ├── HapticTab.tsx
│   └── ui/
│       ├── IconSymbol.tsx      # SF Symbol → MaterialIcons bridge
│       └── TabBarBackground.tsx
├── constants/
│   ├── Colors.ts               # Light / dark colour palette
│   └── Theme.ts                # Spacing, radii, font sizes, shadows
├── context/
│   ├── ConversationsContext.tsx # Conversations state + persistence
│   └── ProfileContext.tsx      # Profile state + persistence
├── data/
│   ├── seed.ts                 # Sample conversations for first launch
│   ├── contacts.ts             # Mock contacts list
│   ├── storage.ts              # AsyncStorage helpers (conversations)
│   └── profileStorage.ts      # AsyncStorage helpers (profile)
├── hooks/
│   ├── useColorScheme.ts
│   └── useThemeColor.ts
├── types/
│   └── index.ts                # Shared domain types
├── utils/
│   └── getInitials.ts          # Shared initials helper
├── assets/
│   └── images/                 # icon, splash, adaptive-icon, favicon
├── app.json                    # Expo config
├── package.json
├── tsconfig.json
└── metro.config.js
```

---

## Getting Started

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
npm start          # Start Expo dev server
npm run android    # Open on connected Android device / emulator
npm run ios        # Open on connected iOS simulator
npm run web        # Open in browser (Metro web)
```

---

## Limitations

- **Local-only storage** — messages and profile are saved on the device with AsyncStorage; there is no backend or database.
- **No real-time messaging** — conversations are single-user; messages are not sent to other devices or users.
- **Mock data** — contacts are hard-coded sample data, not fetched from a server.

---

## Commit History

| # | Message | What it adds |
|---|---------|--------------|
| 1 | `chore: create PingPal Expo starter` | Expo SDK 58 project scaffold |
| 2 | `feat: add typed sample conversations` | Domain types and 7 seed conversations |
| 3 | `feat: build conversation list screen` | FlatList-based chat list with avatars and badges |
| 4 | `feat: add conversation detail screen` | Message bubbles, header, and composer |
| 5 | `feat: send messages in conversations` | ConversationsContext with `sendMessage()` |
| 6 | `feat: search conversations` | Case-insensitive search with clear and empty state |
| 7 | `feat: start chats from contacts` | Contact picker and `startConversationWithContact()` |
| 8 | `feat: persist conversations locally` | AsyncStorage read/write with graceful fallback |
| 9 | `feat: add editable user profile` | Profile screen, ProfileContext, and profile storage |
| 10 | `chore: polish and finalize PingPal` | Visual polish, shared utils, README, and cleanup |

---

## License

MIT
