import { z } from 'zod';

export const shiftDurationConfigurationSchema = z
  .object({
    minimum_shift_hours: z.string(),
    minimum_shift_minutes: z.string(),
    maximum_shift_hours: z.string(),
    maximum_shift_minutes: z.string(),
  })
  .refine(
    (data) => {
      return data.minimum_shift_hours !== '';
    },
    {
      error: 'Minimum shift hours are required',
      path: ['minimum_shift_hours'],
    },
  )
  .refine(
    (data) => {
      return data.maximum_shift_hours !== '';
    },
    {
      error: 'Maximum shift hours are required',
      path: ['maximum_shift_hours'],
    },
  )
  .refine(
    (data) => {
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
