import { memo } from 'react';

import { Badge, type BadgeVariant } from '@/components/ui/badge';
import { MEMBER_STATUS } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';

const memberBadgeVariants: Record<string, BadgeVariant> = {
  [MEMBER_STATUS.VERIFIED]: 'outlineGreen',
  [MEMBER_STATUS.UNVERIFIED]: 'outlineInfo',
  [MEMBER_STATUS.INCOMPLETE_PROFILE]: 'outlineWarning',
  [MEMBER_STATUS.BLOCKED]: 'outlineRed',
};

type MemberStatusBadgeProps = {
  memberStatus: string;
};

function MemberStatusBadgeComponent({ memberStatus }: MemberStatusBadgeProps) {
  const badgeVariant = memberBadgeVariants[memberStatus];

  return (
    <Badge variant={badgeVariant} className="text-center">
      {convertUppercaseToCapitalize(memberStatus || '')}
    </Badge>
  );
}

export const MemberStatusBadge = memo(MemberStatusBadgeComponent);
