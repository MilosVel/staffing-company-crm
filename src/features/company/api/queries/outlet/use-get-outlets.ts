import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { companyKeys } from '@/features/company/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function getOutletList(filters: GlobalFilters) {
  return outletApi.getOutletList(filters);
}

export function useGetOutletList({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: companyKeys.outletList(JSON.stringify(filters)),
    queryFn: () => getOutletList(filters),
    placeholderData: keepPreviousData,
  });
}
