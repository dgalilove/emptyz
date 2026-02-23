# Parking Detection PoC – Stage 1

Map + menu. **Simulate car connection** → red pin (parking spot). Long-press map to place blue dot (you). Pin turns green when blue dot leaves 5 m radius. States: Idle | Parking | Moving | Parking open.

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

## How it works

1. **Idle** – No pins. Tap **Simulate car connection** → zoom to red pin (parking spot).
2. **Parking** – Only red pin. Long-press map to place blue dot (you).
3. **Moving** – Blue dot within 5 m of red pin.
4. **Parking open** – Blue dot left 5 m radius; pin turns green.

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
