import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

import { membersApi } from '@/api/members/members-api';
import { appRoutes } from '@/app/config/app-routes';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteMember(memberId: number) {
  return membersApi.deleteMember(memberId);
}

export function useDeleteMember({ onSuccess }: { onSuccess: VoidFunction }) {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      toast.success(`Member has been deleted!`);

      onSuccess();
      navigate(appRoutes.main.members.list);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteMember,
  });
}
