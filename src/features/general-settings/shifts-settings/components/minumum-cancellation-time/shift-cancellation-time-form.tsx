import { toast } from 'sonner';
import { z } from 'zod';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { useDisclosure } from '@/hooks';
import {
  formatMinutesInFullTime,
  generateHoursOptions,
  generateMinutesOptions,
} from '@/utils/format-time';

const MINUTES_OPTIONS = generateMinutesOptions(5);
const HOURS_OPTIONS = generateHoursOptions(0);

const shiftCancellationTimeFormSchema = z.object({
  hours: z.string({
    error: 'Hours are required',
  }),
  minutes: z.string({
    error: 'Minutes are required',
  }),
});

type ShiftCancellationTimeFormProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function ShiftCancellationTimeForm({
  triggerButton,
  shiftsSettingsData,
}: ShiftCancellationTimeFormProps) {
  const { toggle, isOpen } = useDisclosure();
  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const minimumWithdrawalTime = formatMinutesInFullTime(
    shiftsSettingsData.minimum_withdrawal_time_in_minutes,
  );

  const shiftCancellationDeadlineForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          hours: String(minimumWithdrawalTime.hours),
          minutes: String(minimumWithdrawalTime.minutes),
        },
      }}
      onSubmit={({ hours, minutes }) => {
        const minimum_withdrawal_time_in_minutes = +hours * 60 + +minutes;
        mutate(
          { ...shiftsSettingsData, minimum_withdrawal_time_in_minutes },
          {
            onSuccess: () =>
              toast.success('Shift cancellation deadline updated'),
          },
        );
      }}
      schema={shiftCancellationTimeFormSchema}
      className="mt-2"
    >
      {({ control, formState: { errors, isDirty }, setValue, trigger }) => {
        const handleHoursChange = () => {
          setValue('minutes', '0');
          trigger(['hours', 'minutes']);
        };

        return (
          <>
            <div className="space-y-4">
              <Select
                error={errors.hours}
                name="hours"
                control={control}
                label="Hours"
                options={HOURS_OPTIONS}
                placeholder="Select hours"
                className="py-[11px]"
                maxMenuHeight={90}
                isClearable={false}
                onChange={handleHoursChange}
              />

              <Select
                error={errors.minutes}
                name="minutes"
                control={control}
                label="Minutes"
                options={MINUTES_OPTIONS}
                placeholder="Select minutes"
                className="py-[11px]"
                maxMenuHeight={90}
                isClearable={false}
              />
            </div>

            <div className="py-4" />

            <div className="flex gap-x-4 justify-end">
              <Button variant="outline" type="button" onClick={toggle}>
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isPending}
                disabled={isPending || !isDirty}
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
      title="Configure minimum cancellation time"
      withCloseButton={false}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={shiftCancellationDeadlineForm}
      className="max-w-lg"
    />
  );
}
