import { toast } from 'sonner';
import { z } from 'zod';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Textarea } from '@/components/ui/form';
import { useApplyBreak } from '@/features/shifts/api/mutations/use-apply-break';
import { formatMinutesInFullTime } from '@/utils/format-time';

type ApplyBreakDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftDetails: IShift;
  outletId: number;
};

const applyBreakSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

export function ApplyBreakDialog({
  isOpen,
  onOpenChange,
  shiftDetails,
  outletId,
}: ApplyBreakDialogProps) {
  const { mutate: handleApplyBreak, isPending: isApplyingBreak } =
    useApplyBreak();

  return (
    <CommonDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Apply break"
      content={
        <Form
          onSubmit={({ reason }) => {
            handleApplyBreak(
              {
                shift_id: shiftDetails.id,
                outlet_id: outletId,
                reason,
                apply_break: true,
              },
              {
                onSuccess: () => {
                  toast.success('Break has been applied successfully');
                  onOpenChange();
                },
              },
            );
          }}
          schema={applyBreakSchema}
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
                      content={` Apply break of  ${formatMinutesInFullTime(shiftDetails?.break_duration_in_minutes).fullTime}`}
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
                    isLoading={isApplyingBreak}
                    disabled={isApplyingBreak}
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
