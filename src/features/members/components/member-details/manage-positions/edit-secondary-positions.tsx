import { useState } from 'react';

import type { IMemberPosition } from '@/api/crm/dto/base-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useDeleteMemberPosition } from '@/features/members/api/mutations/profile/use-delete-member-position';
import { AddSecondaryPositionForm } from '@/features/members/components/member-details/manage-positions/add-secondary-position-form';
import { DeleteSecondaryPositionConfirmation } from '@/features/members/components/member-details/manage-positions/delete-secondary-position-confirmation';
import { SecondaryPositionsTable } from '@/features/members/components/member-details/manage-positions/secondary-positions-table';
import { useDisclosure } from '@/hooks';
import { usePermissionsData } from '@/store';

type EditSecondaryPositionsFormProps = {
  triggerButton: React.ReactElement;
  positions: IMemberPosition[];
  memberId: number;
};

export function EditSecondaryPositionsForm({
  triggerButton,
  positions,
  memberId,
}: EditSecondaryPositionsFormProps) {
  const { permissions } = usePermissionsData();

  const [positionToDelete, setPositionToDelete] =
    useState<IMemberPosition | null>(null);

  const updateModalActions = useDisclosure();
  const deleteModalActions = useDisclosure();

  const {
    mutate: handleDeleteMemberPosition,
    isPending: isDeletingMemberPosition,
  } = useDeleteMemberPosition({
    onSuccess: () => {
      deleteModalActions.close();
      setPositionToDelete(null);
    },
  });

  const handleOpenDeletePositionModal = (position: IMemberPosition) => {
    setPositionToDelete(position);
    deleteModalActions.open();
  };

  const handleConfirmDeletePosition = () => {
    handleDeleteMemberPosition({
      positionId: Number(positionToDelete?.position?.id),
      memberId,
    });
  };

  return (
    <>
      <CommonDialog
        title="Update Secondary Positions"
        triggerButton={triggerButton}
        isOpen={updateModalActions.isOpen}
        onOpenChange={updateModalActions.toggle}
        content={
          <div className="mb-8">
            <WithContentPolicyGuard
              isPolicyValid={permissions?.member?.member_position?.write}
            >
              <AddSecondaryPositionForm memberId={memberId} />
            </WithContentPolicyGuard>

            {!!positions.length && (
              <SecondaryPositionsTable
                positions={positions}
                onDeleteClick={handleOpenDeletePositionModal}
              />
            )}
          </div>
        }
        className="max-w-xl"
        withCloseButton
      />

      <DeleteSecondaryPositionConfirmation
        positionToDelete={positionToDelete?.position?.name || ''}
        isOpen={deleteModalActions.isOpen}
        onOpenChange={deleteModalActions.toggle}
        onConfirm={handleConfirmDeletePosition}
        isLoading={isDeletingMemberPosition}
      />
    </>
  );
}
