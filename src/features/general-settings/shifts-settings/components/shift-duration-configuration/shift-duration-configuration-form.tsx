import { toast } from 'sonner';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Label } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';
import { shiftDurationConfigurationSchema } from '@/features/general-settings/shifts-settings/components/shift-duration-configuration/schema';
import { useDisclosure } from '@/hooks';
import {
  formatMinutesInFullTime,
  generateHoursOptions,
  generateMinutesOptions,
} from '@/utils/format-time';

const MINUTES_OPTIONS = generateMinutesOptions();
const HOURS_OPTIONS = generateHoursOptions();

type ShiftDurationConfigurationFormProps = {
  triggerButton: React.ReactElement;
  shiftsSettingsData: IManageShiftSettings;
};

export function ShiftDurationConfigurationForm({
  triggerButton,
  shiftsSettingsData,
}: ShiftDurationConfigurationFormProps) {
  const { toggle, isOpen } = useDisclosure();
  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: toggle,
  });

  const minShiftTime = formatMinutesInFullTime(
    shiftsSettingsData.min_shift_length_in_minutes,
  );
  const maxShiftTime = formatMinutesInFullTime(
    shiftsSettingsData.max_shift_length_in_minutes,
  );

  const shiftLengthConfigurationForm = (
    <Form
      onSubmit={({
        minimum_shift_hours,
        minimum_shift_minutes,
        maximum_shift_hours,
        maximum_shift_minutes,
      }) => {
        const minumumShiftLengthInMinutes =
          +minimum_shift_hours * 60 + +minimum_shift_minutes;
        const maximumShiftLengthInMinutes =
          +maximum_shift_hours * 60 + +maximum_shift_minutes;
        mutate(
          {
            ...shiftsSettingsData,
            min_shift_length_in_minutes: minumumShiftLengthInMinutes,
            max_shift_length_in_minutes: maximumShiftLengthInMinutes,
          },
          {
            onSuccess: () => toast.success('Shift duration updated'),
          },
        );
      }}
      options={{
        defaultValues: {
          minimum_shift_hours: String(minShiftTime.hours),
          minimum_shift_minutes: String(minShiftTime.minutes),
          maximum_shift_hours: String(maxShiftTime.hours),
          maximum_shift_minutes: String(maxShiftTime.minutes),
        },
      }}
      schema={shiftDurationConfigurationSchema}
      className="mt-2"
    >
      {({
        control,
        formState: { errors, isDirty },
        setValue,
        trigger,
        watch,
      }) => {
        const formValues = watch();

        const handleMinimumHoursChange = () => {
          setValue('minimum_shift_minutes', '0');
          trigger(['minimum_shift_hours', 'minimum_shift_minutes']);
          if (
            formValues.maximum_shift_hours &&
            formValues.maximum_shift_minutes
          ) {
            trigger(['maximum_shift_hours', 'maximum_shift_minutes']);
          }
        };

        const handleMaximumHoursChange = () => {
          setValue('maximum_shift_minutes', '0');
          trigger(['maximum_shift_hours', 'maximum_shift_minutes']);
          if (
            formValues.minimum_shift_hours &&
            formValues.minimum_shift_minutes
          ) {
            trigger(['minimum_shift_hours', 'minimum_shift_minutes']);
          }
        };

        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="minimum_shift_hours">
                  Minimum shift duration
                </Label>
                <div className="grid md:grid-cols-2 gap-x-4">
                  <Select
                    name="minimum_shift_hours"
                    control={control}
                    placeholder="Select hours"
                    options={HOURS_OPTIONS}
                    error={errors.minimum_shift_hours}
                    className="py-[11px]"
                    isClearable={false}
                    maxMenuHeight={90}
                    onChange={handleMinimumHoursChange}
                  />
                  <Select
                    name="minimum_shift_minutes"
                    control={control}
                    placeholder="Select minutes"
                    options={MINUTES_OPTIONS}
                    error={errors.minimum_shift_minutes}
                    className="py-[11px]"
                    isClearable={false}
                    maxMenuHeight={90}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="maximum_shift_hours">
                  Maximum shift duration
                </Label>
                <div className="grid md:grid-cols-2 gap-x-4">
                  <Select
                    name="maximum_shift_hours"
                    control={control}
                    placeholder="Select hours"
                    options={HOURS_OPTIONS}
                    error={errors.maximum_shift_hours}
                    className="py-[11px]"
                    isClearable={false}
                    maxMenuHeight={90}
                    menuPlacement="auto"
                    onChange={handleMaximumHoursChange}
                  />
                  <Select
                    name="maximum_shift_minutes"
                    control={control}
                    placeholder="Select minutes"
                    options={MINUTES_OPTIONS}
                    error={errors.maximum_shift_minutes}
                    className="py-[11px]"
                    isClearable={false}
                    maxMenuHeight={90}
                    menuPlacement="auto"
                  />
                </div>
              </div>
            </div>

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
      title="Shift duration"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={shiftLengthConfigurationForm}
      className="max-w-xl"
    />
  );
}
