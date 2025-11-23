import type { IShift } from '@/api/crm/dto/shifts-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  SHIFT_ACTIONS_ALLOWED_STATES,
  SHIFT_STATE,
} from '@/features/shifts/config';
import { ShiftClockTimeDisplay } from '@/features/shifts/shift-details/components/shift-clock-time';
import { checkIsShiftStatusAllowed } from '@/features/shifts/utils/check-is-shift-status-allowed';
import { getBreakDisplayText } from '@/features/shifts/utils/get-break-display-text';
import { BREAK_TYPE } from '@/shared/constants';
import { usePermissionsData } from '@/store';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type ShiftAssignmentSectionProps = {
  shiftDetails: IShift;
  onAssignMember: VoidFunction;
  onUnassignMember: VoidFunction;
  onUpdateClockInTime: VoidFunction;
  onUpdateClockOutTime: VoidFunction;
  onApplyBreak: VoidFunction;
  onRemoveBreak: VoidFunction;
};

export function ShiftAssignmentSection({
  shiftDetails,
  onAssignMember,
  onUnassignMember,
  onUpdateClockInTime,
  onUpdateClockOutTime,
  onApplyBreak,
  onRemoveBreak,
}: ShiftAssignmentSectionProps) {
  const { permissions } = usePermissionsData();

  const isUnassignMemberFeatureAvailable = checkIsShiftStatusAllowed(
    shiftDetails.status,
    SHIFT_ACTIONS_ALLOWED_STATES.REMOVE_ASSIGNED_MEMBER.ALLOWED_STATES,
  );

  const isAssignMemberFeatureAvailable = checkIsShiftStatusAllowed(
    shiftDetails.status,
    SHIFT_ACTIONS_ALLOWED_STATES.ASSIGN_MEMBER.ALLOWED_STATES,
  );

  const isUpdateClockTimesFeatureAvailable = checkIsShiftStatusAllowed(
    shiftDetails.status,
    SHIFT_ACTIONS_ALLOWED_STATES.CHANGE_CLOCK_IN_AND_CLOCK_OUT_TIME
      .ALLOWED_STATES,
  );

  const isManageBreakVisible =
    shiftDetails.break_type === BREAK_TYPE.FIXED &&
    shiftDetails.status === SHIFT_STATE.COMPLETED;
  const showBothBreakButtons = shiftDetails.total_break_in_minutes === null;

  const showRemoveBreakOnly =
    shiftDetails.total_break_in_minutes !== null &&
    Number.isFinite(shiftDetails.total_break_in_minutes) &&
    shiftDetails.total_break_in_minutes > 0;

  const showApplyBreakOnly =
    shiftDetails.total_break_in_minutes !== null &&
    Number.isFinite(shiftDetails.total_break_in_minutes) &&
    shiftDetails.total_break_in_minutes === 0;

  return (
    <div className="px-4 sm:px-6 py-4 bg-card border rounded-sm shadow-xs">
      {shiftDetails.member ? (
        <WithContentPolicyGuard
          isPolicyValid={permissions?.shift?.unassign_member?.write}
        >
          <>
            <div className="flex flex-row items-center gap-4 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <Avatar
                  photo={shiftDetails.member.photo_url}
                  placeholderFallback="user"
                />
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {shiftDetails.member.first_name}{' '}
                    {shiftDetails.member.middle_name}{' '}
                    {shiftDetails.member.last_name}
                  </p>
                  <p>{removeLeadingOneFromPhone(shiftDetails.member.phone)}</p>
                  <p className="text-sm text-muted-foreground">
                    {shiftDetails.position.position_name}
                  </p>
                </div>
              </div>
              {isUnassignMemberFeatureAvailable && (
                <Button
                  disabled={!isUnassignMemberFeatureAvailable}
                  variant="outline"
                  size="sm"
                  onClick={onUnassignMember}
                  className="bg-transparent border-destructive text-destructive w-fit hover:bg-destructive dark:hover:text-foreground hover:text-background"
                >
                  Unassign
                </Button>
              )}
            </div>
            <div className="space-y-1 text-sm gap-y-3 flex flex-col">
              <ShiftClockTimeDisplay
                label="Clock in"
                time={shiftDetails.clock_in_time}
                timezone={shiftDetails.shift_hours.timezone}
                isEditable={isUpdateClockTimesFeatureAvailable}
                onEdit={onUpdateClockInTime}
              />

              <ShiftClockTimeDisplay
                label="Clock out"
                time={shiftDetails.clock_out_time}
                timezone={shiftDetails.shift_hours.timezone}
                isEditable={isUpdateClockTimesFeatureAvailable}
                onEdit={onUpdateClockOutTime}
              />

              <p>
                {' '}
                <span className="text-muted-foreground">Break: </span>{' '}
                {getBreakDisplayText(shiftDetails)}
              </p>

              {isManageBreakVisible && (
                <div className="space-x-2">
                  {showBothBreakButtons && (
                    <>
                      <Button variant="secondary" onClick={onApplyBreak}>
                        Apply break
                      </Button>
                      <Button variant="secondary" onClick={onRemoveBreak}>
                        Remove break
                      </Button>
                    </>
                  )}

                  {showApplyBreakOnly && (
                    <Button variant="secondary" onClick={onApplyBreak}>
                      Apply break
                    </Button>
                  )}

                  {showRemoveBreakOnly && (
                    <Button variant="secondary" onClick={onRemoveBreak}>
                      Remove break
                    </Button>
                  )}
                </div>
              )}
            </div>
          </>
        </WithContentPolicyGuard>
      ) : (
        <WithContentPolicyGuard
          isPolicyValid={
            permissions?.shift?.assign_member?.write &&
            permissions?.shift?.available_members?.read
          }
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">
                Member is not assigned to the shift
              </p>
              <p className="text-sm text-muted-foreground">
                You can add member with {shiftDetails.position.position_name}{' '}
                position to the shift
              </p>
            </div>
            <Button
              disabled={!isAssignMemberFeatureAvailable}
              onClick={onAssignMember}
              className="w-full sm:w-auto"
            >
              Assign Member
            </Button>
          </div>
        </WithContentPolicyGuard>
      )}
    </div>
  );
}
