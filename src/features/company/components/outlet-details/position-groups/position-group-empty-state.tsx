import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';

type PositionGroupEmptyStateProps = {
  onAddMember: VoidFunction;
};

export const PositionGroupEmptyState = ({
  onAddMember,
}: PositionGroupEmptyStateProps) => {
  const { permissions } = usePermissionsData();

  return (
    <div className="text-center py-6 border rounded-md">
      <p className="text-muted-foreground mb-2">No members in this group yet</p>
      <WithContentPolicyGuard
        isPolicyValid={
          permissions?.client_member?.outlet_position_assignment?.write
        }
      >
        <Button
          variant="link"
          size="sm"
          className="text-primary hover:text-primary/80"
          onClick={onAddMember}
        >
          Add first member
        </Button>
      </WithContentPolicyGuard>
    </div>
  );
};
