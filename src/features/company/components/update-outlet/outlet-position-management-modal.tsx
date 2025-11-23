import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { OutletPositionManagementForm } from '@/features/company/components/update-outlet/outlet-position-management-form';
import type { ModalVariant } from '@/store/modal/initial-state';
import { OUTLET_POSITION_DATA_INITIAL_STATE } from '@/store/modal/initial-state';
import { useModalActions, useModalData } from '@/store/modal/modal-store';

export function OutletPositionManagementModal() {
  const { outletPositionData, isModalOpen, modalVariant } = useModalData();
  const { handleToggleModal, handleSetOutletPositionData } = useModalActions();

  const handleModalOpenChange = (modalToOpen: ModalVariant) => () => {
    handleToggleModal(modalToOpen);
    handleSetOutletPositionData(OUTLET_POSITION_DATA_INITIAL_STATE);
  };

  return (
    <CommonDialog
      title={`Configure charge and rate for ${outletPositionData?.positionName}`}
      className="max-w-xl"
      isOpen={isModalOpen && modalVariant === 'outletPositionsManagement'}
      onOpenChange={handleModalOpenChange('outletPositionsManagement')}
      content={<OutletPositionManagementForm />}
    />
  );
}
