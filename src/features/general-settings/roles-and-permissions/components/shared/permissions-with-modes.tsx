import { useMemo } from 'react';

import type { IPermission } from '@/api/agent/dto/auth-dto';
import { PermissionsWithModesList } from '@/features/general-settings/roles-and-permissions/components/shared/permissions-with-modes-list';
import { PermissionsWithModesListLoader } from '@/features/general-settings/roles-and-permissions/components/shared/permissions-with-modes-list-loader';

type PermissionsWithModeProps = {
  rolePermisisonsList: IPermission[];
  permissionModesList: string[];
  isLoading: boolean;
};

export function PermissionsWithModes({
  rolePermisisonsList,
  permissionModesList,
  isLoading,
}: PermissionsWithModeProps) {
  const featuresList = rolePermisisonsList.map((permission) => (
    <div
      key={`${permission.permission}-${permission.group}`}
      className="border-b border-border"
    >
      <PermissionsWithModesList
        permission={permission}
        modes={permissionModesList}
      />
    </div>
  ));

  const renderedList = useMemo(
    () => (isLoading ? <PermissionsWithModesListLoader /> : featuresList),
    [isLoading, featuresList],
  );

  return (
    <div className="grid gap-4">
      <h3 className="mb-4 text-lg">Features access</h3>
      {renderedList}
    </div>
  );
}
