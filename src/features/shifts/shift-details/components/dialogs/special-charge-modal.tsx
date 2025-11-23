import { DollarSign } from 'lucide-react';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { useSetSpecialShitPrice } from '@/features/shifts/api/mutations';
import type { SpecialChargeFormData } from '@/features/shifts/shift-details/schema';
import { specialChargeFormSchema } from '@/features/shifts/shift-details/schema';

type SpecialChargeDialogProps = {
  isOpen: boolean;
  onClose: VoidFunction;
  shiftDetails: IShift;
};

export function SpecialChargeDialog({
  isOpen,
  onClose,
  shiftDetails,
}: SpecialChargeDialogProps) {
  const { mutate, isPending } = useSetSpecialShitPrice();

  const handleSubmit = (data: SpecialChargeFormData) => {
    mutate(
      {
        shift_id: shiftDetails.id,
        special_shift_charge: +data.specialCharge,
        special_shift_rate: shiftDetails.rate.hourly_rate || 0,
      },
      {
        onSuccess: onClose,
      },
    );
  };

  return (
    <CommonDialog
      title="Set Special Shift Charge"
      isOpen={isOpen}
      onOpenChange={onClose}
      className="max-w-md"
      content={
        <Form
          schema={specialChargeFormSchema}
          onSubmit={handleSubmit}
          options={{
            defaultValues: {
              specialCharge: shiftDetails.rate.hourly_charge || 0,
            },
          }}
        >
          {({ register, formState: { errors, isDirty } }) => (
            <>
              <div className="space-y-4">
                <Input
                  type="text"
                  label="Special Shift Charge"
                  placeholder="Enter special charge (e.g., 35.75)"
                  error={errors.specialCharge}
                  registration={register('specialCharge')}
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
