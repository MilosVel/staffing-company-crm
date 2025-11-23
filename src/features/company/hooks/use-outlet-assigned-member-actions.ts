import { useCallback, useState } from 'react';

import type { IOutletMemberPosition } from '@/api/crm/dto/outlet-dto';
import { useAddMemberToPositionGroup } from '@/features/company/api/mutations/company/position-groups/use-add-member-to-position-group';
import { useDeleteMemberFromPositionGroup } from '@/features/company/api/mutations/company/position-groups/use-delete-member-from-position-group';
import { useDisclosure } from '@/hooks';

export function useOutletAssignedMemberActions({
  outletId,
}: {
  outletId: string;
}) {
  const [selectedAssignedMember, setSelectedAssignedMember] = useState<{
    id: number | null;
    position: IOutletMemberPosition | null;
  }>({ id: null, position: null });

  const addPositionModalActions = useDisclosure();
  const deletePositionModalActions = useDisclosure();

  const {
    mutate: removeMemberPositionFromOutlet,
    isPending: isRemovingPosition,
  } = useDeleteMemberFromPositionGroup({
    onSuccess: deletePositionModalActions.close,
  });

  const { mutate: addMemberPositionToOutlet, isPending: isAddingPosition } =
    useAddMemberToPositionGroup({
      onSuccess: addPositionModalActions.close,
    });

  const handleRemoveAssignedMemberPositionFromOutlet = useCallback(() => {
    if (!selectedAssignedMember.id || !selectedAssignedMember.position) return;

    removeMemberPositionFromOutlet({
      member_id: selectedAssignedMember.id,
      outlet_id: Number(outletId),
      position_id: selectedAssignedMember.position.member_position.position.id,
    });
  }, [
    outletId,
    removeMemberPositionFromOutlet,
    selectedAssignedMember.id,
    selectedAssignedMember.position,
  ]);

  const handleAddAssignedMemberPositionToOutlet = useCallback(() => {
    if (!selectedAssignedMember.id || !selectedAssignedMember.position) return;

    addMemberPositionToOutlet({
      member_id: selectedAssignedMember.id,
      outlet_id: Number(outletId),
      position_id: selectedAssignedMember.position.member_position.position.id,
    });
  }, [
    addMemberPositionToOutlet,
    outletId,
    selectedAssignedMember.id,
    selectedAssignedMember.position,
  ]);

  const handleToggleOutletAssignedMemberPosition = useCallback(
    (position: IOutletMemberPosition, memberId: number) => {
      setSelectedAssignedMember({
        id: memberId,
        position,
      });

      if (position.active_in_outlet) {
        deletePositionModalActions.open();
      } else {
        addPositionModalActions.open();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return {
    selectedAssignedMember,
    addPositionModalActions,
    deletePositionModalActions,
    isRemovingPosition,
    isAddingPosition,
    handleRemoveAssignedMemberPositionFromOutlet,
    handleAddAssignedMemberPositionToOutlet,
    handleToggleOutletAssignedMemberPosition,
  };
}
