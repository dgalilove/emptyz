/**
 * Map display constants (used by App.js and for one-time pinpoint).
 */

export const DEFAULT_REGION = {
  latitude: 32.0825,
  longitude: 34.8106,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

// ~300 m radius view (location centered, one-time when location turns on)
export const RADIUS_300M_DELTA_LAT = 0.0055;
export const RADIUS_300M_DELTA_LON = 0.0065;
