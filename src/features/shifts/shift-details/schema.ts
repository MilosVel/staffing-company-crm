import { z } from 'zod';

import { createRateValidator } from '@/utils/validators';

export const reasonSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

export const specialRateFormSchema = z.object({
  specialRate: createRateValidator().nonoptional(),
});

export const specialChargeFormSchema = z.object({
  specialCharge: createRateValidator().nonoptional(),
});

export const invoiceRoundupSchema = z
  .object({
    doNotRoundupForInvoice: z.boolean(),
    invoiceRoundupReason: z.string().optional(),
  })
  .refine(
    (data) => {
      if (
        data.doNotRoundupForInvoice &&
        (!data.invoiceRoundupReason || data.invoiceRoundupReason.trim() === '')
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Please enter a reason',
      path: ['invoiceRoundupReason'],
    },
  );

export const payrollRoundupSchema = z
  .object({
    doNotRoundupForPayroll: z.boolean(),
    payrollRoundupReason: z.string().optional(),
  })
  .refine(
    (data) => {
      if (
        data.doNotRoundupForPayroll &&
        (!data.payrollRoundupReason || data.payrollRoundupReason.trim() === '')
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Please enter a reason',
      path: ['payrollRoundupReason'],
    },
  );

export const noRateSettingsSchema = z
  .object({
    noRate: z.boolean(),
    noRateReason: z.string().optional(),
  })
  .refine(
    (data) => {
      if (
        data.noRate &&
        (!data.noRateReason || data.noRateReason.trim() === '')
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Reason is required when "No rate" is enabled',
      path: ['noRateReason'],
    },
  );

export const noChargeSettingsSchema = z
  .object({
    noCharge: z.boolean(),
    noChargeReason: z.string().optional(),
  })
  .refine(
    (data) => {
      if (
        data.noCharge &&
        (!data.noChargeReason || data.noChargeReason.trim() === '')
      ) {
        return false;
      }
      return true;
    },
    {
      message: 'Reason is required when "No charge" is enabled',
      path: ['noChargeReason'],
    },
  );

export type InvoiceRoundupForm = z.infer<typeof invoiceRoundupSchema>;
export type PayrollRoundupForm = z.infer<typeof payrollRoundupSchema>;
export type NoRateSettingsForm = z.infer<typeof noRateSettingsSchema>;
export type NoChargeSettingsForm = z.infer<typeof noChargeSettingsSchema>;
export type SpecialRateFormData = z.infer<typeof specialRateFormSchema>;
export type SpecialChargeFormData = z.infer<typeof specialChargeFormSchema>;
