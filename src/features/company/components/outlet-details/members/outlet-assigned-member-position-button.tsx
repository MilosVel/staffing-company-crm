import { Plus, X } from 'lucide-react';

import type { IOutletMemberPosition } from '@/api/crm/dto/outlet-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';
import { cn } from '@/utils/theme';

type OutletAssignedMemberPositionButtonProps = {
  position: IOutletMemberPosition;
  onPositionClick: VoidFunction;
};

export function OutletAssignedMemberPositionButton({
  position,
  onPositionClick,
}: OutletAssignedMemberPositionButtonProps) {
  const { permissions } = usePermissionsData();
  const hasWritePermission =
    permissions?.client_member?.outlet_position_assignment?.write;
  const hasDeletePermission =
    permissions?.client_member?.outlet_position_assignment?.delete;
  return (
    <Button
      variant="outline"
      className={cn('border-2 font-lexend bg-transparent', {
        'border-primary/20 text-primary hover:text-primary':
          !position?.active_in_outlet && !position?.member_position?.is_primary,
        'border-primary text-primary hover:text-primary':
          position?.active_in_outlet && !position?.member_position?.is_primary,
        'border-success text-success hover:text-success':
          position?.member_position?.is_primary ||
          (position?.active_in_outlet && position?.member_position?.is_primary),
      })}
      icon={
        position?.active_in_outlet ? (
          <WithContentPolicyGuard isPolicyValid={hasDeletePermission}>
            <X
              className={cn('size-4 ml-1 text-success', {
                'text-primary': !position?.member_position?.is_primary,
              })}
              strokeWidth={2}
            />
          </WithContentPolicyGuard>
        ) : (
          <WithContentPolicyGuard isPolicyValid={hasWritePermission}>
            <Plus
              className={cn('size-4 ml-1 text-primary', {
                'text-success': position?.member_position?.is_primary,
              })}
              strokeWidth={2}
            />
          </WithContentPolicyGuard>
        )
      }
      onClick={
        hasWritePermission || hasDeletePermission ? onPositionClick : undefined
      }
      withIconSpacing={false}
      size="sm"
      iconPosition="right"
    >
      {position?.member_position?.position?.name}
    </Button>
  );
}
