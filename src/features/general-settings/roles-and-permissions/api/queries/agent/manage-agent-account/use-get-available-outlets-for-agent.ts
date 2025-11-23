import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function handleGetAvailableOutletsForAgent(agentId: number) {
  return agentApi.getAvailableOutletsForAgent(agentId);
}

export function useGetAvailableOutletsForAgent(agentId: number) {
  return useQuery({
    queryFn: () => handleGetAvailableOutletsForAgent(agentId),
    queryKey: agentsKeys.agentAvailableOutlets(agentId),
    enabled: !!agentId,
  });
}
