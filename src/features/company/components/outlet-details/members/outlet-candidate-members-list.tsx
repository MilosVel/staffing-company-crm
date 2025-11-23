import { memo } from 'react';

import type { IOutletMember } from '@/api/crm/dto/outlet-dto';
import { WithInfinitiveScroll } from '@/components/hoc/with-infinitive-scroll';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { type CandidateMembers } from '@/features/company/components/outlet-details/members/outlet-members-config';
import { cn } from '@/utils/theme';

export type MembersListProps = {
  members: IOutletMember[];
  selectedCandidateMembers: CandidateMembers[];
  onPositionClick: (memberId: number, positionId: number) => void;
  onBottomReached: VoidFunction;
  isFetchingNextPage: boolean;
};

function MembersListComponent({
  members,
  selectedCandidateMembers,
  onPositionClick,
  onBottomReached,
  isFetchingNextPage,
}: MembersListProps) {
  return (
    <WithInfinitiveScroll
      onBottomReached={onBottomReached}
      className="space-y-3 h-full overflow-y-auto mt-4"
    >
      {members.map((member) => (
        <div
          key={member.member_id}
          className="grid grid-cols-[300px_1fr] md:gap-8 p-2 border rounded bg-card"
        >
          <div className="flex items-center gap-x-4">
            <Avatar photo={member.photo_url || ''} />
            <p className="font-medium">{member.member_name}</p>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {member.outlet_member_positions?.map((position) => {
              const isSelected = selectedCandidateMembers.some(
                (sel) =>
                  sel.memberId === member.member_id &&
                  sel.positionId === position.member_position.position_id,
              );

              return (
                <Button
                  key={position.member_position.position_id}
                  variant="outline"
                  size="sm"
                  className={cn('border-2 font-lexend', {
                    'border-border bg-transparent text-foreground hover:text-foreground':
                      !isSelected,
                    'border-success bg-transparent text-success hover:text-success':
                      isSelected && position.member_position.is_primary,
                    'text-primary hover:text-primary border-primary bg-transparent':
                      isSelected && !position.member_position.is_primary,
                  })}
                  onClick={() =>
                    onPositionClick(
                      member.member_id,
                      position.member_position.position_id,
                    )
                  }
                >
                  {position.member_position.position.name}
                </Button>
              );
            })}
          </div>
        </div>
      ))}

      {isFetchingNextPage && (
        <div className="flex justify-center py-2">
          <Spinner size={25} />
        </div>
      )}
    </WithInfinitiveScroll>
  );
}

export const MembersList = memo(MembersListComponent);
