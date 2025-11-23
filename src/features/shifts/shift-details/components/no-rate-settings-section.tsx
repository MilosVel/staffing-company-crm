import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Label, Textarea } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { usePutNoShiftRate } from '@/features/shifts/api/mutations';
import { SHIFT_FEATURE_TURNED_OFF_MESSAGE } from '@/features/shifts/config';
import {
  noRateSettingsSchema,
  type NoRateSettingsForm,
} from '@/features/shifts/shift-details/schema';
import { useDisclosure } from '@/hooks';

type NoRateSettingsSectionProps = {
  shiftDetails: IShift;
  isFormDisabled?: boolean;
};

export function NoRateSettingsSection({
  shiftDetails,
  isFormDisabled = false,
}: NoRateSettingsSectionProps) {
  const modalActions = useDisclosure();

  const form = useForm<NoRateSettingsForm>({
    resolver: zodResolver(noRateSettingsSchema),
    defaultValues: {
      noRate: shiftDetails.no_rate,
      noRateReason: '',
    },
  });

  const { mutate, isPending, isSuccess } = usePutNoShiftRate();

  const handleToggleNoRate = (checked: boolean) => {
    if (checked) {
      modalActions.open();
    } else {
      handleSettingsChange({
        noRate: false,
        noRateReason: SHIFT_FEATURE_TURNED_OFF_MESSAGE,
      });
    }
  };

  const handleSettingsChange = (data: NoRateSettingsForm) => {
    mutate(
      {
        shiftId: shiftDetails.id,
        payload: {
          value: data.noRate,
          reason: data.noRateReason || null,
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
      form.setValue('noRateReason', '');
      form.setValue('noRate', false);
    }
    modalActions.toggle();
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Label
            htmlFor="no-rate"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            No rate
          </Label>
          <p className="text-xs text-muted-foreground mt-1">
            Rate will not be applied for this shift
          </p>
        </div>
        <Controller
          control={form.control}
          name="noRate"
          render={({ field }) => (
            <Switch
              id="no-rate"
              disabled={isFormDisabled || isPending}
              checked={field.value}
              onCheckedChange={(checked) => {
                field.onChange(checked);
                handleToggleNoRate(checked);
              }}
            />
          )}
        />
      </div>

      <CommonDialog
        title="Set No Rate"
        isOpen={modalActions.isOpen}
        onOpenChange={handleCancelForm}
        className="max-w-md"
        content={
          <form onSubmit={form.handleSubmit(handleSettingsChange)}>
            <div className="space-y-4">
              <WarningAlert content="Please provide a reason for setting this shift as no rate." />

              <Textarea
                label="Reason"
                id="no-rate-reason"
                placeholder="Enter the reason for setting no rate."
                rows={4}
                registration={form.register('noRateReason')}
                error={form.formState.errors?.noRateReason}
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
