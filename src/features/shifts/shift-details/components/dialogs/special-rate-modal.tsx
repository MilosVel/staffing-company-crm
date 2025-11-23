import { DollarSign } from 'lucide-react';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useSetSpecialShitPrice } from '@/features/shifts/api/mutations';
import {
  specialRateFormSchema,
  type SpecialRateFormData,
} from '@/features/shifts/shift-details/schema';

type SpecialRateDialogProps = {
  isOpen: boolean;
  onClose: VoidFunction;
  shiftDetails: IShift;
};

export function SpecialRateDialog({
  isOpen,
  onClose,
  shiftDetails,
}: SpecialRateDialogProps) {
  const { mutate, isPending } = useSetSpecialShitPrice();

  const handleSubmit = (data: SpecialRateFormData) => {
    mutate(
      {
        shift_id: shiftDetails.id,
        special_shift_charge: shiftDetails.rate.hourly_charge || 0,
        special_shift_rate: +data.specialRate,
      },
      {
        onSuccess: onClose,
      },
    );
  };

  return (
    <CommonDialog
      title="Set Special Shift Rate"
      isOpen={isOpen}
      onOpenChange={onClose}
      className="max-w-md"
      content={
        <Form
          schema={specialRateFormSchema}
          onSubmit={handleSubmit}
          options={{
            defaultValues: {
              specialRate: shiftDetails.rate.hourly_rate || 0,
            },
          }}
        >
          {({ register, formState: { errors, isDirty } }) => (
            <>
              <div className="space-y-4">
                <Input
                  type="text"
                  label="Special Shift Rate"
                  placeholder="Enter special rate (e.g., 25.50)"
                  error={errors.specialRate}
                  registration={register('specialRate')}
                  startIcon={
                    <DollarSign strokeWidth={1.5} className="size-5" />
                  }
                />
              </div>

              <div className="flex gap-x-4 justify-end mt-6">
                <Button variant="outline" type="button" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!isDirty || isPending}>
                  Confirm
                </Button>
              </div>
            </>
          )}
        </Form>
      }
    />
  );
}
