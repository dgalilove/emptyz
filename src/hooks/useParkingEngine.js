/**
 * Parking engine state and actions. Decoupled from UI so logic can be tested without rendering.
 */

import { useState, useEffect, useRef } from 'react';
import { DetectionEngine, STATES } from '../services/DetectionEngine';
import {
  blueDotDisplayPosition,
  getPinIsGreen,
  getDisplayState,
} from '../utils/locationUtils';

export function useParkingEngine() {
  const [state, setState] = useState(STATES.IDLE);
  const [parkingSpot, setParkingSpot] = useState(null);
  const [error, setError] = useState(null);
  const [simulatedPosition, setSimulatedPosition] = useState(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const engine = new DetectionEngine({
      onStateChange: (s) => setState(s),
      onError: (e) => setError(e?.message ?? String(e)),
      onRamatGanLog: (entry) => {
        if (__DEV__) console.log('[RamatGanLogger]', JSON.stringify(entry));
      },
    });
    engineRef.current = engine;
    engine.start();
    return () => {
      engine.stop();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      if (!engineRef.current) return;
      setParkingSpot(engineRef.current.getParkingSpot());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (state === STATES.IDLE) setSimulatedPosition(null);
  }, [state]);

  const hasParking = parkingSpot?.latitude != null && parkingSpot?.longitude != null;
  const isSimulatedMode = state === STATES.CONNECTED;
  const blueDotPositionRaw = isSimulatedMode && simulatedPosition ? simulatedPosition : null;
  const blueDotPosition = blueDotDisplayPosition(blueDotPositionRaw, parkingSpot);
  const pinIsGreen = getPinIsGreen(parkingSpot, blueDotPositionRaw);
  const displayState = getDisplayState(state, hasParking, blueDotPositionRaw, pinIsGreen);
  const isIdle = state === STATES.IDLE;

  return {
    state,
    parkingSpot,
    error,
    simulatedPosition,
    setSimulatedPosition,
    isIdle,
    isSimulatedMode,
    blueDotPositionRaw,
    blueDotPosition,
    pinIsGreen,
    displayState,
    actions: {
      simulateCarConnection: () => engineRef.current?.simulateCarConnection(),
      pauseToIdle: () => {
        engineRef.current?.resetToIdle();
        setSimulatedPosition(null);
      },
    },
  };
}
