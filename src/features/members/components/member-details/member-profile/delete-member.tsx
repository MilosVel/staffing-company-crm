import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteMember } from '@/features/members/api/mutations/profile/use-delete-member';
import { useDisclosure } from '@/hooks';

type DeleteMemberProps = {
  memberId: number;
  memberName: string;
  triggerButton: React.ReactNode;
};

export const DeleteMember = ({
  memberId,
  memberName,
  triggerButton,
}: DeleteMemberProps) => {
  const { isOpen, toggle } = useDisclosure();
  const { mutate, isPending } = useDeleteMember({
    onSuccess: toggle,
  });

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="danger"
      title="Delete Member"
      body={
        <p>
          Are you sure you want to delete{' '}
          <span className="font-semibold">{memberName}</span>?
        </p>
      }
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={() => mutate(memberId)}
        >
          Confirm
        </Button>
      }
    />
  );
};
