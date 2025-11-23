import { useMap } from '@vis.gl/react-google-maps';
import React, { useEffect } from 'react';

type MapHandlerProps = {
  location: google.maps.places.Place | google.maps.GeocoderGeometry | null;
};

const MapHandlerComponent = ({ location }: MapHandlerProps) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !location) return;
    if (location.viewport) map.fitBounds(location.viewport);
  }, [map, location]);

  return null;
};

export const MapHandler = React.memo(MapHandlerComponent);
