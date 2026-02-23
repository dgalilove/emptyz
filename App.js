/**
 * PURPOSE: Root container – wires useParkingEngine to ParkingMap and ControlPanel.
 *
 * STEPS:
 * 1. useParkingEngine – State, parkingSpot, error, lastRamatGanLog, displayState, actions.
 * 2. ParkingMap – Receives parkingSpot, blueDotPosition, pinIsGreen, isIdle.
 * 3. ControlPanel – Receives displayState, error, lastRamatGanLog, actions (simulate, reset).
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
    lastRamatGanLog,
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
        />
        <ControlPanel
          displayState={displayState}
          error={error}
          lastRamatGanLog={lastRamatGanLog}
          isIdle={isIdle}
          isSimulatedMode={isSimulatedMode}
          onSimulate={actions.simulateCarConnection}
          onReset={actions.pauseToIdle}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
