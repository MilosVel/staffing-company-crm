import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleAddOutletSpecialDates({
  outletId,
  addSpecialDatesPayload,
}: {
  outletId: string;
  addSpecialDatesPayload: string[];
}) {
  return outletApi.addOutletSpecialDates({
    outletId,
    addSpecialDatesPayload,
  });
}

export function useAddOutletSpecialDates() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      toast.success('Special dates added!');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAddOutletSpecialDates,
  });
}
