import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IUpdateManagerPayload } from '@/api/crm/dto/manager-dto';
import { managerApi } from '@/api/crm/manager-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

export const updateManagerSchema = z.object({
  full_name: z.string().min(1, 'Manager name is required'),
  title: z.string().min(1, 'Manager title is required'),
  status: z.string().min(1, 'Manager status is required'),
  manager_phone_number: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, {
    error: 'Phone number must be in the format (000) 000-0000',
  }),
});

function handleUpdateManager({
  payload,
  managerId,
}: {
  payload: IUpdateManagerPayload;
  managerId: number;
}) {
  return managerApi.updateManager({ payload, managerId });
}

export function useUpdateManager({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      toast.success('Manager updated!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleUpdateManager,
  });
}
