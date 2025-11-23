import { z } from 'zod';

import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form/textarea';
import { useCancelShift } from '@/features/shifts/api/mutations/use-cancel-shift';

const cancelShiftSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

type CancelShiftDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftId: string;
  outletId: number;
};

export function CancelShiftDialog({
  isOpen,
  onOpenChange,
  shiftId,
  outletId,
}: CancelShiftDialogProps) {
  const { mutate: cancelShift, isPending } = useCancelShift({
    onSuccess: onOpenChange,
  });

  const handleSubmit = ({ reason }: { reason: string }) => {
    cancelShift({
      outlet_id: outletId,
      reason,
      shift_id: +shiftId,
    });
  };

  const content = (
    <Form
      schema={cancelShiftSchema}
      onSubmit={handleSubmit}
      options={{
        defaultValues: {
          reason: '',
        },
      }}
    >
      {({ register, formState: { errors, isDirty } }) => (
        <>
          <div className="space-y-4">
            <WarningAlert content="Please provide a reason for canceling this shift. This action cannot be undone." />

            <Textarea
              label="Reason for cancellation"
              placeholder="Enter the reason for canceling this shift."
              error={errors.reason}
              registration={register('reason')}
              rows={4}
            />
          </div>

          <div className="flex gap-x-4 justify-end mt-6">
            <Button
              variant="outline"
              type="button"
              onClick={onOpenChange}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="destructive"
              isLoading={isPending}
              disabled={isPending || !isDirty}
            >
              Confirm
            </Button>
          </div>
        </>
      )}
    </Form>
  );

  return (
    <CommonDialog
      title="Cancel Shift"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      content={content}
      className="max-w-md"
    />
  );
}
