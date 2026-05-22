# One Punch — Saitama Daily Routine

Track your daily 100 push-ups, 100 sit-ups, 100 squats. Streak counter included. Built with Expo + React Native.

## Run locally

```bash
cd ~/Projects/saitama-workout
npm install
npx expo start
```

Scan the QR with **Expo Go** on iPhone, or press `i` to open the iOS simulator.

## Build standalone iOS (no Expo Go needed)

Same flow as `lingua-tutor`:

```bash
# one-time
npm install -g eas-cli
eas login
eas init      # links the project to your Expo account, fills app.json extra.eas.projectId

# build an installable .ipa (preview profile, internal distribution)
npm run build:ios
```

When the build finishes you get a URL — open it on the iPhone and tap **Install**. (Requires the device UDID to be registered to your Apple Developer account; `eas device:create` walks you through it.)

## Features

- Tap +1 / +10 / −1 on each exercise
- Ring + total progress bar
- Streak increments when you hit 100/100/100 in a day, resets if you miss a day
- Auto rollover at midnight (also rolls over when you reopen the app on a new day)
- Local-only, no accounts, no network

## Files

- `App.js` — root, state, rollover wiring
- `src/storage.js` — AsyncStorage + streak logic
- `src/theme.js` — colors, exercise definitions (edit goals here)
- `src/components/` — `DayHeader`, `ExerciseCard`, `CircleProgress`
