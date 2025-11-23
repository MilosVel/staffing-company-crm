import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IAssignMembersPositionToOutletPayload } from '@/api/crm/dto/outlet-dto';
import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleAssignMembersPositionToOutlet({
  payload,
  outletId,
}: {
  payload: IAssignMembersPositionToOutletPayload;
  outletId: number;
}) {
  return outletApi.assignMembersPositionToOutlet({ payload, outletId });
}

export function useAssignMembersPositionToOutlet({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.outletMemberPositionGroupBase,
      });
      toast.success('Outlet positions groups updated!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAssignMembersPositionToOutlet,
  });
}
