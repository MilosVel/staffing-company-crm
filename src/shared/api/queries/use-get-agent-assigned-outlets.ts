import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getAgentAssignedOutletAccounts(agentId: number) {
  return agentApi.getAgentAssignedOutletAccounts(agentId);
}

export function useGetAgentAssignedOutletAccounts({
  agentId,
}: {
  agentId: number;
}) {
  return useQuery({
    queryKey: agentsKeys.agentAssignedOutlets(agentId),
    queryFn: () => getAgentAssignedOutletAccounts(agentId),
  });
}
