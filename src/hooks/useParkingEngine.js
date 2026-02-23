/**
 * PURPOSE: Connects DetectionEngine to React state; provides live GPS blue dot and derived UI state.
 *
 * STEPS:
 * 1. Create DetectionEngine; wire onStateChange, onError, onRamatGanLog.
 * 2. Poll getParkingSpot every 1 s.
 * 3. When CONNECTED – Start watchDevicePosition; when IDLE – Stop and clear.
 * 4. Derive pinIsGreen, displayState, blueDotPosition from engine + locationUtils.
 * 5. Expose state, parkingSpot, error, lastRamatGanLog, actions (simulateCarConnection, pauseToIdle).
 */

import { useState, useEffect, useRef } from 'react';
import { DetectionEngine, STATES } from '../services/DetectionEngine';
import { watchDevicePosition } from '../services/location';
import {
  blueDotDisplayPosition,
  getPinIsGreen,
  getDisplayState,
} from '../utils/locationUtils';

export function useParkingEngine() {
  const [state, setState] = useState(STATES.IDLE);
  const [parkingSpot, setParkingSpot] = useState(null);
  const [error, setError] = useState(null);
  const [currentDevicePosition, setCurrentDevicePosition] = useState(null);
  const [lastRamatGanLog, setLastRamatGanLog] = useState(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const engine = new DetectionEngine({
      onStateChange: (s) => setState(s),
      onError: (e) => setError(e?.message ?? String(e)),
      onRamatGanLog: (entry) => {
        setLastRamatGanLog(entry);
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
    if (state === STATES.IDLE) setLastRamatGanLog(null);
  }, [state]);

  useEffect(() => {
    if (state !== STATES.CONNECTED) {
      setCurrentDevicePosition(null);
      return;
    }
    let subscription = null;
    let cancelled = false;
    watchDevicePosition((coords) => {
      if (!cancelled) setCurrentDevicePosition(coords);
    }).then((sub) => {
      if (cancelled) {
        sub.remove();
        return;
      }
      subscription = sub;
    });
    return () => {
      cancelled = true;
      if (subscription) subscription.remove();
      setCurrentDevicePosition(null);
    };
  }, [state]);

  const hasParking = parkingSpot?.latitude != null && parkingSpot?.longitude != null;
  const isSimulatedMode = state === STATES.CONNECTED;
  const blueDotPositionRaw = isSimulatedMode ? currentDevicePosition : null;
  const blueDotPosition = blueDotDisplayPosition(blueDotPositionRaw);
  const pinIsGreen = getPinIsGreen(parkingSpot, blueDotPositionRaw);
  const displayState = getDisplayState(state, hasParking, blueDotPositionRaw, pinIsGreen);
  const isIdle = state === STATES.IDLE;

  return {
    state,
    parkingSpot,
    error,
    lastRamatGanLog,
    isIdle,
    isSimulatedMode,
    blueDotPositionRaw,
    blueDotPosition,
    pinIsGreen,
    displayState,
    actions: {
      simulateCarConnection: () => engineRef.current?.simulateCarConnection(),
      pauseToIdle: () => engineRef.current?.resetToIdle(),
    },
  };
}
