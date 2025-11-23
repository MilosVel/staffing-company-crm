import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getAgentProfileStatus() {
  return agentApi.getAgentProfileStatus();
}

export function useGetAgentProfileStatus() {
  return useQuery({
    queryKey: agentsKeys.agentProfileStatus,
    queryFn: getAgentProfileStatus,
  });
}
