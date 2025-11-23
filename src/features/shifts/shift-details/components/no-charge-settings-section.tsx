import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Label, Textarea } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { usePutNoShiftCharge } from '@/features/shifts/api/mutations';
import { SHIFT_FEATURE_TURNED_OFF_MESSAGE } from '@/features/shifts/config';
import {
  noChargeSettingsSchema,
  type NoChargeSettingsForm,
} from '@/features/shifts/shift-details/schema';
import { useDisclosure } from '@/hooks';

type NoChargeSettingsSectionProps = {
  shiftDetails: IShift;
  isFormDisabled?: boolean;
};

export function NoChargeSettingsSection({
  shiftDetails,
  isFormDisabled = false,
}: NoChargeSettingsSectionProps) {
  const modalActions = useDisclosure();

  const form = useForm<NoChargeSettingsForm>({
    resolver: zodResolver(noChargeSettingsSchema),
    defaultValues: {
      noCharge: shiftDetails.no_charge,
      noChargeReason: '',
    },
  });

  const { mutate, isPending, isSuccess } = usePutNoShiftCharge();

  const handleToggleNoCharge = (checked: boolean) => {
    if (checked) {
      modalActions.open();
    } else {
      handleSettingsChange({
        noCharge: false,
        noChargeReason: SHIFT_FEATURE_TURNED_OFF_MESSAGE,
      });
    }
  };

  const handleSettingsChange = (data: NoChargeSettingsForm) => {
    mutate(
      {
        shiftId: shiftDetails.id,
        payload: {
          value: data.noCharge,
          reason: data.noChargeReason || null,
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
      form.setValue('noChargeReason', '');
      form.setValue('noCharge', false);
    }
    modalActions.toggle();
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Label
            htmlFor="no-charge"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            No charge
          </Label>
          <p className="text-xs text-muted-foreground mt-1">
            Charge will not be applied for this shift
          </p>
        </div>
        <Controller
          control={form.control}
          name="noCharge"
          render={({ field }) => (
            <Switch
              id="no-charge"
              disabled={isFormDisabled || isPending}
              checked={field.value}
              onCheckedChange={(checked) => {
                field.onChange(checked);
                handleToggleNoCharge(checked);
              }}
            />
          )}
        />
      </div>

      <CommonDialog
        title="Set No Charge"
        isOpen={modalActions.isOpen}
        onOpenChange={handleCancelForm}
        className="max-w-md"
        content={
          <form onSubmit={form.handleSubmit(handleSettingsChange)}>
            <div className="space-y-4">
              <WarningAlert content="Please provide a reason for setting this shift as no charge." />

              <Textarea
                label="Reason"
                id="no-charge-reason"
                placeholder="Enter the reason for setting no charge."
                rows={4}
                registration={form.register('noChargeReason')}
                error={form.formState.errors?.noChargeReason}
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
