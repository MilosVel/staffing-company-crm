import { addDays } from 'date-fns';
import { Controller } from 'react-hook-form';
import { z } from 'zod';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Label, Textarea } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { FullTimePicker } from '@/components/ui/time-picker/full-time-picker';
import { useUpdateClockOutTime } from '@/features/shifts/api/mutations';
import {
  formatDateToUTC,
  formatISOString,
  generateStartDate,
} from '@/utils/format-date';

type UpdateClockOutTimeDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftDetails: IShift;
};

const createManageClockOutSchema = (
  clockInTime: string | null,
  timezone: string,
  shiftStartTime: string,
) =>
  z
    .object({
      reason: z.string().min(1, 'Reason is required'),
      is_overnight: z.boolean(),
      clock_out_time: z.string().min(1, 'Clock out time is required'),
    })
    .refine(
      (data) => {
        if (!clockInTime) return true;

        try {
          const shiftDate = new Date(shiftStartTime);
          let clockOutDate = generateStartDate(shiftDate, data.clock_out_time);

          if (data.is_overnight) {
            clockOutDate = addDays(clockOutDate, 1);
          }

          const clockOutUTC = formatDateToUTC(clockOutDate, timezone);

          return new Date(clockOutUTC) > new Date(clockInTime);
        } catch {
          return true;
        }
      },
      {
        message: 'Clock out time must be after clock in time',
        path: ['clock_out_time'],
      },
    );

type ManageClockOutFormValues = z.infer<
  ReturnType<typeof createManageClockOutSchema>
>;

export function UpdateClockOutTimeDialog({
  isOpen,
  onOpenChange,
  shiftDetails,
}: UpdateClockOutTimeDialogProps) {
  const {
    mutate: handleUpdateClockOutTime,
    isPending: isUpdatingClockOutTime,
  } = useUpdateClockOutTime();

  const manageClockOutSchema = createManageClockOutSchema(
    shiftDetails.clock_in_time,
    shiftDetails.shift_hours.timezone,
    shiftDetails.shift_hours.start_time,
  );

  return (
    <CommonDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Manage Clock out time"
      content={
        <Form
          onSubmit={({
            reason,
            clock_out_time,
            is_overnight,
          }: ManageClockOutFormValues) => {
            const shiftDate = new Date(shiftDetails.shift_hours.start_time);
            let clockOutDate = generateStartDate(shiftDate, clock_out_time);

            if (is_overnight) {
              clockOutDate = addDays(clockOutDate, 1);
            }

            handleUpdateClockOutTime(
              {
                shift_id: shiftDetails.id,
                reason,
                clock_out_time: formatDateToUTC(
                  clockOutDate,
                  shiftDetails.shift_hours.timezone,
                ),
                outlet_id: shiftDetails.outlet.id,
              },
              {
                onSuccess: onOpenChange,
              },
            );
          }}
          schema={manageClockOutSchema}
          className="mt-2"
          options={{
            defaultValues: {
              clock_out_time: shiftDetails.clock_out_time
                ? formatISOString({
                    date: shiftDetails.clock_out_time,
                    formatOption: 'h:mm a',
                    timezone: shiftDetails.shift_hours.timezone,
                  })
                : '',
              reason: '',
              is_overnight: shiftDetails.is_overnight,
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
              isUpdatingClockOutTime || !dirtyFields?.clock_out_time;

            return (
              <>
                <FullTimePicker
                  error={errors.clock_out_time}
                  name="clock_out_time"
                  control={control}
                  setValue={setValue}
                  maxMenuHeight={120}
                  title="Set clock out time"
                />

                <Controller
                  control={control}
                  name="is_overnight"
                  render={({ field }) => (
                    <div className="items-center flex gap-x-2 mt-4 justify-start">
                      <Label htmlFor="Save as template">Is overnight</Label>
                      <Switch
                        id="save_template"
                        checked={field.value}
                        onCheckedChange={(checked) => {
                          field.onChange(checked);
                        }}
                      />
                    </div>
                  )}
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
                    isLoading={isUpdatingClockOutTime}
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
