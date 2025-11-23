import { z } from 'zod';

const isNumber = (val: string): boolean => {
  if (!val || val.trim() === '') return false;
  return /^-?\d+(\.\d+)?$/.test(val.trim());
};

const decimalCheck = (val: string) => {
  if (!val) return true;
  const decimalPart = val.split('.')[1];
  return !decimalPart || decimalPart.length <= 2;
};

const isPositive = (val: string): boolean => {
  const num = parseFloat(val);
  return num > 0;
};

const isBelowMaximum = (val: string, max: number): boolean => {
  const num = parseFloat(val);
  return num <= max;
};

const transformToNumber = (val: string): number | undefined =>
  val ? Number(parseFloat(val).toFixed(2)) : undefined;

export const createRateValidator = ({
  isRequired = true,
  maxValue = 50,
}: {
  isRequired?: boolean;
  maxValue?: number;
} = {}) => {
  const base = z.string().trim();

  const refined = isRequired
    ? base
        .min(1, { message: 'This field is required' })
        .refine(isNumber, {
          message: 'Only numbers are allowed',
        })
        .refine(decimalCheck, {
          message: 'Only up to 2 decimal places are allowed',
        })
        .refine(isPositive, {
          message: 'Number must be positive',
        })
        .refine((val) => isBelowMaximum(val, maxValue), {
          message: `Number must be below or equal to ${maxValue}`,
        })
        .transform(transformToNumber)
    : base
        .refine((val) => val === '' || isNumber(val), {
          message: 'Only numbers are allowed',
        })
        .refine((val) => val === '' || decimalCheck(val), {
          message: 'Only up to 2 decimal places are allowed',
        })
        .refine((val) => val === '' || isPositive(val), {
          message: 'Number must be positive',
        })
        .refine((val) => val === '' || isBelowMaximum(val, maxValue), {
          message: `Number must be below or equal to ${maxValue}`,
        })
        .transform(transformToNumber)
        .optional();

  return refined;
};

export const createDateValidator = (
  message: string = `Valid from date is required`,
) =>
  z.union([z.coerce.date(), z.string()]).refine(
    (data) => {
      const date = data instanceof Date ? data : new Date(data);
      return !isNaN(date.getTime());
    },
    {
      message,
    },
  );

const managePositionsSchema = (isEdit: boolean) => {
  return z.object({
    hourly_rate: createRateValidator({ isRequired: !isEdit }),
    special_hourly_rate: createRateValidator({ isRequired: false }),
    hourly_charge: createRateValidator({ isRequired: !isEdit }),
    special_hourly_charge: createRateValidator({ isRequired: false }),
    hourly_rate_valid_from: createDateValidator(),
    hourly_charge_valid_from: createDateValidator(),
    special_hourly_rate_valid_from: createDateValidator(),
    special_hourly_charge_valid_from: createDateValidator(),
  });
};

export const createManagePositionsSchema = (isEdit: boolean = false) => {
  const schema = managePositionsSchema(isEdit);
  return schema.superRefine((values, ctx) => {
    const {
      hourly_rate,
      special_hourly_rate,
      hourly_charge,
      special_hourly_charge,
    } = values;
    if (
      special_hourly_rate &&
      hourly_rate &&
      special_hourly_rate <= hourly_rate
    ) {
      ctx.addIssue({
        path: ['special_hourly_rate'],
        code: 'custom',
        message: 'Special hourly rate must be greater than hourly rate',
      });
    }
    if (
      special_hourly_charge &&
      hourly_charge &&
      special_hourly_charge <= hourly_charge
    ) {
      ctx.addIssue({
        path: ['special_hourly_charge'],
        code: 'custom',
        message: 'Special hourly charge must be greater than hourly charge',
      });
    }
    if (hourly_charge && hourly_rate && hourly_charge <= hourly_rate) {
      ctx.addIssue({
        path: ['hourly_charge'],
        code: 'custom',
        message: 'Hourly charge must be greater than hourly rate',
      });
    }
    if (
      special_hourly_charge &&
      special_hourly_rate &&
      special_hourly_charge <= special_hourly_rate
    ) {
      ctx.addIssue({
        path: ['special_hourly_charge'],
        code: 'custom',
        message:
          'Special hourly charge must be greater than special hourly rate',
      });
    }
  });
};
