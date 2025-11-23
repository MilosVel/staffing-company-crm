import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog/confirmation-dialog';
import { useUnassignMemberFromShift } from '@/features/shifts/api/mutations/use-unassign-member-from-shift';

type UnassignMemberDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftId: string;
  memberName: string;
  memberId: number;
};

export function UnassignMemberDialog({
  isOpen,
  onOpenChange,
  shiftId,
  memberName,
  memberId,
}: UnassignMemberDialogProps) {
  const { mutate: unassignMember, isPending } = useUnassignMemberFromShift({
    onSuccess: onOpenChange,
  });

  const handleUnassign = () => {
    unassignMember({
      member_id: memberId,
      shift_id: +shiftId,
    });
  };

  return (
    <ConfirmationDialog
      title="Unassign Member"
      body={
        <p>
          Are you sure you want to unassign{' '}
          <span className="font-semibold">{memberName}</span> from this shift?
          The shift will become available for other members to book.
        </p>
      }
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      confirmButton={
        <Button
          variant="destructive"
          onClick={handleUnassign}
          isLoading={isPending}
          disabled={isPending}
        >
          Confirm
        </Button>
      }
      cancelButtonText="Cancel"
      icon="danger"
    />
  );
}
