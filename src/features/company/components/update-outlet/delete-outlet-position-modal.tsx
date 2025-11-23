import { useParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useDeleteOutletPosition } from '@/features/company/api/queries/outlet/use-delete-outlet-position';
import type { ModalVariant } from '@/store/modal/initial-state';
import { useModalActions, useModalData } from '@/store/modal/modal-store';

export function DeleteOutletPositionModal() {
  const { outletId } = useParams();

  const { outletPositionData, isModalOpen, modalVariant } = useModalData();
  const { handleToggleModal } = useModalActions();

  const handleModalOpenChange = (modalToOpen: ModalVariant) => () => {
    handleToggleModal(modalToOpen);
  };

  const { mutate, isPending: isRemovingPosition } = useDeleteOutletPosition();

  const handleDeletePosition = () => {
    mutate(
      {
        outletId: Number(outletId),
        payload: {
          position_id: Number(outletPositionData.positionId),
        },
      },
      {
        onSuccess: handleModalOpenChange('deleteOutletPosition'),
      },
    );
  };

  return (
    <ConfirmationDialog
      isOpen={isModalOpen && modalVariant === 'deleteOutletPosition'}
      onOpenChange={handleModalOpenChange('deleteOutletPosition')}
      icon="danger"
      title="Delete position from custom list"
      body={`Are you sure you want to delete ${outletPositionData?.positionName} position from custom list?`}
      confirmButton={
        <Button
          type="button"
          variant="destructive"
          onClick={handleDeletePosition}
          disabled={isRemovingPosition}
          isLoading={isRemovingPosition}
        >
          Delete position
        </Button>
      }
    />
  );
}
