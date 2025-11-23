import { memo } from 'react';

import type { BadgeVariant } from '@/components/ui/badge';
import { Badge } from '@/components/ui/badge';
import { PROFILE_STATUS } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';

const agentBadgeVariants: Record<string, BadgeVariant> = {
  [PROFILE_STATUS.ACTIVE]: 'outlineGreen',
  [PROFILE_STATUS.INACTIVE]: 'outlineRed',
};

type AgentStatusBadgeProps = {
  agentStatus: string;
};

function AgentStatusBadgeComponent({ agentStatus }: AgentStatusBadgeProps) {
  const badgeVariant = agentBadgeVariants[agentStatus];

  return (
    <Badge variant={badgeVariant}>
      {convertUppercaseToCapitalize(agentStatus)}
    </Badge>
  );
}

export const AgentStatusBadge = memo(AgentStatusBadgeComponent);
