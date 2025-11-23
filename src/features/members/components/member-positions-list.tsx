import { memo } from 'react';

import type { IMemberPosition } from '@/api/crm/dto/base-dto';
import { MemberPosition } from '@/features/members/components/member-position';
import { cn } from '@/utils/theme';

type MemberPositionsListProps = {
  memberPositions: IMemberPosition[];
  className?: string;
  showPositionType?: boolean;
};

function MemberPositionsListComponent({
  memberPositions,
  className,
  showPositionType,
}: MemberPositionsListProps) {
  return (
    <div className={cn('flex flex-col justify-between', className)}>
      {memberPositions.map((position) => {
        return (
          <MemberPosition
            position={position}
            key={position?.position_id}
            showPositionType={showPositionType}
            className="my-1"
          />
        );
      })}
    </div>
  );
}

export const MemberPositionsList = memo(MemberPositionsListComponent);
