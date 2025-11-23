import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function handleGetAssignedOutletsForAgent(agentId: number) {
  return agentApi.getAssignedOutletsForAgent(agentId);
}

export function useGetAssignedOutletsForAgent(agentId: number) {
  return useQuery({
    queryFn: () => handleGetAssignedOutletsForAgent(agentId),
    queryKey: agentsKeys.agentAssignedOutlets(agentId),
    enabled: !!agentId,
  });
}
