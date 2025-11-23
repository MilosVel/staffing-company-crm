import { useQuery } from '@tanstack/react-query';

import { clientApi } from '@/api/crm/client-api';
import { notificationsQueryKeys } from '@/features/notifications/api/queries/notifications-query-keys';
import { NOTIFICATIONS_REFETCH_INTERVAL } from '@/shared/constants';

function getPendingRequests(requestType: string) {
  return clientApi.getPendingRequests(requestType);
}

export function useGetPendingRequests({
  requestType,
}: {
  requestType: string;
}) {
  return useQuery({
    queryKey: notificationsQueryKeys.pendingRequests(requestType),
    queryFn: () => getPendingRequests(requestType),
    enabled: !!requestType,
    refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL,
  });
}
