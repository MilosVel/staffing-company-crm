import { useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getReasonsForBlocking() {
  return membersApi.getReasonsForBlocking();
}

export function useGetReasonsForBlocking() {
  return useQuery({
    queryKey: membersKeys.reasonsForBlocking,
    queryFn: getReasonsForBlocking,
  });
}
