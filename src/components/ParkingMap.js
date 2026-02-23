/**
 * PURPOSE: Renders the map with parking spot pin and user (blue dot) marker.
 *
 * STEPS:
 * 1. On parking spot set – Zoom map to spot with ~300 m radius.
 * 2. On idle – Reset zoom flag so next connect re-zooms.
 * 3. Red/green pin – Parking spot marker; color from parent (occupied vs free).
 * 4. Blue dot – User position; only shown when pinIsGreen (user left the spot).
 */

import React, { useRef, useEffect } from 'react';
import { View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { DEFAULT_REGION, RADIUS_300M_DELTA_LAT, RADIUS_300M_DELTA_LON } from '../constants/mapConstants';
import { layout, colors } from '../SaaS';

export const ParkingMap = React.memo(function ParkingMap({
  parkingSpot,
  blueDotPosition,
  pinIsGreen,
  isIdle,
}) {
  const mapRef = useRef(null);
  const hasFittedMap = useRef(false);

  useEffect(() => {
    if (!mapRef.current || !parkingSpot || hasFittedMap.current) return;
    hasFittedMap.current = true;
    mapRef.current.animateToRegion(
      {
        latitude: parkingSpot.latitude,
        longitude: parkingSpot.longitude,
        latitudeDelta: RADIUS_300M_DELTA_LAT,
        longitudeDelta: RADIUS_300M_DELTA_LON,
      },
      400
    );
  }, [parkingSpot?.latitude, parkingSpot?.longitude]);

  useEffect(() => {
    if (isIdle) hasFittedMap.current = false;
  }, [isIdle]);

  const hasParking = parkingSpot?.latitude != null && parkingSpot?.longitude != null;

  return (
    <View style={{ height: layout.mapHeight, width: '100%' }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1, width: '100%' }}
        initialRegion={DEFAULT_REGION}
        showsUserLocation={false}
        showsMyLocationButton
        scrollEnabled
        zoomEnabled
        pitchEnabled={false}
      >
        {!isIdle && hasParking && (
          <Marker
            coordinate={{ latitude: parkingSpot.latitude, longitude: parkingSpot.longitude }}
            title={pinIsGreen ? 'Free parking spot' : 'Occupied parking spot'}
            pinColor={pinIsGreen ? colors.success : colors.primary}
          />
        )}
        {!isIdle && blueDotPosition && pinIsGreen && (
          <Marker
            coordinate={{ latitude: blueDotPosition.latitude, longitude: blueDotPosition.longitude }}
            title="You"
            pinColor={colors.blueDot}
          />
        )}
      </MapView>
    </View>
  );
});
