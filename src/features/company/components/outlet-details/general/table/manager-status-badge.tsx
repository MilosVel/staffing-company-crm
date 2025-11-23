import { memo } from 'react';

import { Badge, type BadgeVariant } from '@/components/ui/badge';
import { PROFILE_STATUS } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

type ManagerStatusBadgeProps = {
  managerStatus: string;
  className?: string;
};

const managerBadgeVariants: Record<string, BadgeVariant> = {
  [PROFILE_STATUS.ACTIVE]: 'outlineGreen',
  [PROFILE_STATUS.INACTIVE]: 'outlineInfo',
};

function ManagerStatusBadgeComponent({
  managerStatus,
  className,
}: ManagerStatusBadgeProps) {
  const badgeVariant = managerBadgeVariants[managerStatus];

  return (
    <Badge variant={badgeVariant} className={cn('text-center', className)}>
      {convertUppercaseToCapitalize(managerStatus)}
    </Badge>
  );
}

export const ManagerStatusBadge = memo(ManagerStatusBadgeComponent);
