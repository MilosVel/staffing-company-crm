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

const MINUTES_OPTIONS = generateMinutesOptions(1);

const positionTrackFrequencySchema = z.object({
  minutes: z.string({
    error: 'Track frequency is required',
  }),
});

type PositionTrackFrequencyProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function PositionTrackFrequency({
  triggerButton,
  shiftsSettingsData,
}: PositionTrackFrequencyProps) {
  const { toggle, isOpen } = useDisclosure();
  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const positionTrackFrequencyForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          minutes: String(
            shiftsSettingsData.position_tracking_freq_on_shift_in_minutes,
          ),
        },
      }}
      onSubmit={({ minutes }) => {
        const positionTrackFrequencyInMinutes = +minutes;
        mutate(
          {
            ...shiftsSettingsData,
            position_tracking_freq_on_shift_in_minutes:
              positionTrackFrequencyInMinutes,
          },
          {
            onSuccess: () => toast.success('Position track frequency updated'),
          },
        );
      }}
      schema={positionTrackFrequencySchema}
      className="mt-2"
    >
      {({ control, formState: { errors, isDirty } }) => {
        return (
          <>
            <div className="space-y-4">
              <Select
                error={errors.minutes}
                name="minutes"
                control={control}
                label="Position track frequency"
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
      title="Configure position track frequency"
      withCloseButton={false}
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={positionTrackFrequencyForm}
      className="max-w-lg"
    />
  );
}
