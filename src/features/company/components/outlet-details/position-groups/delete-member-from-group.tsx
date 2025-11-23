import { useParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteMemberFromPositionGroup } from '@/features/company/api/mutations/company/position-groups/use-delete-member-from-position-group';

type DeleteMemberFromGroupProps = {
  memberId: number;
  memberName: string;
  groupName: string;
  groupId: number;
  handleCloseModal: VoidFunction;
  isModalOpen: boolean;
};

export const DeleteMemberFromGroup = ({
  memberId,
  memberName,
  handleCloseModal,
  groupName,
  groupId,
  isModalOpen,
}: DeleteMemberFromGroupProps) => {
  const { outletId } = useParams();

  const { mutate, isPending } = useDeleteMemberFromPositionGroup({
    onSuccess: handleCloseModal,
  });

  const onDeleteMemberFromGroup = () => {
    mutate({
      member_id: memberId,
      outlet_id: Number(outletId),
      position_id: groupId,
    });
  };

  return (
    <ConfirmationDialog
      isOpen={isModalOpen}
      onOpenChange={handleCloseModal}
      icon="danger"
      title="Delete member from group"
      body={`Are you sure you want delete ${memberName} from ${groupName} group?`}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="destructive"
          onClick={onDeleteMemberFromGroup}
        >
          Confirm
        </Button>
      }
    />
  );
};
