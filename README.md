# No Contact — Breakup Recovery

A full breakup-recovery / "no contact" app, rebuilt with **React + Vite + TypeScript** and wrapped
for native iOS/Android with **Capacitor**. Heal from a breakup, track your no-contact streak, and
rebuild yourself one day at a time.

> Inspired by the App Store app *No Contact: Breakup Recovery*. This is an independent re-creation of
> the UI/UX and feature set.

## ✨ Features

- **Onboarding** — a warm, 5-step setup: your name, who you're going no-contact with, *why* you left,
  the start date, and your first goal.
- **Live streak** — a hero ring on the Home screen counting every day, hour, minute, and second you've
  stayed strong, with progress toward your goal and your next badge.
- **Panic button ("I miss them")** — the emotional core: rotating reminders, a guided breathing orb,
  your personal list of reasons, distraction activities, and *I stayed strong* / *I broke no contact*
  outcomes (with an honest, shame-free relapse reset).
- **Daily check-in & journal** — mood faces, trigger tags, and free-writing, grouped by day with a
  mood average and full history.
- **Milestones / badges** — 10 unlockable achievements from *Day One* (🌱) to *One Year* (👑).
- **Progress & insights** — streak stats, a 14-day mood line chart, the 5-stage recovery journey
  timeline (Shock → Grief → Clarity → Rebuilding → Freedom), and a reset history.
- **Affirmations** — a swipeable deck of affirmations and reminders you can favorite.
- **Settings** — edit your profile, start date, goal, and reasons; toggle haptics/reminders; reset all
  data.

Everything is stored **locally on the device** (Capacitor Preferences on native, `localStorage` on
web). No accounts, no servers, no tracking.

## 🧱 Tech stack

| Area        | Choice                                            |
| ----------- | ------------------------------------------------- |
| UI          | React 18 + TypeScript                             |
| Build/dev   | Vite 5                                            |
| Routing     | React Router (HashRouter — works inside a WebView)|
| Native      | Capacitor 6 (Android project included)            |
| Plugins     | Preferences, Haptics, Status Bar, App             |
| Styling     | Hand-built CSS design system (no UI framework)    |

## 🚀 Run it

### Web (fastest to preview)

```bash
npm install
npm run dev        # http://localhost:5173
```

### Production build

```bash
npm run build      # type-checks + bundles into dist/
npm run preview    # serve the production build
```

### Android (Capacitor)

The native Android project lives in `android/` (already added).

```bash
npm run cap:android   # build web, sync, and open in Android Studio
```

Then press **Run ▶** in Android Studio on an emulator or device. Requires Android Studio + an Android
SDK (you already have these in this project folder).

To re-sync the web build into the native shell at any time:

```bash
npm run cap:sync
```

### iOS (on a Mac)

```bash
npm install @capacitor/ios
npx cap add ios
npm run cap:ios
```

## 📁 Project structure

```
src/
  main.tsx              app entry + native bootstrap
  App.tsx               router shell + onboarding gate
  types.ts              domain types
  store/AppContext.tsx  global state, persistence, all actions
  lib/
    storage.ts          Capacitor Preferences / localStorage abstraction
    time.ts             streak math + date formatting
    milestones.ts       milestone definitions + progress
    content.ts          quotes, affirmations, coping tools, stages
    haptics.ts          cross-platform haptics
    native.ts           status bar + Android back button
  components/           Icon set, ProgressRing, Sheet, BottomNav, MoodChart, …
  screens/
    Onboarding.tsx  Home.tsx  Panic.tsx  Journal.tsx
    Milestones.tsx  Progress.tsx  Affirmations.tsx  Settings.tsx
```

## 💜 A note

This app is built to be supportive, not clinical. It is not a substitute for professional mental
health care. If you're struggling, please reach out to someone you trust or a local support line.
