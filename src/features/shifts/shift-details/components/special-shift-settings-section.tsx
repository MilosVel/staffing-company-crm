import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { SpecialChargeDialog } from '@/features/shifts/shift-details/components/dialogs/special-charge-modal';
import { SpecialRateDialog } from '@/features/shifts/shift-details/components/dialogs/special-rate-modal';
import { useDisclosure } from '@/hooks';

type SpecialShiftSettingsSectionProps = {
  isFormDisabled?: boolean;
  shiftDetails: IShift;
};

export function SpecialShiftSettingsSection({
  isFormDisabled = false,
  shiftDetails,
}: SpecialShiftSettingsSectionProps) {
  const specialRateModalActions = useDisclosure();
  const specialChargeModalActions = useDisclosure();

  return (
    <>
      <div className="pt-4 border-t">
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground mb-3">
            Special Shift Settings
          </h3>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={specialRateModalActions.open}
              disabled={isFormDisabled}
            >
              Set Special Shift Rate
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={specialChargeModalActions.open}
              disabled={isFormDisabled}
            >
              Set Special Shift Charge
            </Button>
          </div>
        </div>
      </div>

      <SpecialRateDialog
        isOpen={specialRateModalActions.isOpen}
        onClose={specialRateModalActions.close}
        shiftDetails={shiftDetails}
      />

      <SpecialChargeDialog
        isOpen={specialChargeModalActions.isOpen}
        onClose={specialChargeModalActions.close}
        shiftDetails={shiftDetails}
      />
    </>
  );
}
