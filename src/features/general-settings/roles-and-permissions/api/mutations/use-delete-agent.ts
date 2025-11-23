import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteAgent(agentId: number) {
  return agentApi.deleteAgent(agentId);
}

export function useDeleteAgent({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: agentsKeys.base,
      });
      toast.success('Agent deleted!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteAgent,
  });
}
