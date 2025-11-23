import { useQuery } from '@tanstack/react-query';

import { rolesApi } from '@/api/agent/roles-api';
import { rolesAndPermissionsKeys } from '@/features/general-settings/roles-and-permissions/api/queries/query-keys';

function getRolesList() {
  return rolesApi.getRoles();
}

export function useGetRoles() {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.rolesList,
    queryFn: getRolesList,
  });
}
