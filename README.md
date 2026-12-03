# Circle (React Native)

A React Native / Expo social-feed UI named **Circle**. The Home screen shows a mock timeline: avatars, captions, and like / comment / repost counts, plus a “What's happening?” composer bar. The data is static (hard-coded posts). There is no backend or authentication in this repo yet.

This project started from the Expo Router template (`create-expo-app`). The Expo app name in `app.json` and `package.json` is still `my-app`.

## Tech stack

- Expo SDK 54 (`expo ~54.0.35`)
- Expo Router (file-based routing, `expo-router ~6.0.24`)
- React 19.1.0 and React Native 0.81.5
- TypeScript
- React Navigation bottom tabs (`@react-navigation/bottom-tabs`)

## App structure

```
app/
├── _layout.tsx          # Root stack layout
├── modal.tsx            # Expo template modal (nothing in the feed links to it)
└── (tabs)/
    ├── _layout.tsx      # Tab navigator (Home and Explore)
    ├── index.tsx        # Home — Circle feed (mock posts)
    └── explore.tsx      # Expo template Explore screen
```

## Prerequisites

- Node.js 20.19.4 or later (minimum for Expo SDK 54)
- [Expo Go](https://expo.dev/go) on a phone, or an iOS Simulator / Android emulator

## Getting started

```bash
npm install
npm start
```

This runs `expo start`. From the terminal you can open Android, iOS, or web (`npm run android`, `npm run ios`, `npm run web`).

Lint:

```bash
npm run lint
```

## Notes

- Likes, comments, and reposts on the Home feed are display-only. The buttons have no handlers, so the counts do not change and nothing is saved.
- The “What's happening?” bar does not create a post.
- Avatars are remote images from `pravatar.cc`.
- The Explore tab and the modal screen are still the Expo Router starter screens.

## Author

Fiastara Seikha Arthanev
