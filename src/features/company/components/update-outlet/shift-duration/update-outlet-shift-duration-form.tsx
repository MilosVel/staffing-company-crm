import { useMemo } from 'react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useDisclosure } from '@/hooks';
import { formatMinutesInFullTime } from '@/utils/format-time';

import type { ShiftDurationFormValues } from './shift-duration-constants';
import { updateOutletShiftDurationSchema } from './shift-duration-constants';
import { ShiftDurationFormItems } from './shift-duration-form-items';

type UpdateOutletShiftDurationFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
  defaultMinimumShiftDuration: number;
  defaultMaximumShiftDuration: number;
};

export function UpdateOutletShiftDurationForm({
  triggerButton,
  outletDetails,
  defaultMinimumShiftDuration,
  defaultMaximumShiftDuration,
}: UpdateOutletShiftDurationFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: toggle,
  });

  const defaultValues = useMemo(() => {
    const minimumHoursAndMinutes = formatMinutesInFullTime(
      outletDetails?.default_min_shift_length
        ? defaultMinimumShiftDuration
        : outletDetails?.min_shift_length_in_minutes,
    );
    const maximumHoursAndMinutes = formatMinutesInFullTime(
      outletDetails?.default_max_shift_length
        ? defaultMaximumShiftDuration
        : outletDetails?.max_shift_length_in_minutes,
    );

    return {
      use_default_values_minimum_duration:
        outletDetails?.default_min_shift_length,
      use_default_values_maximum_duration:
        outletDetails?.default_max_shift_length,
      minimum_shift_hours: String(minimumHoursAndMinutes.hours),
      minimum_shift_minutes: String(minimumHoursAndMinutes.minutes),
      maximum_shift_hours: String(maximumHoursAndMinutes.hours),
      maximum_shift_minutes: String(maximumHoursAndMinutes.minutes),
    };
  }, [
    defaultMaximumShiftDuration,
    defaultMinimumShiftDuration,
    outletDetails?.default_max_shift_length,
    outletDetails?.default_min_shift_length,
    outletDetails?.max_shift_length_in_minutes,
    outletDetails?.min_shift_length_in_minutes,
  ]);

  const handleSubmit = ({
    minimum_shift_hours,
    minimum_shift_minutes,
    maximum_shift_minutes,
    maximum_shift_hours,
    use_default_values_maximum_duration,
    use_default_values_minimum_duration,
  }: ShiftDurationFormValues) => {
    const minTotalInMinutes =
      parseInt(minimum_shift_hours) * 60 + parseInt(minimum_shift_minutes);
    const maxTotalInMinutes =
      parseInt(maximum_shift_hours) * 60 + parseInt(maximum_shift_minutes);

    mutate({
      outletId: outletDetails?.id,
      payload: {
        ...outletDetails,
        min_shift_length_in_minutes: use_default_values_minimum_duration
          ? null
          : minTotalInMinutes,
        max_shift_length_in_minutes: use_default_values_maximum_duration
          ? null
          : maxTotalInMinutes,
        default_min_shift_length: use_default_values_minimum_duration,
        default_max_shift_length: use_default_values_maximum_duration,
      },
    });
  };

  return (
    <CommonDialog
      title="Update shift duration"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={
        <Form
          options={{
            mode: 'all',
            reValidateMode: 'onChange',
            defaultValues,
          }}
          onSubmit={handleSubmit}
          schema={updateOutletShiftDurationSchema}
          className="mt-2"
        >
          {({
            control,
            formState: { errors, isDirty },
            setValue,
            watch,
            trigger,
          }) => (
            <>
              <ShiftDurationFormItems
                control={control}
                errors={errors}
                setValue={setValue}
                trigger={trigger}
                watch={watch}
                onCancel={toggle}
                defaultMinimumShiftDuration={defaultMinimumShiftDuration}
                defaultMaximumShiftDuration={defaultMaximumShiftDuration}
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
          )}
        </Form>
      }
      className="max-w-lg"
    />
  );
}
