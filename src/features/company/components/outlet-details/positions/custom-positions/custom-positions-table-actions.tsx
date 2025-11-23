import { Pencil, Trash2 } from 'lucide-react';

import type { IOutletPosition } from '@/api/crm/dto/outlet-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { useModalActions } from '@/store/modal/modal-store';
import type { PermissionMode } from '@/store/permissions/initial-state';

type CustomPositionsTableActionsProps = {
  data: IOutletPosition;
  permissions: PermissionMode;
};

export function CustomPositionsTableActions({
  data,
  permissions,
}: CustomPositionsTableActionsProps) {
  const { handleToggleModal, handleSetOutletPositionData } = useModalActions();

  const handleEditPosition = () => {
    handleToggleModal('outletPositionsManagement');
    handleSetOutletPositionData({
      positionName: data.position.name,
      positionId: data.position.id,

      hourlyRate: data.hourly_rate,
      hourlyCharge: data.hourly_charge,
      specialHourlyRate: data.special_hourly_rate,
      specialHourlyCharge: data.special_hourly_charge,

      futureHourlyRate: data.future_hourly_rate,
      futureHourlyCharge: data.future_hourly_charge,
      futureSpecialHourlyRate: data.future_special_hourly_rate,
      futureSpecialHourlyCharge: data.future_special_hourly_charge,

      futureHourlyRateValidFrom: data.future_hourly_rate_valid_from,
      futureSpecialHourlyRateValidFrom:
        data.future_special_hourly_rate_valid_from,
      futureHourlyChargeValidFrom: data.future_hourly_charge_valid_from,
      futureSpecialHourlyChargeValidFrom:
        data.future_special_hourly_charge_valid_from,
    });
  };

  const handleDeletePosition = () => {
    handleToggleModal('deleteOutletPosition');
    handleSetOutletPositionData({
      positionName: data.position.name,
      positionId: data.position.id,
    });
  };

  return (
    <div className="flex items-center space-x-4">
      <WithContentPolicyGuard isPolicyValid={permissions?.write}>
        <Button
          variant="outline"
          size="icon"
          className="bg-transparent size-7"
          onClick={handleEditPosition}
        >
          <Pencil className="size-4" strokeWidth={1.5} />
        </Button>
      </WithContentPolicyGuard>

      <WithContentPolicyGuard isPolicyValid={permissions?.delete}>
        <Button
          variant="outline"
          size="icon"
          className="bg-transparent size-7"
          onClick={handleDeletePosition}
        >
          <Trash2 className="size-4" strokeWidth={1.5} />
        </Button>
      </WithContentPolicyGuard>
    </div>
  );
}
