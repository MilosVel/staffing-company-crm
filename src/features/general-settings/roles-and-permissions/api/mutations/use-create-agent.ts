import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import { agentApi } from '@/api/agent/agent-api';
import type { ICreateAgent } from '@/api/agent/dto/agent-dto';
import { agentsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

export const createAgentSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  email: z
    .string()
    .min(1, 'Email is required')
    .check(z.trim(), z.email(), z.toLowerCase()),
  role_id: z.string().min(1, 'Role is required'),
  status: z.string().min(1, 'Profile status is required'),
});

function handleCreateAgent(data: ICreateAgent) {
  return agentApi.createAgent(data);
}

export function useCreateAgent({
  onSuccess,
}: {
  onSuccess: (data: ICreateAgent) => void;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess(data) {
      queryClient.invalidateQueries({
        queryKey: agentsKeys.base,
      });
      toast.success('Agent created!');
      onSuccess(data);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleCreateAgent,
  });
}
