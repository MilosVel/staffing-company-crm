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

const autoClockoutAfterShiftSchema = z.object({
  hours: z.string({
    error: 'Hours are required',
  }),
  minutes: z.string({
    error: 'Minutes are required',
  }),
});

type AutoClockoutAfterShiftProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function AutoClockoutAfterShift({
  triggerButton,
  shiftsSettingsData,
}: AutoClockoutAfterShiftProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const autoClockOut = formatMinutesInFullTime(
    shiftsSettingsData.auto_clock_out_after_shift_in_minutes,
  );

  const autoClockoutAfterShiftForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          hours: String(autoClockOut.hours),
          minutes: String(autoClockOut.minutes),
        },
      }}
      onSubmit={({ hours, minutes }) => {
        const autoClockOutAfterShift = +hours * 60 + +minutes;

        mutate(
          {
            ...shiftsSettingsData,
            auto_clock_out_after_shift_in_minutes: autoClockOutAfterShift,
          },
          {
            onSuccess: () =>
              toast.success('Auto clock-out after shift is updated'),
          },
        );
      }}
      schema={autoClockoutAfterShiftSchema}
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
      title="Configure automatic clock-out"
      withCloseButton={false}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={autoClockoutAfterShiftForm}
      className="max-w-lg"
    />
  );
}
