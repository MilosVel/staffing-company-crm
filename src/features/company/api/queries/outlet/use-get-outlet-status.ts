import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { companyKeys } from '@/features/company/api/queries/query-keys';

function getOutletStatus() {
  return outletApi.getOutletStatus();
}

export function useGetOutletStatus() {
  return useQuery({
    queryKey: companyKeys.outletStatus,
    queryFn: getOutletStatus,
  });
}
