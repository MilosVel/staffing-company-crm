import { useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberOutlets(member_id: string) {
  return membersApi.getMemberOutlets(member_id);
}

export function useGetMemberOutlets(member_id: string) {
  return useQuery({
    queryKey: membersKeys.memberOutletsList(member_id),
    queryFn: () => getMemberOutlets(member_id),
    enabled: !!member_id,
  });
}
