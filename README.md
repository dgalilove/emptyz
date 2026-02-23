# Parking Detection PoC – Stage 1

Map + menu. **Simulate car connection** → red pin (parking spot). Blue dot = your live GPS position (hidden when at the spot). Pin turns green when you walk >5 m away. States: Idle | Parking | Moving | Parking open.

## Setup

```bash
npm install
npx expo install expo-location react-native-maps expo-asset expo-status-bar
```

## Run

```bash
npm start
```

Press **i** for iOS Simulator or scan QR with Expo Go.

### Test GPS while away from home

**Recommended: Load first, then leave**

1. On your Mac: `npm start`
2. Connect your phone to the same Wi‑Fi, scan the QR code, and load the app.
3. Tap **Simulate car connection**, then leave the house with your phone.
4. The app stays running (Expo Go caches the bundle). GPS runs on your phone, so it keeps working after you disconnect from home Wi‑Fi. You can test the blue dot following your live position as you walk.

**Alternative: Tunnel** (if you need to connect from a different network before loading)

- Run `npm run start:tunnel` or `npm run start:tunnel:clear` if the tunnel fails.
- Tunnel may fail with "remote gone away" when ngrok/Expo tunnel services have issues; use the load-first approach above instead.

## How it works

1. **Idle** – No pins. Tap **Simulate car connection** → zoom to red pin (parking spot).
2. **Parking** – Only red pin. Blue dot hidden while you're at the spot.
3. **Moving** – Blue dot (your live GPS) within 5 m of red pin.
4. **Parking open** – You walked >5 m away; pin turns green, blue dot visible.

**Back to Idle** – Stops and clears (only visible after connect). RamatGanLogger logs to terminal only.

## Files

- **`App.js`** – Container: connects hook to map and control panel (~55 lines).
- **`DetectionEngine.js`** – IDLE ↔ CONNECTED; permission, best GPS fix, save parking spot, RamatGanLogger.
- **`src/hooks/useParkingEngine.js`** – Engine state, simulated position, derived state (displayState, pinIsGreen), actions.
- **`src/components/ParkingMap.js`** – MapView and markers; zoom to red pin on connect; React.memo.
- **`src/components/ControlPanel.js`** – ScrollView, state card, error, Simulate / Back to Idle; React.memo.
- **`src/utils/locationUtils.js`** – distanceMeters, blueDotDisplayPosition, getDisplayState, getPinIsGreen.
- **`src/SaaS/`** – Global design system: `theme.js` (colors, layout), `Button.js`, `Card.js`, `Text.js`, `ScrollContainer.js`; `index.js` re-exports all. Components import from `../SaaS` to stay minimal.
- **`src/location.js`** – getBestAccuracyFix, RamatGanLogger.
- **`src/mapConstants.js`** – Default region, zoom deltas.
