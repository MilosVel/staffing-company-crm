import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteOutletSpecialDate({
  outletId,
  specialDateToDelete,
}: {
  outletId: string;
  specialDateToDelete: string;
}) {
  return outletApi.deleteOutletSpecialDate({
    specialDateToDelete,
    outletId,
  });
}

export function useDeleteOutletSpecialDate({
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
      toast.success('Special date deleted!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteOutletSpecialDate,
  });
}
