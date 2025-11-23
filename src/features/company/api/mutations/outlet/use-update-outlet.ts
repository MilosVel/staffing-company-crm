import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IUpdateOutletPayload } from '@/api/crm/dto/outlet-dto';
import { outletApi } from '@/api/crm/outlet-api';
import {
  companyKeys,
  outletKeys,
} from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

export const updateOutletSchema = z.object({
  name: z.string().min(1, 'Outlet name is required'),
  type: z.string().min(1, 'Business type is required'),
  status: z.string().min(1, 'Outlet status is required'),
  address: z.string().min(1, 'Address is required'),
  phone_number: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, {
    error: 'Phone number must be in the format (000) 000-0000',
  }),
  email: z
    .string()
    .min(1, 'Email is required')
    .check(z.trim(), z.email(), z.toLowerCase()),
});

function handleUpdateOutlet({
  payload,
  outletId,
}: {
  payload: Partial<IUpdateOutletPayload>;
  outletId: number;
}) {
  return outletApi.updateOutlet({ payload, outletId });
}

export function useUpdateOutlet({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      queryClient.invalidateQueries({
        queryKey: companyKeys.base,
      });
      toast.success('Outlet updated!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleUpdateOutlet,
  });
}
