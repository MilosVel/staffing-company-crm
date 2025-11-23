import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';

function getOutletMemberPositionGroups(outletId: string) {
  return outletApi.getOutletMemberPositionGroups(+outletId);
}

export function useGetOutletMemberPositionGroups({
  outletId,
}: {
  outletId: string;
}) {
  return useQuery({
    queryKey: outletKeys.outletMemberPositionGroups(outletId),
    queryFn: () => getOutletMemberPositionGroups(outletId),
    enabled: !!outletId,
  });
}
