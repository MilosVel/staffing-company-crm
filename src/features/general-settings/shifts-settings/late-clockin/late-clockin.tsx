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

const MINUTES_OPTIONS = generateMinutesOptions(5, true);
const HOURS_OPTIONS = generateHoursOptions(0, 4);

const lateClockInSchema = z
  .object({
    hours: z.string({
      error: 'Hours are required',
    }),
    minutes: z.string({
      error: 'Minutes are required',
    }),
  })
  .refine(
    (data) => {
      const totalMinutes = Number(data.hours) * 60 + Number(data.minutes);
      return totalMinutes <= 240;
    },
    {
      message: 'Late clock-in cannot be longer than 240 minutes',
      path: ['hours'],
    },
  );

type LateClockInProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function LateClockIn({
  triggerButton,
  shiftsSettingsData,
}: LateClockInProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const lateClockIn = formatMinutesInFullTime(
    shiftsSettingsData.late_clock_in_enabled_in_minutes,
  );

  const lateClockInForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          hours: String(lateClockIn.hours),
          minutes: String(lateClockIn.minutes),
        },
      }}
      onSubmit={({ hours, minutes }) => {
        const lateClockIn = +hours * 60 + +minutes;
        mutate(
          {
            ...shiftsSettingsData,
            late_clock_in_enabled_in_minutes: lateClockIn,
          },
          {
            onSuccess: () => toast.success('Late clock-in updated'),
          },
        );
      }}
      schema={lateClockInSchema}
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
      title="Configure late clock-in"
      withCloseButton={false}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={lateClockInForm}
      className="max-w-lg"
    />
  );
}
