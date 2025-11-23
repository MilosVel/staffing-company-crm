import { useQuery } from '@tanstack/react-query';

import { rolesApi } from '@/api/agent/roles-api';
import { rolesAndPermissionsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getRolePermissions(roleId: number) {
  return rolesApi.getRolePermissions(roleId);
}

export function useGetRolePermissions({
  roleId,
  isEnabled,
}: {
  roleId: number;
  isEnabled: boolean;
}) {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.rolePermissions(roleId),
    queryFn: () => getRolePermissions(roleId),
    enabled: isEnabled,
  });
}
