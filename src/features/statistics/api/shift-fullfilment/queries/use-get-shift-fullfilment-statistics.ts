import { useQuery } from '@tanstack/react-query';

import type { IGetShiftFulfilmentStatisticsPayload } from '@/api/crm/dto/statistics-dto';
import { statisticsApi } from '@/api/crm/statistics-api';
import { shiftStatisticsKeys } from '@/features/statistics/api/shift-fullfilment/queries/query-keys';

function getShiftFulfilmentStatistics(
  payload: IGetShiftFulfilmentStatisticsPayload,
) {
  return statisticsApi.getShiftFulfilmentStatistics(payload);
}

export function useGetShiftFulfilmentStatistics(
  payload: IGetShiftFulfilmentStatisticsPayload,
) {
  return useQuery({
    queryKey: shiftStatisticsKeys.shiftFullfilment(JSON.stringify(payload)),
    queryFn: () => getShiftFulfilmentStatistics(payload),
  });
}
