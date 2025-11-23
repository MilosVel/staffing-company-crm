import type { PermissionsGroups } from '@/store/permissions/initial-state';
import type { NavigationTab } from '@/types';

export const generalSettingsNavigationTabs: NavigationTab[] = [
  {
    link: 'positions',
    name: 'Positions',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.admin?.position_management?.read,
  },
  {
    link: 'shifts-settings',
    name: 'Shifts',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.admin?.shift_settings?.read,
  },
  {
    link: 'roles-and-permissions',
    name: 'Roles and Permissions',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.admin?.roles?.read || permissions?.admin?.agent?.read,
  },
];
