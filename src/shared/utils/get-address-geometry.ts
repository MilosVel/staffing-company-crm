export function getAddressGeometry(
  location: google.maps.LatLng | null | undefined,
) {
  if (!location) {
    return {
      lat: 0,
      lng: 0,
    };
  }
  return {
    lat: location.lat(),
    lng: location.lng(),
  };
}
