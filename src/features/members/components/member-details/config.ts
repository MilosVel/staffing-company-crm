import type { PermissionsGroups } from '@/store/permissions/initial-state';
import type { NavigationTab } from '@/types';

export const memberDetailsNavigationTabs: NavigationTab[] = [
  {
    link: 'member-profile',
    name: 'Profile',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.member?.member_profile?.read,
  },
  {
    link: 'rates-and-instant',
    name: 'Rates and Instant',
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.member?.member_profile?.read,
  },
];
