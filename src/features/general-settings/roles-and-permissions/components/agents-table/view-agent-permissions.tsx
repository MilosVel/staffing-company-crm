import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useGetAgentPermissions } from '@/features/general-settings/roles-and-permissions/api/queries/agent/use-get-agent-permissions';
import { useGetPermissionsModes } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-permissions-modes';
import { PermissionsWithModes } from '@/features/general-settings/roles-and-permissions/components/shared/permissions-with-modes';
import { useDisclosure } from '@/hooks';

type ViewAgentPermissionsProps = {
  triggerButton: React.ReactNode;
  agentName: string;
  agentId: number;
  agentRole: string;
};

export function ViewAgentPermissions({
  triggerButton,
  agentName,
  agentId,
  agentRole,
}: ViewAgentPermissionsProps) {
  const { toggle, isOpen } = useDisclosure();

  const { data: agentPermissions, isLoading } = useGetAgentPermissions({
    agentId: agentId as number,
    isEnabled: isOpen && !!agentId,
  });
  const { data: permissionsModes = [] } = useGetPermissionsModes();

  const permissionModes = permissionsModes?.map((item) => item.name);

  return (
    <CommonDialog
      title={`Permissions for ${agentName} (${agentRole})`}
      triggerButton={triggerButton}
      closeButtonText="Close"
      isOpen={isOpen}
      onOpenChange={toggle}
      withCloseButton
      className="max-w-2xl"
      content={
        <PermissionsWithModes
          rolePermisisonsList={agentPermissions?.permissions ?? []}
          permissionModesList={permissionModes}
          isLoading={isLoading}
        />
      }
    />
  );
}
