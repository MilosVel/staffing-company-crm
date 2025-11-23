import { toast } from 'sonner';
import { z } from 'zod';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { useDisclosure } from '@/hooks';
import { generateMinutesOptions } from '@/utils/format-time';

const clockInEnabledBeforeShiftSchema = z.object({
  early_clock_in_enabled_in_minutes: z.string({
    error: 'Early clock-in time is required',
  }),
});

const MINUTES_OPTIONS = generateMinutesOptions(10, true);

type ClockInEnabledBeforeShiftProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function ClockInEnabledBeforeShift({
  triggerButton,
  shiftsSettingsData,
}: ClockInEnabledBeforeShiftProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const clockInEnabledBeforeShiftForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          early_clock_in_enabled_in_minutes: String(
            shiftsSettingsData.early_clock_in_enabled_in_minutes,
          ),
        },
      }}
      onSubmit={({ early_clock_in_enabled_in_minutes }) => {
        mutate(
          {
            ...shiftsSettingsData,
            early_clock_in_enabled_in_minutes:
              +early_clock_in_enabled_in_minutes,
          },
          {
            onSuccess: () => toast.success('Early clock-in time is updated'),
          },
        );
      }}
      schema={clockInEnabledBeforeShiftSchema}
      className="mt-2"
    >
      {({ control, formState: { errors, isDirty } }) => {
        return (
          <>
            <Select
              error={errors.early_clock_in_enabled_in_minutes}
              name="early_clock_in_enabled_in_minutes"
              control={control}
              label="Clock-in enabled before shift starts"
              options={MINUTES_OPTIONS}
              placeholder="Select minutes"
              className="py-[11px]"
              maxMenuHeight={90}
              isClearable={false}
            />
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
      title="Configure early clock-in"
      withCloseButton={false}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={clockInEnabledBeforeShiftForm}
      className="max-w-lg"
    />
  );
}
