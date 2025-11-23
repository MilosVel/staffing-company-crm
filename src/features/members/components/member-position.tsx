import { memo } from 'react';

import type { IMemberPosition } from '@/api/crm/dto/base-dto';
import { cn } from '@/utils/theme';

type MemberPositionPorps = {
  position: IMemberPosition;
  showPositionType?: boolean;
  className?: string;
};

function MemberPositionComponent({
  position,
  showPositionType = false,
  className,
}: MemberPositionPorps) {
  return (
    <div className={cn('text-md ', className)}>
      <div
        className={cn('text-success', {
          'text-blue-500': !position?.is_primary,
        })}
      >
        {position?.position?.name}
      </div>
      {showPositionType && (
        <span className="text-xs text-card-foreground">
          ({position?.is_primary ? 'primary' : 'secondary'})
        </span>
      )}
    </div>
  );
}

export const MemberPosition = memo(MemberPositionComponent);
