import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';

type PositionGroupHeaderProps = {
  positionName: string;
  onAddMember: VoidFunction;
};

export const PositionGroupHeader = ({
  positionName,
  onAddMember,
}: PositionGroupHeaderProps) => {
  const { permissions } = usePermissionsData();

  return (
    <div className="flex justify-between items-center mb-3">
      <h2 className="font-lexend">{positionName}</h2>
      <WithContentPolicyGuard
        isPolicyValid={
          permissions?.client_member?.outlet_position_assignment?.write
        }
      >
        <Button variant="outline" size="sm" onClick={onAddMember}>
          Add Member
        </Button>
      </WithContentPolicyGuard>
    </div>
  );
};
