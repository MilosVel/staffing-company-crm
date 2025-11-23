import { ChevronLeft } from 'lucide-react';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import {
  SHIFT_ACTIONS_ALLOWED_STATES,
  SHIFT_STATE,
} from '@/features/shifts/config';
import { checkIsShiftStatusAllowed } from '@/features/shifts/utils/check-is-shift-status-allowed';
import { getShiftCardStyle } from '@/features/shifts/utils/get-shift-status';
import { usePermissionsData } from '@/store';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

type ShiftHeaderProps = {
  status: string;
  onGoBack: VoidFunction;
  onChangeType: VoidFunction;
  onCancelShift: VoidFunction;
  onDeleteShift: VoidFunction;
  onMarkShiftAsCompleted: VoidFunction;
};

export function ShiftHeader({
  status,
  onGoBack,
  onChangeType,
  onCancelShift,
  onDeleteShift,
  onMarkShiftAsCompleted,
}: ShiftHeaderProps) {
  const { permissions } = usePermissionsData();

  const shiftCardStyle = getShiftCardStyle(status);

  const isMarkShiftAsCompletedFeatureEnabled = checkIsShiftStatusAllowed(
    status,
    SHIFT_ACTIONS_ALLOWED_STATES.MARK_SHIFT_AS_COMPLETED.ALLOWED_STATES,
  );
  const isUpdateShiftTypeFeatureEnabled = checkIsShiftStatusAllowed(
    status,
    SHIFT_ACTIONS_ALLOWED_STATES.UPDATE_SHIFT_TYPE.ALLOWED_STATES,
  );

  const isCancelShiftFeatureEnabled = checkIsShiftStatusAllowed(
    status,
    SHIFT_ACTIONS_ALLOWED_STATES.CANCEL_SHIFT.ALLOWED_STATES,
  );

  const isShiftCanceled = SHIFT_STATE.CANCELED === status;

  return (
    <div className="bg-popover dark:bg-sidebar-background/15 rounded-sm">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onGoBack}
              className="text-muted-foreground hover:text-foreground p-0 m-0 h-auto"
              icon={<ChevronLeft className="size-4" />}
            >
              Back to Shifts
            </Button>
            <div className="w-px h-6 bg-border hidden sm:block" />
            <h2 className={cn(shiftCardStyle.text)}>
              {`${convertUppercaseToCapitalize(status)} shift`}
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <WithContentPolicyGuard
              isPolicyValid={permissions?.shift?.complete?.write}
            >
              {isMarkShiftAsCompletedFeatureEnabled && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onMarkShiftAsCompleted}
                  className="flex-1 sm:flex-none"
                >
                  Mark as completed
                </Button>
              )}
            </WithContentPolicyGuard>

            <WithContentPolicyGuard
              isPolicyValid={permissions?.shift?.update_type?.write}
            >
              {isUpdateShiftTypeFeatureEnabled && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onChangeType}
                  className="flex-1 sm:flex-none"
                >
                  Change Type
                </Button>
              )}
            </WithContentPolicyGuard>

            <WithContentPolicyGuard
              isPolicyValid={permissions?.shift?.cancel_shift?.write}
            >
              {isCancelShiftFeatureEnabled && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={onCancelShift}
                  className="flex-1 sm:flex-none"
                >
                  Cancel Shift
                </Button>
              )}
            </WithContentPolicyGuard>
            <WithContentPolicyGuard
              isPolicyValid={permissions?.shift?.delete_shift?.delete}
            >
              {isShiftCanceled && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={onDeleteShift}
                  className="flex-1 sm:flex-none"
                >
                  Delete Shift
                </Button>
              )}
            </WithContentPolicyGuard>
          </div>
        </div>
      </div>
    </div>
  );
}
