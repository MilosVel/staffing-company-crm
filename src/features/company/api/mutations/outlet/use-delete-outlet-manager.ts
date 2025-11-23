import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteOutletManager({
  outletId,
  managerId,
}: {
  outletId: number;
  managerId: number;
}) {
  return outletApi.deleteOutletManager({ managerId, outletId });
}

export function useDeleteOutletManager({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      toast.success('Manager unassigned from outlet!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteOutletManager,
  });
}
