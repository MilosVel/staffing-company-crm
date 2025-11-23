import { MIAMI_BOUNDS } from '@/shared/config';
import { getAddressGeometry } from '@/shared/utils';

export const getLocationData = (
  selectedLocation:
    | google.maps.places.Place
    | google.maps.GeocoderResult
    | null,
) => {
  if (!selectedLocation) {
    return { lat: MIAMI_BOUNDS.lat, lng: MIAMI_BOUNDS.lng };
  }

  if (
    typeof google !== 'undefined' &&
    google.maps?.places?.Place &&
    selectedLocation instanceof google.maps.places.Place
  ) {
    const { lat, lng } = getAddressGeometry(selectedLocation?.location);
    return {
      lat: lat || MIAMI_BOUNDS.lat,
      lng: lng || MIAMI_BOUNDS.lng,
    };
  } else {
    const geocoderResult = selectedLocation as google.maps.GeocoderResult;
    const { lat, lng } = getAddressGeometry(geocoderResult.geometry?.location);
    return {
      lat: lat || MIAMI_BOUNDS.lat,
      lng: lng || MIAMI_BOUNDS.lng,
    };
  }
};

export const getMapHandlerLocation = (
  selectedLocation:
    | google.maps.places.Place
    | google.maps.GeocoderResult
    | null,
) => {
  if (!selectedLocation) return null;

  if (
    typeof google !== 'undefined' &&
    google.maps?.places?.Place &&
    selectedLocation instanceof google.maps.places.Place
  ) {
    return selectedLocation;
  } else {
    const geocoderResult = selectedLocation as google.maps.GeocoderResult;
    return geocoderResult.geometry || null;
  }
};
