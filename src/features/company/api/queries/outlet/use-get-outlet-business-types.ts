import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { companyKeys } from '@/features/company/api/queries/query-keys';

function getOutletBusinessTypes() {
  return outletApi.getOutletBusinessTypes();
}

export function useGetOutletBusinessTypes() {
  return useQuery({
    queryKey: companyKeys.businessTypes,
    queryFn: getOutletBusinessTypes,
  });
}
