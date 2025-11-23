import type { PermissionsGroups } from '@/store/permissions/initial-state';
import type { NavigationTab } from '@/types';

export const outletDetailsNavigationTabs: NavigationTab[] = [
  {
    link: 'outlet-details',
    name: 'Company outlet details',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.client?.outlet?.read,
  },
  {
    link: 'positions',
    name: 'Positions',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.client?.outlet_position?.read,
  },
  {
    link: 'position-groups',
    name: 'Position groups',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.client_member?.outlet_position_assignment?.read &&
      permissions?.client?.outlet_position?.read,
  },
  {
    link: 'members',
    name: 'Members',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.client_member?.outlet_position_assignment?.read &&
      permissions?.client?.outlet_position?.read,
  },
  {
    link: 'special-dates',
    name: 'Special dates',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.client?.outlet_special_dates?.read,
  },
];
