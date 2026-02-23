/**
 * PURPOSE: GPS services – best-accuracy fix for parking spot, RamatGan logger, live position watcher.
 *
 * STEPS:
 * 1. getBestAccuracyFix – Sample up to 5 positions; return best accuracy or first ≤15 m.
 * 2. RamatGanLogger – Log GPS every 5 s via callback; call stopRamatGanLogger to end.
 * 3. watchDevicePosition – Subscribe to live GPS; returns subscription with remove().
 */

import * as Location from 'expo-location';

export const RAMAT_GAN_LOG_INTERVAL_MS = 5000;
export const PARKING_SPOT_SAMPLES = 5;
export const PARKING_SPOT_SAMPLE_DELAY_MS = 800;
export const PARKING_SPOT_MAX_WAIT_MS = 6000;
export const TARGET_ACCURACY_METERS = 15;

let ramatGanIntervalId = null;
let ramatGanStopped = false;

export function RamatGanLogger(onLogEntry) {
  if (ramatGanIntervalId) {
    clearInterval(ramatGanIntervalId);
    ramatGanIntervalId = null;
  }
  ramatGanStopped = false;

  const log = async () => {
    if (ramatGanStopped) return;
    try {
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
        maximumAge: 0,
      });
      if (ramatGanStopped) return;
      const entry = {
        timestamp: new Date().toISOString(),
        accuracyMeters: loc.coords.accuracy ?? null,
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };
      if (typeof onLogEntry === 'function') onLogEntry(entry);
      if (__DEV__) console.log('[RamatGanLogger]', JSON.stringify(entry));
    } catch (e) {
      if (__DEV__ && !ramatGanStopped) console.warn('[RamatGanLogger]', e.message);
    }
  };

  log();
  ramatGanIntervalId = setInterval(log, RAMAT_GAN_LOG_INTERVAL_MS);
}

export function stopRamatGanLogger() {
  ramatGanStopped = true;
  if (ramatGanIntervalId) {
    clearInterval(ramatGanIntervalId);
    ramatGanIntervalId = null;
  }
}

export async function getBestAccuracyFix() {
  const opts = {
    accuracy: Location.Accuracy.BestForNavigation ?? Location.Accuracy.Highest,
    maximumAge: 0,
  };
  const samples = [];
  const deadline = Date.now() + PARKING_SPOT_MAX_WAIT_MS;

  for (let i = 0; i < PARKING_SPOT_SAMPLES && Date.now() < deadline; i++) {
    try {
      const loc = await Location.getCurrentPositionAsync(opts);
      const acc = loc.coords.accuracy;
      if (acc != null && acc <= TARGET_ACCURACY_METERS) return loc;
      samples.push(loc);
    } catch (_) {}
    if (i < PARKING_SPOT_SAMPLES - 1) {
      await new Promise((r) => setTimeout(r, PARKING_SPOT_SAMPLE_DELAY_MS));
    }
  }

  if (samples.length === 0) return null;
  return samples.reduce((best, loc) => {
    const a = loc.coords.accuracy ?? Infinity;
    const b = best.coords.accuracy ?? Infinity;
    return a < b ? loc : best;
  });
}

/**
 * Subscribe to live device position (e.g. while user is leaving the parking spot).
 * Returns a Promise that resolves to a subscription with remove().
 */
export function watchDevicePosition(onUpdate, options = {}) {
  const opts = {
    accuracy: Location.Accuracy.BestForNavigation ?? Location.Accuracy.High,
    timeInterval: options.timeInterval ?? 2000,
    distanceInterval: options.distanceInterval ?? 0,
    ...options,
  };
  return Location.watchPositionAsync(opts, (location) => {
    if (typeof onUpdate === 'function') {
      onUpdate({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    }
  });
}
