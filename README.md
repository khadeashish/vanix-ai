# VaniX AI — Next-Level Spoken English Studio (Web + Android APK)

Built with **Next.js 15 + TypeScript + Tailwind CSS + Capacitor Android**, designed to surpass Supernova AI Spoken English on every core dimension:

- **Live Meera AI Coach:** Real browser/WebView mic speech-to-text, adjustable TTS playback (`0.85x / 1.0x / 1.15x`), inline Red→Green Indian-English grammar diff, filler-word (*umm/actually/basically*) detector, 5 Indian languages (Hindi/Hinglish, Gujarati, Tamil, Telugu, Marathi), and **Hinglish Panic Rescue** (Casual, Office Pro, Confident).
- **SuperFluency 2.0 (5-Step Engine):** Pattern Blueprint → Word-Tile Jumble → Syllable Stress Lab → 60s Free Speaking Sprint → Spaced Repetition Queue (Days 1, 2, 4, 7, 14, 30).
- **Pro Roleplay Arena:** 6 multi-turn scenarios from Beginner to Office Sales & IELTS Band 8+.
- **5-Axis Fluency Radar & Mistake Vault:** Real-time Clarity, Fluency, Grammar, Vocabulary & Confidence tracking plus replayable Mistake Vault.

## Run on Web (Localhost)

```powershell
npm run dev
```

Open `http://localhost:3000` in Chrome or Edge.

## Build Android APK (Capacitor)

1. Rebuild web assets & sync into the Android project:
   ```powershell
   npm run build:mobile
   ```
2. Open in Android Studio:
   ```powershell
   npm run android:open
   ```
3. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
   - Output APK lands at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Optional: Enable Live Gemini 2.5 Flash Coaching
Create a `.env.local` file in this folder with:
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```
Then run `npm run build:mobile` so the key is bundled into the build. Without an API key, VaniX AI runs its built-in offline bilingual grammar, diff, filler-word, and roleplay engine out of the box.
