import { toast } from 'sonner';
import { z } from 'zod';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { useDisclosure } from '@/hooks';
import { createWeekdayOptions } from '@/utils/create-weekdays';

const WEEKDAY_OPTIONS = createWeekdayOptions({ weeknameAsValue: true });

const payrollStartDaySchema = z.object({
  payroll_day: z.string().min(1, 'Payroll day is required'),
});

type PayrollStartDayFormProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function PayrollStartDayForm({
  triggerButton,
  shiftsSettingsData,
}: PayrollStartDayFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const payrollStartDayForm = (
    <Form
      options={{
        defaultValues: {
          payroll_day: shiftsSettingsData?.payroll_day,
        },
      }}
      onSubmit={({ payroll_day }) => {
        mutate(
          {
            ...shiftsSettingsData,
            payroll_day,
          },
          {
            onSuccess: () => toast.success('Payroll day is updated'),
          },
        );
      }}
      schema={payrollStartDaySchema}
      className="mt-2"
    >
      {({ control, formState: { errors, dirtyFields } }) => {
        const isDirty = dirtyFields?.payroll_day;

        return (
          <>
            <Select
              name="payroll_day"
              control={control}
              placeholder="Select payroll day"
              options={WEEKDAY_OPTIONS}
              label="Payroll day"
              error={errors.payroll_day}
              className="py-[9px]"
              maxMenuHeight={120}
              isClearable={false}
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
      title="Update payroll day"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={payrollStartDayForm}
      className="max-w-lg"
    />
  );
}
