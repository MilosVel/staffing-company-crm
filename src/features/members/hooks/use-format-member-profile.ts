import { useMemo } from 'react';

import type { IMember, IMemberPosition } from '@/api/crm/dto/base-dto';
import { MEMBER_STATUS } from '@/shared/constants';
import { isUnderAge } from '@/utils/common';

export function useFormatMemberProfile({
  memberDetails,
}: {
  memberDetails: IMember | undefined;
}) {
  const isMemberBlocked = memberDetails?.status === MEMBER_STATUS.BLOCKED;
  const canVerifyMember = memberDetails?.status === MEMBER_STATUS.UNVERIFIED;
  const canDeleteMember =
    canVerifyMember ||
    memberDetails?.status === MEMBER_STATUS.INCOMPLETE_PROFILE;
  const isMemberUnderAge = isUnderAge(memberDetails?.birth_date || '');

  const memberFullName = `${memberDetails?.first_name} ${memberDetails?.middle_name || ''} ${memberDetails?.last_name}`;

  const primaryPosition = memberDetails?.positions?.find(
    (position) => position?.is_primary,
  )?.position;

  const secondaryPositions = useMemo(() => {
    return memberDetails?.positions?.reduce<{
      names: string[];
      positions: IMemberPosition[];
    }>(
      (acc, position) => {
        if (!position?.is_primary) {
          acc.names.push(position?.position?.name || '');
          acc.positions.push(position);
        }
        return acc;
      },
      { names: [], positions: [] },
    );
  }, [memberDetails?.positions]);

  return {
    isMemberBlocked,
    canVerifyMember,
    canDeleteMember,
    isMemberUnderAge,
    memberFullName,
    primaryPosition,
    secondaryPositions,
  };
}
