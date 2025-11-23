import { z } from 'zod';

import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { Textarea } from '@/components/ui/form/textarea';
import { useChangeShiftType } from '@/features/shifts/api/mutations/use-change-shift-type';
import { SHIFT_TYPE_OPTIONS } from '@/features/shifts/config';

const changeShiftTypeSchema = z.object({
  type: z.string().min(1, 'Shift type is required'),
  reason: z.string().min(1, 'Reason is required'),
});

type ChangeShiftTypeDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftId: string;
  outletId: number;
  currentType: string;
};

export function ChangeShiftTypeDialog({
  isOpen,
  onOpenChange,
  shiftId,
  outletId,
  currentType,
}: ChangeShiftTypeDialogProps) {
  const { mutate: changeShiftType, isPending } = useChangeShiftType({
    onSuccess: onOpenChange,
  });

  const handleSubmit = ({ type, reason }: { type: string; reason: string }) => {
    changeShiftType({
      shift_id: +shiftId,
      type,
      comment: reason,
      outlet_id: outletId,
    });
  };

  const content = (
    <Form
      schema={changeShiftTypeSchema}
      onSubmit={handleSubmit}
      options={{
        defaultValues: {
          type: currentType,
          reason: '',
        },
      }}
    >
      {({ control, register, formState: { errors, dirtyFields } }) => {
        const isShiftTypeDirty = dirtyFields?.type;

        return (
          <>
            <div className="space-y-4">
              <WarningAlert content="Changing to Training type will result in no minimum hours roundup and no break settings." />

              <Select
                name="type"
                control={control}
                label="Shift Type"
                placeholder="Select shift type"
                options={SHIFT_TYPE_OPTIONS}
                error={errors.type}
                isClearable={false}
                className="py-[10px]"
              />

              <Textarea
                label="Reason for change"
                placeholder="Enter the reason for changing the shift type."
                error={errors.reason}
                rows={4}
                registration={register('reason')}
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
                isLoading={isPending}
                disabled={isPending || !isShiftTypeDirty}
              >
                Confirm
              </Button>
            </div>
          </>
        );
      }}
    </Form>
  );

  return (
    <CommonDialog
      title="Change Shift Type"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      content={content}
      className="max-w-md"
    />
  );
}
