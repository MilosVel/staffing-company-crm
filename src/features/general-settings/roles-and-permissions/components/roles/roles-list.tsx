import { useMemo } from 'react';

import { useGetRoles } from '@/features/general-settings/roles-and-permissions/api/queries/use-get-roles';
import { RolesListItem } from '@/features/general-settings/roles-and-permissions/components/roles/roles-list-item';
import { RolesListLoader } from '@/features/general-settings/roles-and-permissions/components/roles/roles-list-loader';

export function RolesList() {
  const { data = [], isLoading } = useGetRoles();

  const rolesList = data.map((role) => (
    <RolesListItem role={role} key={role.id} />
  ));

  const roles = useMemo(
    () => (isLoading ? <RolesListLoader /> : rolesList),
    [isLoading, rolesList],
  );

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 mb-5">
      {roles}
    </div>
  );
}
