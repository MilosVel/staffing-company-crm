import { z } from 'zod';

import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form/textarea';
import { useDeleteShift } from '@/features/shifts/api/mutations';

const deleteShiftSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

type DeleteShiftDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftId: string;
  outletId: number;
};

export function DeleteShiftDialog({
  isOpen,
  onOpenChange,
  shiftId,
  outletId,
}: DeleteShiftDialogProps) {
  const { mutate: deleteShift, isPending } = useDeleteShift({
    onSuccess: onOpenChange,
  });

  const handleSubmit = ({ reason }: { reason: string }) => {
    deleteShift({
      outlet_id: outletId,
      reason,
      shift_id: +shiftId,
    });
  };

  const content = (
    <Form
      schema={deleteShiftSchema}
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
            <WarningAlert content="Please provide a reason for deleting this shift. This action cannot be undone." />

            <Textarea
              label="Reason for deleting"
              placeholder="Enter the reason for deleting this shift."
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
      title="Delete Shift"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      content={content}
      className="max-w-md"
    />
  );
}
