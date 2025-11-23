import { toast } from 'sonner';
import { z } from 'zod';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { useApplyBreak } from '@/features/shifts/api/mutations/use-apply-break';

type RemoveBreakDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftId: string;
  outletId: number;
};

const removeBreakSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

export function RemoveBreakDialog({
  isOpen,
  onOpenChange,
  shiftId,
  outletId,
}: RemoveBreakDialogProps) {
  const { mutate, isPending } = useApplyBreak();

  return (
    <CommonDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Remove break"
      content={
        <Form
          onSubmit={({ reason }) => {
            mutate(
              {
                shift_id: +shiftId,
                outlet_id: outletId,
                reason,
                apply_break: false,
              },
              {
                onSuccess: () => {
                  toast.success('Break has been removed successfully');
                  onOpenChange();
                },
              },
            );
          }}
          schema={removeBreakSchema}
          className="mt-2"
          options={{
            defaultValues: {
              reason: '',
            },
          }}
        >
          {({ register, formState: { errors } }) => {
            return (
              <>
                <Textarea
                  className="min-h-[90px] w-full"
                  placeholder="Enter reason"
                  label="Reason"
                  customContent={
                    <InfoAlert
                      content={`This action will set break to 0 minutes`}
                    />
                  }
                  registration={register('reason')}
                  error={errors?.reason}
                />

                <div className="flex justify-end gap-x-3 mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onOpenChange}
                  >
                    Cancel
                  </Button>
                  <Button
                    isLoading={isPending}
                    disabled={isPending}
                    type="submit"
                  >
                    Confirm
                  </Button>
                </div>
              </>
            );
          }}
        </Form>
      }
    />
  );
}
