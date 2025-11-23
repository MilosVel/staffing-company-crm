import type { IRole } from '@/api/agent/dto/roles-dto';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useGetPermissionsModes } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-permissions-modes';
import { useGetRolePermissions } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-role-permissions';
import { PermissionsWithModes } from '@/features/general-settings/roles-and-permissions/components/shared/permissions-with-modes';
import { useDisclosure } from '@/hooks';

type ViewPermissionsProps = {
  triggerButton: React.ReactNode;
  role: IRole;
  lightBackdrop?: boolean;
};

export function ViewPermissions({
  triggerButton,
  role: { name: roleName, id: roleId },
  lightBackdrop,
}: ViewPermissionsProps) {
  const { toggle, isOpen } = useDisclosure();

  const { data: rolePermissions = [], isLoading } = useGetRolePermissions({
    roleId,
    isEnabled: isOpen && !!roleId,
  });

  const { data: permissionsModes = [] } = useGetPermissionsModes();

  const permissionModes = permissionsModes.map((item) => item.name);
  return (
    <CommonDialog
      title={`${roleName} permissions`}
      triggerButton={triggerButton}
      closeButtonText="Close"
      isOpen={isOpen}
      lightBackdrop={lightBackdrop}
      onOpenChange={toggle}
      className="max-w-2xl"
      withCloseButton
      content={
        <PermissionsWithModes
          rolePermisisonsList={rolePermissions}
          permissionModesList={permissionModes}
          isLoading={isLoading}
        />
      }
    />
  );
}
