import type { IMemberGroupItem } from '@/api/crm/dto/outlet-dto';
import { PositionGroupEmptyState } from '@/features/company/components/outlet-details/position-groups/position-group-empty-state';
import { PositionGroupHeader } from '@/features/company/components/outlet-details/position-groups/position-group-header';
import { PositionGroupMembersTable } from '@/features/company/components/outlet-details/position-groups/position-group-members-table';
import type { IPositionGroup } from '@/features/company/utils';

type PositionGroupCardProps = {
  position: IPositionGroup;
  onAddMember: (position: IPositionGroup) => void;
  onRemoveMember: (position: IPositionGroup, member: IMemberGroupItem) => void;
};

export const PositionGroupCard = ({
  position,
  onAddMember,
  onRemoveMember,
}: PositionGroupCardProps) => {
  return (
    <div className="bg-card rounded-lg p-4 shadow">
      <PositionGroupHeader
        positionName={position.name}
        onAddMember={() => onAddMember(position)}
      />
      <div className="grid gap-3">
        {position.members.length === 0 ? (
          <PositionGroupEmptyState onAddMember={() => onAddMember(position)} />
        ) : (
          <PositionGroupMembersTable
            members={position.members}
            onRemoveMember={(member) => onRemoveMember(position, member)}
          />
        )}
      </div>
    </div>
  );
};
