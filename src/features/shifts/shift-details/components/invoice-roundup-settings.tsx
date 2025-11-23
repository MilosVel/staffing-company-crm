import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Label, Textarea } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { usePutNoMinimumRoundupCharge } from '@/features/shifts/api/mutations';
import { SHIFT_FEATURE_TURNED_OFF_MESSAGE } from '@/features/shifts/config';
import {
  invoiceRoundupSchema,
  type InvoiceRoundupForm,
} from '@/features/shifts/shift-details/schema';
import { useDisclosure } from '@/hooks';

type InvoiceRoundupSettingsProps = {
  shiftDetails: IShift;
  isFormDisabled?: boolean;
};

export function InvoiceRoundupSettings({
  shiftDetails,
  isFormDisabled = false,
}: InvoiceRoundupSettingsProps) {
  const modalActions = useDisclosure();

  const form = useForm<InvoiceRoundupForm>({
    resolver: zodResolver(invoiceRoundupSchema),
    defaultValues: {
      doNotRoundupForInvoice: shiftDetails.no_minimum_roundup_charge,
      invoiceRoundupReason: '',
    },
  });

  const { mutate, isPending, isSuccess } = usePutNoMinimumRoundupCharge();

  const handleToggleRoundupInvoice = (checked: boolean) => {
    if (checked) {
      modalActions.open();
    } else {
      handleSettingsChange({
        doNotRoundupForInvoice: false,
        invoiceRoundupReason: SHIFT_FEATURE_TURNED_OFF_MESSAGE,
      });
    }
  };

  const handleSettingsChange = (data: InvoiceRoundupForm) => {
    mutate(
      {
        shiftId: shiftDetails.id,
        payload: {
          value: data.doNotRoundupForInvoice,
          reason: data.invoiceRoundupReason || null,
        },
      },
      {
        onSuccess: () => {
          if (modalActions.isOpen) {
            modalActions.close();
          }
        },
      },
    );
  };

  const handleCancelForm = () => {
    if (modalActions.isOpen && !isSuccess) {
      form.setValue('invoiceRoundupReason', '');
      form.setValue('doNotRoundupForInvoice', false);
    }
    modalActions.toggle();
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Label
            htmlFor="do-not-roundup-invoice"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            Do not Roundup to minimum hours for invoice
          </Label>
          <p className="text-xs text-muted-foreground mt-1">
            Charge will be calculated using actual hours which are less than
            minimum.
          </p>
        </div>
        <Controller
          control={form.control}
          name="doNotRoundupForInvoice"
          render={({ field }) => (
            <Switch
              id="do-not-roundup-invoice"
              checked={field.value}
              disabled={isFormDisabled || isPending}
              onCheckedChange={(checked) => {
                field.onChange(checked);
                handleToggleRoundupInvoice(checked);
              }}
            />
          )}
        />
      </div>

      <CommonDialog
        title="Do Not Roundup for Invoice"
        isOpen={modalActions.isOpen}
        onOpenChange={handleCancelForm}
        className="max-w-md"
        content={
          <form onSubmit={form.handleSubmit(handleSettingsChange)}>
            <div className="space-y-4">
              <WarningAlert content="Please provide a reason for not rounding up to minimum hours for invoice." />

              <Textarea
                label="Reason"
                id="invoice-roundup-reason"
                placeholder="Enter the reason for not rounding up to minimum hours for invoice."
                rows={4}
                registration={form.register('invoiceRoundupReason')}
                error={form.formState.errors?.invoiceRoundupReason}
              />
            </div>

            <div className="flex gap-x-4 justify-end mt-6">
              <Button
                variant="outline"
                type="button"
                onClick={handleCancelForm}
              >
                Cancel
              </Button>
              <Button type="submit">Confirm</Button>
            </div>
          </form>
        }
      />
    </>
  );
}
