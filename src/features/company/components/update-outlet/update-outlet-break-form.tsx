import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import {
  BREAK_APPLIED_AFTER_MINUTES,
  BREAK_DURATION_OPTIONS,
  BREAK_TYPE_OPTIONS,
  DEFAULT_BREAK_DURATION_IN_MINUTES,
  HOURS_OPTIONS,
  MINUTES_OPTIONS,
} from '@/features/company/config';
import { useDisclosure } from '@/hooks';
import { BREAK_TYPE } from '@/shared/constants';
import { formatMinutesInFullTime } from '@/utils/format-time';

const updateOutletBreakFormSchema = z
  .object({
    break_type: z.string().min(1, 'Break type is required'),
    break_duration_in_minutes: z.string().optional(),
    hours: z.string().optional(),
    minutes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.break_type === BREAK_TYPE.FIXED) {
        return (
          !!data.break_duration_in_minutes &&
          data.break_duration_in_minutes !== ''
        );
      }
      return true;
    },
    {
      path: ['break_duration_in_minutes'],
      error: 'Break duration is required',
    },
  )
  .refine(
    (data) => {
      if (data.break_type === BREAK_TYPE.FIXED) {
        return (
          !!data.hours &&
          data.hours !== '' &&
          !!data.minutes &&
          data.minutes !== ''
        );
      }
      return true;
    },
    {
      path: ['hours'],
      error: 'Time after which break is valid is required',
    },
  );

type UpdateOutletBreakFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
};

export function UpdateOutletBreakForm({
  triggerButton,
  outletDetails,
}: UpdateOutletBreakFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: toggle,
  });

  const breakAfterTime =
    outletDetails?.break_after_work_period_in_minutes !== undefined
      ? formatMinutesInFullTime(
          outletDetails?.break_after_work_period_in_minutes,
        )
      : null;

  const defaultHours = breakAfterTime ? String(breakAfterTime.hours) : '';
  const defaultMinutes = breakAfterTime ? String(breakAfterTime.minutes) : '';

  const updateOutletBreakForm = (
    <Form
      options={{
        mode: 'all',
        reValidateMode: 'onChange',
        defaultValues: {
          break_type: outletDetails.break_type,
          break_duration_in_minutes: String(
            outletDetails?.break_duration_in_minutes,
          ),
          hours: defaultHours,
          minutes: defaultMinutes,
        },
      }}
      onSubmit={(values) => {
        const { break_type, break_duration_in_minutes, hours, minutes } =
          values;

        const {
          break_duration_in_minutes: initialBreakDurationInMinutes,
          break_after_work_period_in_minutes:
            initialBreakAfterWorkPeriodInMinutes,
          ...outletDetailsWithoutBreak
        } = outletDetails;

        const breakPayload: {
          break_type: string;
          break_duration_in_minutes?: number;
          break_after_work_period_in_minutes?: number;
        } = {
          break_type,
        };

        if (
          break_type === BREAK_TYPE.FIXED &&
          break_duration_in_minutes &&
          hours &&
          minutes
        ) {
          breakPayload.break_duration_in_minutes = +break_duration_in_minutes;
          breakPayload.break_after_work_period_in_minutes =
            +hours * 60 + +minutes;
        }

        mutate({
          outletId: outletDetails?.id,
          payload: {
            ...outletDetailsWithoutBreak,
            ...breakPayload,
          },
        });
      }}
      schema={updateOutletBreakFormSchema}
      className="mt-2"
    >
      {({ control, formState: { errors, dirtyFields }, setValue, watch }) => {
        const breakType = watch('break_type');
        const isFixedBreak = breakType === BREAK_TYPE.FIXED;

        const isDirty = Object.keys(dirtyFields).length > 0;

        const handleHoursChange = () => {
          setValue('minutes', '0');
        };

        const handleBreakTypeChange = (value: string | string[]) => {
          const selectedBreak = value as string;
          const isFixedBreak = selectedBreak === BREAK_TYPE.FIXED;

          setValue(
            'break_duration_in_minutes',
            isFixedBreak
              ? String(
                  outletDetails?.break_duration_in_minutes ||
                    DEFAULT_BREAK_DURATION_IN_MINUTES,
                )
              : '',
          );

          setValue(
            'hours',
            isFixedBreak
              ? String(
                  formatMinutesInFullTime(
                    outletDetails?.break_after_work_period_in_minutes ||
                      BREAK_APPLIED_AFTER_MINUTES,
                  ).hours,
                )
              : '',
          );

          setValue(
            'minutes',
            isFixedBreak
              ? String(
                  formatMinutesInFullTime(
                    outletDetails?.break_after_work_period_in_minutes ||
                      BREAK_APPLIED_AFTER_MINUTES,
                  ).minutes,
                )
              : '',
          );
        };

        return (
          <>
            <Select
              error={errors.break_type}
              name="break_type"
              control={control}
              label="Break Type"
              options={BREAK_TYPE_OPTIONS}
              placeholder="Select break type"
              className="py-[11px]"
              maxMenuHeight={90}
              isClearable={false}
              onChange={handleBreakTypeChange}
            />

            {isFixedBreak && (
              <>
                <Select
                  error={errors.break_duration_in_minutes}
                  name="break_duration_in_minutes"
                  control={control}
                  label="Break duration"
                  options={BREAK_DURATION_OPTIONS}
                  placeholder="Select break duration"
                  className="py-[11px]"
                  maxMenuHeight={90}
                  isClearable={false}
                />

                <div className="flex flex-col gap-y-2">
                  <p>Break Applied After</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 justify-start gap-4 mb-4">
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
                </div>
              </>
            )}

            <div className="py-2" />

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
      title="Update break settings"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateOutletBreakForm}
      className="max-w-lg"
    />
  );
}
