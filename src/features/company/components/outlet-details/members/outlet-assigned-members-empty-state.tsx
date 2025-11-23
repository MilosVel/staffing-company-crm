import { Users } from 'lucide-react';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';

type OutletAssignedMembersEmptyStateProps = {
  handleOpenAddMemberModal: VoidFunction;
  isSearchDirty: boolean;
};

export function OutletAssignedMembersEmptyState({
  handleOpenAddMemberModal,
  isSearchDirty,
}: OutletAssignedMembersEmptyStateProps) {
  const { permissions } = usePermissionsData();

  return (
    <div className="p-4 mt-4 shadow-sm flex flex-col items-center justify-center py-8 px-4 text-center">
      <Users className="size-10 text-muted-foreground" />
      <p className="text-md pb-2 pt-4 text-center">
        No members found {isSearchDirty && 'for selected filters'}
      </p>
      {!isSearchDirty && (
        <WithContentPolicyGuard
          isPolicyValid={
            permissions?.client_member?.outlet_position_assignment?.write
          }
        >
          <>
            <p className="text-sm text-muted-foreground mb-4">
              Start adding members to this outlet
            </p>
            <Button onClick={handleOpenAddMemberModal}>Add New Member</Button>
          </>
        </WithContentPolicyGuard>
      )}
    </div>
  );
}
