import { useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberStatus() {
  return membersApi.getMemberStatuses();
}

export function useGetMemberStatuses() {
  return useQuery({
    queryKey: membersKeys.statuses,
    queryFn: getMemberStatus,
  });
}
