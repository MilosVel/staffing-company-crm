import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useVerifyMember } from '@/features/members/api/mutations/profile/use-verify-member';
import { useDisclosure } from '@/hooks';

type VerifyMemberProps = {
  triggerButton: React.ReactElement;
  memberName: string;
  memberId: number;
};

export const VerifyMember = ({
  triggerButton,
  memberName,
  memberId,
}: VerifyMemberProps) => {
  const { isOpen, toggle } = useDisclosure();

  const { mutate, isPending } = useVerifyMember({
    onSuccess: toggle,
  });

  const handleVerifyMember = () => {
    mutate({
      member_id: memberId,
    });
  };

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="info"
      title="Verify member"
      body={
        <p>
          Are you sure you want to verify{' '}
          <span className="font-semibold">{memberName}</span>?
        </p>
      }
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="default"
          onClick={handleVerifyMember}
        >
          Confirm
        </Button>
      }
    />
  );
};
