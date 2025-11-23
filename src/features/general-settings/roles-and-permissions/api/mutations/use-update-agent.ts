import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import { agentApi } from '@/api/agent/agent-api';
import type { IUpdateAgent } from '@/api/agent/dto/agent-dto';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

export const updateAgentSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  role_id: z.string().min(1, 'Role is required'),
  status: z.string().min(1, 'Profile status is required'),
});

function handleUpdateAgent({
  payload,
  agentId,
}: {
  payload: IUpdateAgent;
  agentId: number;
}) {
  return agentApi.updateAgent({ payload, agentId });
}

export function useUpdateAgent({
  onSuccess,
}: {
  onSuccess: (data: IUpdateAgent) => void;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess(data) {
      queryClient.invalidateQueries({
        queryKey: agentsKeys.base,
      });
      toast.success('Agent updated!');
      onSuccess(data);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleUpdateAgent,
  });
}
