import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteAllOutletSpecialDate({ outletId }: { outletId: string }) {
  return outletApi.deleteAllOutletSpecialDates({
    outletId,
  });
}

export function useDeleteAllOutletSpecialDates({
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
      toast.success('All Special dates deleted!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteAllOutletSpecialDate,
  });
}
