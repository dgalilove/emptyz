/**
 * PURPOSE: Core parking detection state machine. IDLE ↔ CONNECTED.
 *
 * STEPS:
 * 1. simulateCarConnection – If IDLE, transition to CONNECTED.
 * 2. _transitionToConnected – Request permission → getBestAccuracyFix → save parkingSpot → start RamatGanLogger.
 * 3. resetToIdle / _transitionToIdle – Stop logger, clear parkingSpot, notify.
 * 4. getParkingSpot – Returns current spot { latitude, longitude, accuracy }.
 */

import * as Location from 'expo-location';

import {
  getBestAccuracyFix,
  RamatGanLogger,
  stopRamatGanLogger,
} from './location';

const STATES = { IDLE: 'IDLE', CONNECTED: 'CONNECTED' };

class DetectionEngine {
  constructor(options = {}) {
    this.state = STATES.IDLE;
    this.parkingSpot = null;
    this.onStateChange = options.onStateChange || (() => {});
    this.onError = options.onError || (() => {});
    this.onRamatGanLog = options.onRamatGanLog || (() => {});
  }

  getState() {
    return this.state;
  }

  resetToIdle() {
    this._transitionToIdle();
  }

  getParkingSpot() {
    return this.parkingSpot;
  }

  async simulateCarConnection() {
    if (this.state !== STATES.IDLE) return;
    await this._transitionToConnected();
  }

  setCarConnected(connected) {
    if (connected && this.state === STATES.IDLE) {
      this._transitionToConnected();
    } else if (!connected && this.state === STATES.CONNECTED) {
      this._transitionToIdle();
    }
  }

  _transitionToIdle() {
    stopRamatGanLogger();
    this.state = STATES.IDLE;
    this.parkingSpot = null;
    this.onStateChange(this.state);
  }

  async _transitionToConnected() {
    this.state = STATES.CONNECTED;
    this.onStateChange(this.state);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        this.onError(new Error('Location permission denied'));
        return;
      }

      const best = await getBestAccuracyFix();
      if (!best) {
        this.onError(new Error('Could not get a location fix'));
        return;
      }
      this.parkingSpot = {
        latitude: best.coords.latitude,
        longitude: best.coords.longitude,
        accuracy: best.coords.accuracy ?? null,
      };
      this.onStateChange(this.state);

      RamatGanLogger(this.onRamatGanLog);
    } catch (e) {
      this.onError(e);
    }
  }

  start() {}

  stop() {
    this._transitionToIdle();
  }
}

export { DetectionEngine, STATES, RamatGanLogger, stopRamatGanLogger };
