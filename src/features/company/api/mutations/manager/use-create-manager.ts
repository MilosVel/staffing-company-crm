import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import type { ICreateManagerPayload } from '@/api/crm/dto/manager-dto';
import { managerApi } from '@/api/crm/manager-api';
import { outletApi } from '@/api/crm/outlet-api';
import { uploadApi } from '@/api/upload/upload-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB

export const createManagerSchema = z.object({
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
  manager_photo: z
    .custom<File>((val) => val instanceof File, 'Manager photo is required')
    .refine((file) => {
      return (file?.size || 0) <= MAX_UPLOAD_SIZE;
    }, 'Manager photo must be less than 3MB')
    .refine((file) => {
      return ['image/jpg', 'image/jpeg', 'image/png'].includes(
        file?.type as string,
      );
    }, 'Invalid file type. Only JPG, JPEG, and PNG are allowed.'),
});

async function handleCreateManager({
  payload,
  managerPhoto,
  onUploadProgress,
}: {
  payload: ICreateManagerPayload;
  managerPhoto: File;
  onUploadProgress: (progress: number) => void;
}) {
  const response = await managerApi.createManager(payload);
  const presignedUrl = await outletApi.getManagerPhotoUploadUrl(
    response.manager.id,
  );

  await uploadApi.uploadPhoto(presignedUrl, managerPhoto, (event) => {
    const percentage = (event.loaded / (event?.total || 0)) * 100;
    onUploadProgress(percentage);
  });
}

export function useCreateManager({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleCreateManager,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });

      toast.success('Manager created!');

      onSuccess();
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}
