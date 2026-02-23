/**
 * PURPOSE: Location math and display logic for parking detection.
 *
 * STEPS:
 * 1. distanceMeters – Haversine formula to compute distance between two lat/lon points.
 * 2. blueDotDisplayPosition – Returns blue dot coords (no offset; we hide blue dot when at spot).
 * 3. getDistanceFromSpot – Distance from parking spot to user (blue dot).
 * 4. getPinIsGreen – True when user is >5 m from spot (free parking).
 * 5. getDisplayState – Maps engine state + distance to UI label: Idle | Parking | Moving | Parking open.
 */

export const RADIUS_PIN_GREEN_METERS = 5;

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

/** Blue dot position (we hide it when at the spot, so no offset needed). */
export function blueDotDisplayPosition(blueDotRaw) {
  return blueDotRaw || null;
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
