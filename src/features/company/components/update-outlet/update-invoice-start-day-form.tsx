import { z } from 'zod';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useUpdateOutlet } from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useDisclosure } from '@/hooks';
import { createWeekdayOptions } from '@/utils/create-weekdays';

const WEEKDAY_OPTIONS = createWeekdayOptions({ weeknameAsValue: true });

const updateOutletInvoiceStartDaySchema = z.object({
  invoice_day: z.string().min(1, 'Invoice day is required'),
});

type UpdateOutletInvoiceStartDayFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
};

export function UpdateOutletInvoiceStartDayForm({
  triggerButton,
  outletDetails,
}: UpdateOutletInvoiceStartDayFormProps) {
  const { toggle, isOpen } = useDisclosure();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: toggle,
  });

  const updateOutletInvoiceStartDayForm = (
    <Form
      options={{
        defaultValues: {
          invoice_day: outletDetails?.invoice_day,
        },
      }}
      onSubmit={({ invoice_day }) => {
        mutate({
          outletId: outletDetails?.id,
          payload: {
            ...outletDetails,
            invoice_day,
          },
        });
      }}
      schema={updateOutletInvoiceStartDaySchema}
      className="mt-2"
    >
      {({ control, formState: { errors, dirtyFields } }) => {
        const isDirty = dirtyFields?.invoice_day;

        return (
          <>
            <Select
              name="invoice_day"
              control={control}
              placeholder="Select invoice day"
              options={WEEKDAY_OPTIONS}
              label="Invoice day"
              error={errors.invoice_day}
              className="py-[9px]"
              maxMenuHeight={120}
              isClearable={false}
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
      title="Update invoice day"
      triggerButton={triggerButton}
      isOpen={isOpen}
      onOpenChange={toggle}
      content={updateOutletInvoiceStartDayForm}
      className="max-w-lg"
    />
  );
}
