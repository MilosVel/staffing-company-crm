import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { agentApi } from '@/api/agent/agent-api';
import type { IAssignOutletToAgentPayload } from '@/api/agent/dto/agent-dto';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleAssignOutlettoAgent(data: IAssignOutletToAgentPayload) {
  return agentApi.assignOutletToAgent(data);
}

export function useAssignOutletToAgent() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: agentsKeys.agentOutlets,
      });
      toast.success('Outlet is assigned!');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAssignOutlettoAgent,
  });
}
