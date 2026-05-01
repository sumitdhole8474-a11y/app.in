# 📱 Sumit Dhole — Portfolio React Native App

A cross-platform portfolio app built with **Expo + React Native**, compatible with:
- ✅ iOS
- ✅ Android
- ✅ Web (browser)
- ✅ macOS (Expo experimental)

---

## 🗂 Project Structure

```
SumitPortfolioApp/
├── app/
│   ├── _layout.tsx              # Root layout (SafeArea, StatusBar)
│   └── (tabs)/
│       ├── _layout.tsx          # Bottom tab navigator (5 tabs)
│       ├── index.tsx            # 🏠 Home / Hero screen
│       ├── about.tsx            # 👤 About (bio, experience, education, certs)
│       ├── projects.tsx         # 💻 Projects screen
│       ├── skills.tsx           # ⚡ Skills (expandable categories)
│       └── contact.tsx          # ✉️  Contact form + social links
├── constants/
│   └── data.ts                  # All real portfolio data (edit here!)
├── app.json                     # Expo config (iOS, Android, Web, macOS)
├── babel.config.js
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
cd SumitPortfolioApp
npm install
```

### 2. Start the development server

```bash
npx expo start
```

Then press:
- `i` → open iOS Simulator
- `a` → open Android emulator
- `w` → open in browser (Web)
- Scan QR code with **Expo Go** app on your phone

---

## 📱 Running on Each Platform

### iOS
```bash
npx expo run:ios
```
> Requires Xcode on macOS. Uses iOS Simulator or a connected iPhone.

### Android
```bash
npx expo run:android
```
> Requires Android Studio + emulator or connected Android device.

### Web
```bash
npx expo start --web
```
> Opens in your browser. Works on any OS.

### macOS (Experimental)
```bash
npx expo run:macos
```
> Requires macOS + Xcode. Enable `"macos": true` in `app.json` experiments.

---

## ⚙️ Connecting to Your Backend

By default the app uses the static data from `constants/data.ts`.

To connect to your live backend:

1. Open `constants/data.ts`
2. Update `API_URL`:
   ```ts
   export const API_URL = 'https://your-backend-url.com/api';
   ```
3. The Contact form will automatically POST to `/api/contact`

---

## 🎨 Customising Your Data

All your real content lives in `constants/data.ts`. Just edit:

| Export | What it controls |
|--------|-----------------|
| `PROFILE` | Name, bio, tagline, social links, phone, email |
| `ABOUT` | Bio text, experience, education, certifications |
| `PROJECTS` | Project title, description, tech stack, links |
| `SKILLS` | Skill categories and individual skills |
| `TECH_STACK` | Chips shown on the Hero screen |

---

## 🏗 Building for Production

### EAS Build (recommended)
```bash
npm install -g eas-cli
eas login
eas build --platform all
```

### Local builds
```bash
# Android APK
npx expo run:android --variant release

# iOS (requires Apple Developer account)
npx expo run:ios --configuration Release
```

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo-router` | File-based routing (tabs, screens) |
| `expo-linear-gradient` | Gradient backgrounds |
| `@expo/vector-icons` | Ionicons (tab icons, UI icons) |
| `react-native-reanimated` | Smooth animations |
| `react-native-safe-area-context` | Safe area handling |
| `react-native-gesture-handler` | Touch gestures |

---

## 🌐 Screens Overview

| Screen | Content |
|--------|---------|
| **Home** | Hero, availability badge, stats, tech stack, CTA buttons |
| **About** | Bio, Technook internship, education timeline, certifications |
| **Projects** | AI Mock Interview App, College DB System, GitHub CTA |
| **Skills** | 4 expandable categories (Full-Stack, Backend, DevOps, UI/UX) |
| **Contact** | Email, phone, social links, live contact form |

---

## 📸 Design System

- **Background:** `#0a0a0f` (near-black)
- **Accent:** `#fefce8` (yellow-200, matching your web portfolio)
- **Font weight:** 800–900 for headings, 400–500 for body
- **Cards:** `#111118` with `0.5px` borders
- **All screens** include entrance animations (fade + slide)

---

Built with ❤️ for Sumit Dhole's portfolio · Amravati, Maharashtra, India
