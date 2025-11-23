import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';
import { useModalActions } from '@/store/modal/modal-store';

type AllOutletPositionsTableActionsProps = {
  positionId: number;
  positionName: string;
  isPositionInCustomList: boolean;
};

export function AllOutletPositionsTableActions({
  positionId,
  positionName,
  isPositionInCustomList,
}: AllOutletPositionsTableActionsProps) {
  const { permissions } = usePermissionsData();

  const hasWritePermission = permissions?.client?.outlet_position?.write;
  const hasDeletePermission = permissions?.client?.outlet_position?.delete;

  const canShowButton = isPositionInCustomList
    ? hasDeletePermission
    : hasWritePermission;

  const { handleToggleModal, handleSetOutletPositionData } = useModalActions();

  const handleAddPosition = () => {
    handleToggleModal('outletPositionsManagement');
    handleSetOutletPositionData({
      positionName,
      positionId,
      isCreatingNewPosition: true,
    });
  };

  const handleDeletePosition = () => {
    handleToggleModal('deleteOutletPosition');
    handleSetOutletPositionData({
      positionName,
      positionId,
    });
  };

  const handleButtonClick = () => {
    if (isPositionInCustomList) {
      handleDeletePosition();
    } else {
      handleAddPosition();
    }
  };

  return (
    <WithContentPolicyGuard isPolicyValid={canShowButton}>
      <Button
        variant="outline"
        size="default"
        onClick={handleButtonClick}
        className="bg-transparent"
      >
        {isPositionInCustomList ? 'Delete from' : 'Add to'} custom list
      </Button>
    </WithContentPolicyGuard>
  );
}
