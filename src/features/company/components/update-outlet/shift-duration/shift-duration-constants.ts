import { z } from 'zod';

import {
  generateHoursOptions,
  generateMinutesOptions,
} from '@/utils/format-time';

export const MINUTES_OPTIONS = generateMinutesOptions();
export const HOURS_OPTIONS = generateHoursOptions();

export const updateOutletShiftDurationSchema = z
  .object({
    use_default_values_minimum_duration: z.boolean(),
    use_default_values_maximum_duration: z.boolean(),
    minimum_shift_hours: z.string(),
    minimum_shift_minutes: z.string(),
    maximum_shift_hours: z.string(),
    maximum_shift_minutes: z.string(),
  })
  .refine(
    (data) => {
      if (data.use_default_values_minimum_duration) return true;
      return data.minimum_shift_hours !== '';
    },
    {
      error: 'Minimum shift hours are required when not using default values',
      path: ['minimum_shift_hours'],
    },
  )
  .refine(
    (data) => {
      if (data.use_default_values_maximum_duration) return true;
      return data.maximum_shift_hours !== '';
    },
    {
      error: 'Maximum shift hours are required when not using default values',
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
      error:
        'Maximum shift duration must be greater than minimum shift duration',
      path: ['maximum_shift_hours'],
    },
  );

export type ShiftDurationFormValues = z.infer<
  typeof updateOutletShiftDurationSchema
>;
