import { useQuery } from '@tanstack/react-query';

import { agentApi } from '@/api/agent/agent-api';
import { authKeys } from '@/features/auth/api/queries/auth-keys';
import { useAuthData } from '@/store';

function getCurrentAgent() {
  return agentApi.getCurrentAgent();
}

export function useGetCurrentAgent() {
  const { agentId } = useAuthData();

  return useQuery({
    queryKey: authKeys.currentAgent(agentId as number),
    queryFn: getCurrentAgent,
    enabled: !!agentId,
  });
}
