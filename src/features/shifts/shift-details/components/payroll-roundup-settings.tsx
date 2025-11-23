import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Label, Textarea } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { usePutNoMinimumRoundupRate } from '@/features/shifts/api/mutations';
import { SHIFT_FEATURE_TURNED_OFF_MESSAGE } from '@/features/shifts/config';
import {
  payrollRoundupSchema,
  type PayrollRoundupForm,
} from '@/features/shifts/shift-details/schema';
import { useDisclosure } from '@/hooks';

type PayrollRoundupSettingsProps = {
  shiftDetails: IShift;
  isFormDisabled?: boolean;
};

export function PayrollRoundupSettings({
  shiftDetails,
  isFormDisabled = false,
}: PayrollRoundupSettingsProps) {
  const modalActions = useDisclosure();

  const form = useForm<PayrollRoundupForm>({
    resolver: zodResolver(payrollRoundupSchema),
    defaultValues: {
      doNotRoundupForPayroll: shiftDetails.no_minimum_roundup_rate,
      payrollRoundupReason: '',
    },
  });

  const { mutate, isPending, isSuccess } = usePutNoMinimumRoundupRate();

  const handleToggleRoundupPayroll = (checked: boolean) => {
    if (checked) {
      modalActions.open();
    } else {
      handleSettingsChange({
        doNotRoundupForPayroll: false,
        payrollRoundupReason: SHIFT_FEATURE_TURNED_OFF_MESSAGE,
      });
    }
  };

  const handleSettingsChange = (data: PayrollRoundupForm) => {
    mutate(
      {
        shiftId: shiftDetails.id,
        payload: {
          value: data.doNotRoundupForPayroll,
          reason: data.payrollRoundupReason || null,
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
      form.setValue('payrollRoundupReason', '');
      form.setValue('doNotRoundupForPayroll', false);
    }
    modalActions.toggle();
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Label
            htmlFor="do-not-roundup-payroll"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            Do not Roundup to minimum hours for payroll/instant
          </Label>
          <p className="text-xs text-muted-foreground mt-1">
            Payment to Member will be calculated using actual hours which are
            less than minimum.
          </p>
        </div>
        <Controller
          control={form.control}
          name="doNotRoundupForPayroll"
          render={({ field }) => (
            <Switch
              id="do-not-roundup-payroll"
              disabled={isFormDisabled || isPending}
              checked={field.value}
              onCheckedChange={(checked) => {
                field.onChange(checked);
                handleToggleRoundupPayroll(checked);
              }}
            />
          )}
        />
      </div>

      <CommonDialog
        title="Do Not Roundup for Payroll"
        isOpen={modalActions.isOpen}
        onOpenChange={handleCancelForm}
        className="max-w-md"
        content={
          <form onSubmit={form.handleSubmit(handleSettingsChange)}>
            <div className="space-y-4">
              <WarningAlert content="Please provide a reason for not rounding up to minimum hours for payroll." />

              <Textarea
                label="Reason"
                id="payroll-roundup-reason"
                placeholder="Enter the reason for not rounding up to minimum hours for payroll."
                rows={4}
                registration={form.register('payrollRoundupReason')}
                error={form.formState.errors?.payrollRoundupReason}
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
