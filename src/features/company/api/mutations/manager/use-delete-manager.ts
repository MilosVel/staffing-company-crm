import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { managerApi } from '@/api/crm/manager-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteManager(agentId: number) {
  return managerApi.deleteManager(agentId);
}

export function useDeleteManager({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      toast.success('Manager deleted!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteManager,
  });
}
