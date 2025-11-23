import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useDisclosure } from '@/hooks';
import { createWeekdayOptions } from '@/utils/create-weekdays';

const WEEKDAY_OPTIONS = createWeekdayOptions({ weeknameAsValue: true });

const updateOutletStartDaySchema = z.object({
  description: z.string().min(1, 'Description is required'),
  week_start_day: z.string().min(1, 'Weekday start day is required'),
});

type UpdateOutletStartDayFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
};

export function UpdateOutletStartDayForm({
  triggerButton,
  outletDetails,
}: UpdateOutletStartDayFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: toggle,
  });

  const updateOutletStartDayForm = (
    <Form
      options={{
        defaultValues: {
          week_start_day: outletDetails?.week_start_day,
          description: '',
        },
      }}
      onSubmit={({ week_start_day, description }) => {
        mutate({
          outletId: outletDetails?.id,
          payload: {
            ...outletDetails,
            week_start_day,
            week_start_day_update_reason: description,
          },
        });
      }}
      schema={updateOutletStartDaySchema}
      className="mt-2"
    >
      {({ register, control, formState: { errors, dirtyFields } }) => {
        const isDirty = dirtyFields?.week_start_day;

        return (
          <>
            <Select
              name="week_start_day"
              control={control}
              placeholder="Select outlet start day"
              options={WEEKDAY_OPTIONS}
              label="Week start day"
              error={errors.week_start_day}
              className="py-[9px]"
              maxMenuHeight={120}
              isClearable={false}
            />

            <Textarea
              label="Description"
              error={errors.description}
              registration={register('description')}
              placeholder="Enter description"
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
        );
      }}
    </Form>
  );
  return (
    <CommonDialog
      title="Update weekday start"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateOutletStartDayForm}
      className="max-w-lg"
    />
  );
}
