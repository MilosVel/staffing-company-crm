import { Percent } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { useDisclosure } from '@/hooks';

const standardInstantFeeSchema = z.object({
  standard_instant_fee: z
    .string()
    .trim()
    .refine((val) => val !== '', {
      error: 'Standard instant fee is required',
    })
    .refine((val) => !isNaN(Number(val)) && /^\d+$/.test(val), {
      error: 'Only whole numbers are allowed',
    })
    .refine((val) => Number(val) >= 0 && Number(val) <= 100, {
      error: 'Percentage must be between 0 and 100',
    })
    .transform((val) => Number(val)),
});

type StandardInstantFeeProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function StandardInstantFee({
  triggerButton,
  shiftsSettingsData,
}: StandardInstantFeeProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const standardInstantFeeForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          standard_instant_fee: String(
            shiftsSettingsData.standard_instant_fee_percent,
          ),
        },
      }}
      onSubmit={({ standard_instant_fee }) => {
        mutate(
          {
            ...shiftsSettingsData,
            standard_instant_fee_percent: +standard_instant_fee,
          },
          {
            onSuccess: () => toast.success('Standard instant fee is updated'),
          },
        );
      }}
      schema={standardInstantFeeSchema}
      className="mt-2"
    >
      {({ register, formState: { errors, isDirty } }) => {
        return (
          <>
            <Input
              id="standard_instant_fee"
              label="Standard instant fee"
              type="text"
              registration={register('standard_instant_fee')}
              placeholder="Enter standard instant fee"
              className="h-auto py-[12px]"
              endIcon={<Percent strokeWidth={1.5} className="size-4" />}
              error={errors.standard_instant_fee}
            />
            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                disabled={isPending}
                type="button"
                onClick={toggle}
              >
                Cancel
              </Button>
              <Button
                isLoading={isPending}
                disabled={isPending || !isDirty}
                type="submit"
              >
                Confirm
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );
  return (
    <CommonDialog
      title="Update standard instant fee"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={standardInstantFeeForm}
    />
  );
}
