import { useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberDetails(memberId: string) {
  return membersApi.getMemberDetails(+memberId);
}

export function useGetMemberDetails({ memberId }: { memberId: string }) {
  return useQuery({
    queryKey: membersKeys.memberDetails(memberId),
    queryFn: () => getMemberDetails(memberId),
    enabled: !!memberId,
  });
}
