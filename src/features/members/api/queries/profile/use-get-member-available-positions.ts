import { useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberAvailablePositions(memberId: number) {
  return membersApi.getMemberAvailablePositions(memberId);
}

export function useGetMemberAvailablePositions({
  memberId,
}: {
  memberId: number;
}) {
  return useQuery({
    queryKey: membersKeys.memberAvailablePositions(String(memberId)),
    queryFn: () => getMemberAvailablePositions(memberId),
    enabled: !!memberId,
  });
}
