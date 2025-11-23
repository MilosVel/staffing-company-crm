import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function getAgentsList(filters: GlobalFilters) {
  return agentApi.getAgentsList(filters);
}

export function useGetAgentsList({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: agentsKeys.agentsList(JSON.stringify(filters)),
    queryFn: () => getAgentsList(filters),
    placeholderData: keepPreviousData,
  });
}
