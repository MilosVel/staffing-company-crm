import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IDeleteOutletPositionPayload } from '@/api/crm/dto/outlet-dto';
import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteOutletPosition(data: {
  outletId: number;
  payload: IDeleteOutletPositionPayload;
}) {
  return outletApi.deleteOutletPosition({
    outletId: data.outletId,
    payload: data.payload,
  });
}

export function useDeleteOutletPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      queryClient.refetchQueries({
        queryKey: outletKeys.outletMemberPositionGroupBase,
      });
      toast.success('Position removed!');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteOutletPosition,
  });
}
