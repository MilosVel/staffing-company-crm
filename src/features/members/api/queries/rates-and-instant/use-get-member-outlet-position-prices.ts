import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberOutletPositionsPrices(memberId: string) {
  return membersApi.getMemberOutletPositionsPrices(memberId);
}

export function useGetMemberOutletPositionsPrices(memberId: string) {
  return useQuery({
    queryKey: membersKeys.memberOutletPositionsPricesList(memberId),
    queryFn: () => getMemberOutletPositionsPrices(memberId),
    placeholderData: keepPreviousData,
  });
}
