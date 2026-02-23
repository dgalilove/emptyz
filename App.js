/**
 * Parking Detection PoC – Stage 1
 * Container: connects useParkingEngine to ParkingMap and ControlPanel.
 */

import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useParkingEngine } from './src/hooks/useParkingEngine';
import { ParkingMap } from './src/components/ParkingMap';
import { ControlPanel } from './src/components/ControlPanel';
import { colors } from './src/SaaS';

export default function App() {
  const {
    parkingSpot,
    error,
    simulatedPosition,
    setSimulatedPosition,
    isIdle,
    isSimulatedMode,
    blueDotPosition,
    pinIsGreen,
    displayState,
    actions,
  } = useParkingEngine();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top', 'left', 'right']}>
        <StatusBar style="light" />
        <ParkingMap
          parkingSpot={parkingSpot}
          blueDotPosition={blueDotPosition}
          pinIsGreen={pinIsGreen}
          isIdle={isIdle}
          isSimulatedMode={isSimulatedMode}
          onLongPress={setSimulatedPosition}
          setSimulatedPosition={setSimulatedPosition}
        />
        <ControlPanel
          displayState={displayState}
          error={error}
          isIdle={isIdle}
          isSimulatedMode={isSimulatedMode}
          onSimulate={actions.simulateCarConnection}
          onReset={actions.pauseToIdle}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
