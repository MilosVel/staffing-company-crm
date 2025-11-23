import type { PermissionsGroups } from '@/store/permissions/initial-state';

export type NavigationTab = {
  link: string;
  name: string;
  checkPolicy: (permissions: PermissionsGroups) => boolean;
};
