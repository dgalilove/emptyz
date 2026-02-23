/**
 * Location math: distance (Haversine), coordinate offsets, display state and pin status.
 */

export const RADIUS_PIN_GREEN_METERS = 5;
export const BLUE_DOT_OFFSET_DEG = 0.000045; // ~5m so both pins visible when stacked

export function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/** If blue dot is same as parking spot, offset slightly for display so both pins are visible. */
export function blueDotDisplayPosition(blueDotRaw, parkingSpot) {
  if (!blueDotRaw) return null;
  if (!parkingSpot) return blueDotRaw;
  const same =
    Math.abs(blueDotRaw.latitude - parkingSpot.latitude) < 1e-6 &&
    Math.abs(blueDotRaw.longitude - parkingSpot.longitude) < 1e-6;
  if (!same) return blueDotRaw;
  return {
    latitude: blueDotRaw.latitude + BLUE_DOT_OFFSET_DEG,
    longitude: blueDotRaw.longitude,
  };
}

export function getDistanceFromSpot(parkingSpot, blueDotRaw) {
  if (!parkingSpot || parkingSpot.latitude == null || !blueDotRaw) return 0;
  return distanceMeters(
    parkingSpot.latitude,
    parkingSpot.longitude,
    blueDotRaw.latitude,
    blueDotRaw.longitude
  );
}

export function getPinIsGreen(parkingSpot, blueDotRaw) {
  return getDistanceFromSpot(parkingSpot, blueDotRaw) > RADIUS_PIN_GREEN_METERS;
}

/**
 * Display state: Idle | Parking | Moving | Parking open
 */
export function getDisplayState(engineState, hasParking, blueDotRaw, pinIsGreen) {
  if (engineState === 'IDLE') return 'Idle';
  if (!hasParking) return 'Idle';
  if (!blueDotRaw) return 'Parking';
  return pinIsGreen ? 'Parking open' : 'Moving';
}
