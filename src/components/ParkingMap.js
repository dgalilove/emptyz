/**
 * Map and markers only. Zooms to red pin when parking spot is set. Does not know why pin is green.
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
  isSimulatedMode,
  onLongPress,
  setSimulatedPosition,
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
        onLongPress={isSimulatedMode ? (e) => onLongPress(e.nativeEvent.coordinate) : undefined}
      >
        {!isIdle && hasParking && (
          <Marker
            coordinate={{ latitude: parkingSpot.latitude, longitude: parkingSpot.longitude }}
            title={pinIsGreen ? 'Free parking spot' : 'Occupied parking spot'}
            pinColor={pinIsGreen ? colors.success : colors.primary}
          />
        )}
        {!isIdle && blueDotPosition && (
          <Marker
            coordinate={{ latitude: blueDotPosition.latitude, longitude: blueDotPosition.longitude }}
            title="You (long-press map to move)"
            pinColor={colors.blueDot}
            draggable
            onDragEnd={(e) => setSimulatedPosition(e.nativeEvent.coordinate)}
          />
        )}
      </MapView>
    </View>
  );
});
