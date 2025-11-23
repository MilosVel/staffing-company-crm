import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getAgentAvailableOutletAccounts(agentId: number) {
  return agentApi.getAgentAvailableOutletAccounts(agentId);
}

export function useGetAgentAvailableOutletAccounts({
  agentId,
}: {
  agentId: number;
}) {
  return useQuery({
    queryKey: agentsKeys.agentAvailableOutlets(agentId),
    queryFn: () => getAgentAvailableOutletAccounts(agentId),
  });
}
