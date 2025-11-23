import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { companyApi } from '@/api/crm/company-api';
import type { ICreateCompanyPayload } from '@/api/crm/dto/company-dto';
import { uploadApi } from '@/api/upload/upload-api';

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3; // 3MB

export const imageValidationRules = [
  {
    check: (file: File) => !!file,
    message: 'Company logo is required',
  },
  {
    check: (file: File) => file?.size <= MAX_UPLOAD_SIZE,
    message: 'Company logo should be less than 3MB',
  },
  {
    check: (file: File) =>
      ['image/jpg', 'image/jpeg', 'image/png'].includes(file?.type),
    message: 'Invalid file type. Only JPG, JPEG, and PNG are allowed.',
  },
];

export const createCompanySchema = z.object({
  company_name: z.string().optional(),
  company_logo: z.instanceof(File).optional().nullable(),
});

async function handleCreateCompany({
  payload,
  companyLogo,
  onUploadProgress,
}: {
  payload: ICreateCompanyPayload;
  companyLogo: File;
  onUploadProgress: (progress: number) => void;
}) {
  const createdCompany = await companyApi.createCompany(payload);

  const presignedUrl = await companyApi.getCompanyLogoUploadUrl(
    createdCompany.id,
  );

  await uploadApi.uploadPhoto(presignedUrl, companyLogo, (event) => {
    const percentage = (event.loaded / (event?.total || 0)) * 100;
    onUploadProgress(percentage);
  });

  return createdCompany;
}

export function useCreateCompany() {
  return useMutation({
    mutationFn: handleCreateCompany,
  });
}
