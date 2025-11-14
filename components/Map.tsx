import { Text, View } from 'react-native';
import Mapbox, { Camera, LocationPuck, MapView } from '@rnmapbox/maps';

const accessToken =
  'REDACTED_MAPBOX_PUBLIC_TOKEN';

Mapbox.setAccessToken(accessToken);

export default function Map() {
  return (
    <MapView style={{ flex: 1 }} styleURL="mapbox://styles/mapbox/dark-v11">
      <Camera followUserLocation />

      <LocationPuck />
    </MapView>
  );
}
