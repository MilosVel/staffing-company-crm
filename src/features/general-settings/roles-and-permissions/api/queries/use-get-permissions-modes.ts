import { useQuery } from '@tanstack/react-query';

import { rolesApi } from '@/api/agent/roles-api';
import { rolesAndPermissionsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getPermissionsModes() {
  return rolesApi.getPermissionsModes();
}

export function useGetPermissionsModes() {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.permissionsModes,
    queryFn: getPermissionsModes,
  });
}
