import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getAgentPermissions(agentId: number) {
  return agentApi.getAgentPermissions(agentId);
}

export function useGetAgentPermissions({
  agentId,
  isEnabled,
}: {
  agentId: number;
  isEnabled: boolean;
}) {
  return useQuery({
    queryKey: agentsKeys.agentPermissions(agentId),
    queryFn: () => getAgentPermissions(agentId),
    enabled: isEnabled,
  });
}
