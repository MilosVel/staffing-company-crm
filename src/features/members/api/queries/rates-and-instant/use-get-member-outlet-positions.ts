import { useQuery } from '@tanstack/react-query';

import type { IGetMemberOutletPositionPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';

function getMemberOutletPositions(payload: IGetMemberOutletPositionPayload) {
  return membersApi.getMemberOutletPositions(payload);
}

export function useGetMemberOutletPositions(
  payload: IGetMemberOutletPositionPayload,
) {
  return useQuery({
    queryKey: membersKeys.memberOutletPositionsList(JSON.stringify(payload)),
    queryFn: () => getMemberOutletPositions(payload),
    enabled: !!payload.member_id && !!payload.outlet_id,
  });
}
