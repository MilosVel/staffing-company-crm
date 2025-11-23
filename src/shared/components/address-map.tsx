import { AdvancedMarker, Map } from '@vis.gl/react-google-maps';

import { MapHandler } from '@/shared/components/map-handler';
import { MIAMI_BOUNDS } from '@/shared/config';
import { getLocationData, getMapHandlerLocation } from '@/shared/utils';
import { useThemeData } from '@/store';
import { cn } from '@/utils/theme';

export function AddressMap({
  selectedLocation,
  mapId,
  className,
}: {
  selectedLocation:
    | google.maps.places.Place
    | google.maps.GeocoderResult
    | null;
  mapId: string;
  className?: string;
}) {
  const { theme } = useThemeData();

  const position = getLocationData(selectedLocation);
  const location = getMapHandlerLocation(selectedLocation);

  return (
    <div
      className={cn(
        'h-[275px] rounded-md overflow-hidden [transform:translateZ(0)]',
        className,
      )}
    >
      <Map
        defaultZoom={11}
        defaultCenter={MIAMI_BOUNDS}
        gestureHandling={'none'}
        disableDefaultUI
        mapId={mapId}
        scrollwheel={false}
        disableDoubleClickZoom
        keyboardShortcuts={false}
        colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
      >
        <AdvancedMarker position={position} />
      </Map>
      <MapHandler location={location} />
    </div>
  );
}
