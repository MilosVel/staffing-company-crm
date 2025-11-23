import { memo } from 'react';

import type { IMember } from '@/api/crm/dto/base-dto';
import { Avatar } from '@/components/ui/avatar';
import { MemberPositionsList } from '@/features/members/components/member-positions-list';
import { MemberStatusBadge } from '@/shared/components/member-status-badge';

type MemberGeneralInfoProps = {
  memberDetails: IMember;
};

function MemberGeneralInfoComponent({ memberDetails }: MemberGeneralInfoProps) {
  return (
    <div className="flex gap-x-8">
      <Avatar photo={memberDetails?.photo_url || ''} className="size-40" />

      <div className="flex flex-col items-center gap-y-2">
        <MemberStatusBadge memberStatus={memberDetails?.status} />

        <h2 className="font-semibold font-lexend">
          {memberDetails?.first_name} {memberDetails?.middle_name}{' '}
          {memberDetails?.last_name}
        </h2>
        <MemberPositionsList
          memberPositions={memberDetails?.positions}
          className="flex-row gap-x-3 flex-wrap"
          showPositionType
        />
      </div>
    </div>
  );
}

export const MemberGeneralInfo = memo(MemberGeneralInfoComponent);
