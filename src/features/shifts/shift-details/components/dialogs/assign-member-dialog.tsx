import { Users } from 'lucide-react';

import type { IMember } from '@/api/crm/dto/base-dto';
import type { IShift } from '@/api/crm/dto/shifts-dto';
import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Spinner } from '@/components/ui/spinner';
import { MemberListLoader } from '@/features/company/components/outlet-details/position-groups/member-list-loader';
import { useAssignMemberToShift } from '@/features/shifts/api/mutations/use-assign-member-to-shift';
import { useGetAvailableMembersForShift } from '@/features/shifts/api/queries';
import { SHIFT_TYPE } from '@/features/shifts/config';

type AssignMemberDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  shiftDetails: IShift;
  outletId: number;
  positionId: number;
};

export function AssignMemberDialog({
  isOpen,
  onOpenChange,
  shiftDetails,
  positionId,
  outletId,
}: AssignMemberDialogProps) {
  const { data: availableMembersList, isLoading } =
    useGetAvailableMembersForShift({
      outlet_id: outletId,
      shift_id: +shiftDetails?.id,
      position_id: positionId,
    });

  const { mutate: assignMember, isPending } = useAssignMemberToShift({
    onSuccess: onOpenChange,
  });

  const isSpecialShift = shiftDetails.type === SHIFT_TYPE.SPECIAL;

  let content: React.JSX.Element;

  if (isLoading) {
    content = <MemberListLoader />;
  } else if (!availableMembersList?.length) {
    content = (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <Users className="size-10 mb-4" />
        <p className="text-lg font-medium">No members found</p>
        <p className="text-sm">No members are available for this shift</p>
      </div>
    );
  } else {
    content = (
      <div className="space-y-3 h-full overflow-y-auto mt-4">
        {availableMembersList.map((member: IMember) => {
          return (
            <div
              key={member.id}
              className="flex items-center justify-between p-2 border rounded bg-card"
            >
              <div className="flex items-center gap-x-4">
                <Avatar photo={member.photo_url} />
                <div>
                  <p className="font-medium">
                    {member.first_name} {member.middle_name} {member.last_name}
                  </p>
                </div>
              </div>
              <Button
                onClick={() => {
                  assignMember({
                    shift_id: +shiftDetails?.id,
                    member_id: member.id,
                    is_special: isSpecialShift,
                    special_shift_charge: isSpecialShift
                      ? shiftDetails?.rate?.hourly_charge
                      : null,
                    special_shift_rate: isSpecialShift
                      ? shiftDetails?.rate?.hourly_rate
                      : null,
                  });
                }}
              >
                Add to shift
              </Button>
            </div>
          );
        })}
      </div>
    );
  }

  const dialogContent = (
    <>
      {isPending && <Spinner fullScreen />}
      <div className="flex flex-col h-[60vh]">
        <InfoAlert content="Only members available during the shift time and assigned to the outlet's position group are shown." />

        {content}

        <div className="flex gap-x-4 justify-end mt-6 pt-4">
          <Button
            variant="outline"
            type="button"
            onClick={onOpenChange}
            disabled={isPending}
          >
            Close
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <CommonDialog
      title="Assign Member to Shift"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      content={dialogContent}
      className="max-w-lg"
    />
  );
}
