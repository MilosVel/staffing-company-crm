import { z } from 'zod';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { FullTimePicker } from '@/components/ui/time-picker/full-time-picker';
import { useUpdateClockInTime } from '@/features/shifts/api/mutations';
import {
  formatDateToUTC,
  formatISOString,
  generateStartDate,
} from '@/utils/format-date';

type UpdateClockInTimeDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftDetails: IShift;
};

const createManageClockInSchema = (
  clockOutTime: string | null,
  existingClockInTime: string | null,
  timezone: string,
) =>
  z.object({
    reason: z.string().min(1, 'Reason is required'),
    clock_in_time: z
      .string()
      .min(1, 'Clock in time is required')
      .refine(
        (clockInTime) => {
          if (!clockOutTime) return true;

          try {
            const date = new Date(existingClockInTime || clockOutTime);
            const baseDate = new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
            );

            const clockInDate = generateStartDate(baseDate, clockInTime);
            const clockInUTC = formatDateToUTC(clockInDate, timezone);

            return new Date(clockInUTC) < new Date(clockOutTime);
          } catch {
            return true;
          }
        },
        {
          error: 'Clock in time must be before clock out time',
        },
      ),
  });

type ManageClockInFormValues = z.infer<
  ReturnType<typeof createManageClockInSchema>
>;

export function UpdateClockInTimeDialog({
  isOpen,
  onOpenChange,
  shiftDetails,
}: UpdateClockInTimeDialogProps) {
  const { mutate: handleUpdateClockInTime, isPending: isUpdatingClockInTime } =
    useUpdateClockInTime();

  const manageClockInSchema = createManageClockInSchema(
    shiftDetails.clock_out_time,
    shiftDetails.clock_in_time,
    shiftDetails.shift_hours.timezone,
  );

  return (
    <CommonDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Manage Clock in time"
      content={
        <Form
          onSubmit={({ reason, clock_in_time }: ManageClockInFormValues) => {
            const shiftDate = new Date(shiftDetails.shift_hours.start_time);
            const startTime = generateStartDate(shiftDate, clock_in_time);

            handleUpdateClockInTime(
              {
                shift_id: shiftDetails.id,
                reason,
                clock_in_time: formatDateToUTC(
                  startTime,
                  shiftDetails.shift_hours.timezone,
                ),
                outlet_id: shiftDetails.outlet.id,
              },
              {
                onSuccess: onOpenChange,
              },
            );
          }}
          schema={manageClockInSchema}
          className="mt-2"
          options={{
            defaultValues: {
              clock_in_time: shiftDetails.clock_in_time
                ? formatISOString({
                    date: shiftDetails.clock_in_time,
                    formatOption: 'h:mm a',
                    timezone: shiftDetails.shift_hours.timezone,
                  })
                : '',
              reason: '',
            },
          }}
        >
          {({
            control,
            register,
            setValue,
            formState: { errors, dirtyFields },
          }) => {
            const isFormDisabled =
              isUpdatingClockInTime || !dirtyFields?.clock_in_time;

            return (
              <>
                <FullTimePicker
                  error={errors.clock_in_time}
                  name="clock_in_time"
                  control={control}
                  setValue={setValue}
                  maxMenuHeight={120}
                  title="Set clock in time"
                />

                <Textarea
                  className="min-h-[90px] w-full"
                  placeholder="Enter reason"
                  label="Reason"
                  registration={register('reason')}
                  error={errors?.reason}
                />

                <div className="flex justify-end gap-x-3 mt-6">
                  <Button
                    isLoading={isUpdatingClockInTime}
                    disabled={isFormDisabled}
                    type="submit"
                  >
                    Save
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onOpenChange}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            );
          }}
        </Form>
      }
    />
  );
}
