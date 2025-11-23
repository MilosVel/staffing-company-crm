import { useQuery } from '@tanstack/react-query';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';

export function useGeocoder({ address }: { address: string }) {
  const geocoding = useMapsLibrary('geocoding');
  const [geocodingService, setGeocodingService] =
    useState<google.maps.Geocoder | null>(null);

  useEffect(() => {
    if (!geocoding) return;
    setGeocodingService(new google.maps.Geocoder());

    return () => {
      setGeocodingService(null);
    };
  }, [geocoding]);

  const { isLoading: isGeocoding, data: geocodingResult } = useQuery({
    queryKey: ['geocode', address],
    queryFn: async () => {
      if (!geocodingService || !address) {
        throw new Error('Geocoding service or address not available');
      }

      const response = await geocodingService.geocode({ address });
      return response.results[0];
    },
    enabled: !!geocodingService && !!address,
  });

  return {
    isGeocoding,
    geocodingResult,
  };
}
