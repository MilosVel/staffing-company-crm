import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { ErrorAlert } from '@/components/ui/alert/error-alert';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Textarea } from '@/components/ui/form';
import { useGetMemberDetails } from '@/features/members/api/queries/profile/use-get-member-details';
import { INSTANT_PAYMENT } from '@/features/members/config';
import { useMarkShiftAsCompleted } from '@/features/shifts/api/mutations/use-mark-shift-as-completed';
import { useDisclosure } from '@/hooks';

type MarkShiftAsCompletedDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftDetails: IShift;
  outletId: number;
};

const markShiftAsCompletedSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

type MarkShiftAsCompletedSchema = z.infer<typeof markShiftAsCompletedSchema>;

const shiftCompletionRequirementsSchema = z.object({
  clock_in_time: z
    .string()
    .nullable()
    .refine((val) => val !== null, {
      message: 'Clock in time is required',
    }),
  clock_out_time: z
    .string()
    .nullable()
    .refine((val) => val !== null, {
      message: 'Clock out time is required',
    }),
});

export function MarkShiftAsCompletedDialog({
  isOpen,
  onOpenChange,
  shiftDetails,
  outletId,
}: MarkShiftAsCompletedDialogProps) {
  const {
    handleSubmit,
    getValues,
    register,
    formState: { errors },
  } = useForm<MarkShiftAsCompletedSchema>({
    defaultValues: {
      reason: '',
    },
    resolver: zodResolver(markShiftAsCompletedSchema),
  });

  const instantPaymentConfirmationModalActions = useDisclosure();

  const { data: memberData } = useGetMemberDetails({
    memberId: String(shiftDetails?.member?.id || ''),
  });

  const { mutate, isPending } = useMarkShiftAsCompleted({
    onSuccess: () => {
      onOpenChange();
      instantPaymentConfirmationModalActions.close();
    },
  });

  const shiftCompletionRequirementsValidation = useMemo(() => {
    return shiftCompletionRequirementsSchema.safeParse({
      clock_in_time: shiftDetails.clock_in_time,
      clock_out_time: shiftDetails.clock_out_time,
    });
  }, [shiftDetails]);

  const handleFormSubmit = (data: MarkShiftAsCompletedSchema) => {
    if (memberData?.instant_payments === INSTANT_PAYMENT.ASK_EVERY_TIME) {
      return instantPaymentConfirmationModalActions.open();
    }

    mutate({
      shift_id: shiftDetails.id,
      outlet_id: outletId,
      reason: data.reason,
      is_instant_payout:
        memberData?.instant_payments === INSTANT_PAYMENT.ALWAYS,
    });
  };

  const handleConfirmMemberInstant = ({
    isInstantRequested,
  }: {
    isInstantRequested: boolean;
  }) => {
    const formValues = getValues();

    mutate({
      shift_id: shiftDetails.id,
      outlet_id: outletId,
      reason: formValues.reason,
      is_instant_payout: isInstantRequested,
    });
  };

  if (!shiftCompletionRequirementsValidation.success) {
    return (
      <CommonDialog
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        title="Cannot Complete Shift"
        content={
          <div className="mt-2 space-y-4">
            <ErrorAlert
              content={
                <div className="text-destructive">
                  <p className="font-medium mb-2">
                    The following issues prevent completing this shift:
                  </p>
                  <ul className="space-y-1">
                    {shiftCompletionRequirementsValidation.error.issues.map(
                      (error) => (
                        <li key={error.message}>{error.message}</li>
                      ),
                    )}
                  </ul>
                </div>
              }
            />

            <div className="flex justify-end">
              <Button type="button" variant="outline" onClick={onOpenChange}>
                Close
              </Button>
            </div>
          </div>
        }
      />
    );
  }

  return (
    <>
      <CommonDialog
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        title="Mark Shift as Completed"
        content={
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <Textarea
              className="min-h-[90px] w-full"
              placeholder="Enter reason"
              label="Reason for completing shift"
              registration={register('reason')}
              error={errors?.reason}
            />

            <div className="flex justify-end gap-x-3 mt-6">
              <Button type="button" variant="outline" onClick={onOpenChange}>
                Cancel
              </Button>
              <Button isLoading={isPending} disabled={isPending} type="submit">
                Confirm
              </Button>
            </div>
          </form>
        }
      />

      <ConfirmationDialog
        isOpen={instantPaymentConfirmationModalActions.isOpen}
        onOpenChange={instantPaymentConfirmationModalActions.toggle}
        icon="info"
        lightBackdrop
        title="Member asked for Instant Payment?"
        body={
          <p>
            Confirm whether the member wants to receive payment instantly for
            this shift.
          </p>
        }
        confirmButton={
          <Button
            isLoading={isPending}
            disabled={isPending}
            onClick={() => {
              handleConfirmMemberInstant({ isInstantRequested: true });
            }}
          >
            Yes
          </Button>
        }
        cancelButtonText="No"
        onCancelButtonClick={() => {
          handleConfirmMemberInstant({ isInstantRequested: false });
        }}
        isCancelButtonDisabled={isPending}
      />
    </>
  );
}
