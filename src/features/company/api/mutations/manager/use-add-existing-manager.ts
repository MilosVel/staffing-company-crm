import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import type { ICreateManagerPayload } from '@/api/crm/dto/manager-dto';
import { managerApi } from '@/api/crm/manager-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

export const addExistingManagerSchema = z.object({
  full_name: z.string().min(1, 'Manager name is required'),
  contact_type: z.string().min(1, 'Manager contact type is required'),
  role_id: z.string().min(1, 'Manager role is required'),
  title: z.string().min(1, 'Manager title is required'),
  phone_number: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, {
    error: 'Phone number must be in the format (000) 000-0000',
  }),
  email: z
    .string()
    .min(1, 'Email is required')
    .check(z.trim(), z.email(), z.toLowerCase()),
  outlet_contact: z.string().optional(),
});

async function handleAddExistingManager({
  payload,
}: {
  payload: ICreateManagerPayload;
}) {
  await managerApi.createManager(payload);
}

export function useAddExistingManager({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleAddExistingManager,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });

      toast.success('Manager added to outlet!');

      onSuccess();
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}
