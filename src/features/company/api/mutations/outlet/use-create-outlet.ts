import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import type { ICreateOutletPayload } from '@/api/crm/dto/outlet-dto';
import { outletApi } from '@/api/crm/outlet-api';
import { appRoutes } from '@/app/config/app-routes';
import {
  createCompanySchema,
  imageValidationRules,
} from '@/features/company/api/mutations/company/use-create-company';
import { companyKeys } from '@/features/company/api/queries/query-keys';
import { BREAK_TYPE } from '@/shared/constants';

const createOutletSchema = z.object({
  outlet_name: z.string().min(1, 'Outlet name is required'),
  type: z.string().min(1, 'Business type is required'),
  status: z.string().min(1, 'Outlet status is required'),
  week_start_day: z.string().min(1, 'Weekday start day is required'),
  company_id: z.string().optional(),
  address: z.string().min(1, 'Address is required'),
  phone_number: z
    .string()
    .regex(
      /^\(\d{3}\) \d{3}-\d{4}$/,
      'Phone number must be in the format (000) 000-0000',
    ),
  email: z.string().min(1, 'Email is required').trim().email().toLowerCase(),
  radius: z
    .string()
    .trim()
    .refine((val) => val !== '', 'Geofence radius is required')
    .refine(
      (val) => !isNaN(Number(val)) && /^\d+$/.test(val),
      'Only whole numbers are allowed',
    )
    .transform((val) => Number(parseInt(val, 10))),
  break_type: z.string().min(1, 'Break type is required'),
  break_duration_in_minutes: z.string().optional(),
  hours: z.string().optional(),
  minutes: z.string().optional(),
  use_default_values_minimum_duration: z.boolean(),
  use_default_values_maximum_duration: z.boolean(),
  minimum_shift_hours: z.string(),
  minimum_shift_minutes: z.string(),
  maximum_shift_hours: z.string(),
  maximum_shift_minutes: z.string(),
  invoice_day: z.string().min(1, 'Invoice day is required'),
});

export const createCompanyWithOutletSchema = z
  .object({
    create_new_company: z.boolean().optional(),
  })
  .extend(createCompanySchema.shape)
  .extend(createOutletSchema.shape)
  .refine(
    (data) => {
      if (data.use_default_values_minimum_duration) return true;

      return data.minimum_shift_hours !== '';
    },
    {
      message: 'Minimum shift hours are required when not using default values',
      path: ['minimum_shift_hours'],
    },
  )
  .refine(
    (data) => {
      if (data.use_default_values_maximum_duration) return true;
      return data.maximum_shift_hours !== '';
    },
    {
      message: 'Maximum shift hours are required when not using default values',
      path: ['maximum_shift_hours'],
    },
  )
  .refine(
    (data) => {
      if (
        data.use_default_values_minimum_duration &&
        data.use_default_values_maximum_duration
      )
        return true;
      if (data.minimum_shift_hours === '' || data.maximum_shift_hours === '')
        return true;

      const minTotal =
        parseInt(data.minimum_shift_hours) * 60 +
        parseInt(data.minimum_shift_minutes);
      const maxTotal =
        parseInt(data.maximum_shift_hours) * 60 +
        parseInt(data.maximum_shift_minutes);

      return minTotal < maxTotal;
    },
    {
      message:
        'Maximum shift duration must be greater than minimum shift duration',
      path: ['maximum_shift_hours'],
    },
  )
  .refine(
    (data) => {
      if (data.break_type === BREAK_TYPE.FIXED) {
        return (
          !!data.break_duration_in_minutes &&
          data.break_duration_in_minutes !== ''
        );
      }
      return true;
    },
    {
      path: ['break_duration_in_minutes'],
      message: 'Break duration is required',
    },
  )
  .refine(
    (data) => {
      if (data.break_type === BREAK_TYPE.FIXED) {
        return (
          !!data.hours &&
          data.hours !== '' &&
          !!data.minutes &&
          data.minutes !== ''
        );
      }
      return true;
    },
    {
      path: ['hours'],
      message: 'Time after which break is valid is required',
    },
  )
  .refine(
    (data) => {
      if (!data.create_new_company) return true;
      return data.company_name !== '';
    },
    {
      message: 'Company name is required',
      path: ['company_name'],
    },
  )
  .refine(
    (data) => {
      if (!data.create_new_company) return true;
      return imageValidationRules[0].check(data.company_logo as File);
    },
    {
      message: imageValidationRules[0].message,
      path: ['company_logo'],
    },
  )
  .refine(
    (data) => {
      if (!data.create_new_company) return true;
      return imageValidationRules[1].check(data.company_logo as File);
    },
    {
      message: imageValidationRules[1].message,
      path: ['company_logo'],
    },
  )
  .refine(
    (data) => {
      if (!data.create_new_company) return true;
      return imageValidationRules[2].check(data.company_logo as File);
    },
    {
      message: imageValidationRules[2].message,
      path: ['company_logo'],
    },
  )
  .refine(
    (data) => {
      if (data.create_new_company) return true;
      return !!data.company_id;
    },
    {
      message: 'Company is required',
      path: ['company_id'],
    },
  );

function handleCreateOultet(data: ICreateOutletPayload): Promise<IOutlet> {
  return outletApi.createOutlet(data);
}

export function useCreateOutlet({ onSuccess }: { onSuccess: VoidFunction }) {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleCreateOultet,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: companyKeys.base,
      });
      onSuccess();
      toast.success('Outlet is created!');
      navigate(appRoutes.main.company.details(data.id));
    },
  });
}
