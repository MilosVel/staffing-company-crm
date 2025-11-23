import { useQuery } from '@tanstack/react-query';

import type { IGetTimezoneFromCoordinatesPayload } from '@/api/external/dto/external-dto';
import { externalApi } from '@/api/external/external-api';
import { externalApiKeys } from '@/features/company/api/queries/query-keys';

function handleGetTimezoneFromCoordinates(
  data: IGetTimezoneFromCoordinatesPayload,
) {
  return externalApi.getTimezoneFromCoordinates(data);
}

export function useGetTimezoneFromCoordinates(
  data: IGetTimezoneFromCoordinatesPayload,
) {
  return useQuery({
    queryKey: externalApiKeys.timezone(`${data.latitude}${data.longitude}`),
    queryFn: () => handleGetTimezoneFromCoordinates(data),
    enabled: !!data.latitude && !!data.longitude,
  });
}
