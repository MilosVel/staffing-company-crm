import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { agentApi } from '@/api/agent/agent-api';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteOutletFromAgentAccount({
  outletId,
  agentId,
}: {
  outletId: number;
  agentId: number;
}) {
  return agentApi.deleteOutletFromAgentAccount({
    outletId,
    agentId,
  });
}

export function useDeleteOutletFromAgentAccount({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: agentsKeys.agentOutlets,
      });
      toast.success('Outlet deleted from agent account!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteOutletFromAgentAccount,
  });
}
