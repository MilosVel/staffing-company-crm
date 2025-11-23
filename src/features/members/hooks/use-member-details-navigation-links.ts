import { memberDetailsNavigationTabs } from '@/features/members/components/member-details/config';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { NavigationTab } from '@/types';

export function useMemberDetailsNavigationLinks() {
  const { permissions } = usePermissionsData();

  const memberDetailsNavigationLinks = memberDetailsNavigationTabs.reduce(
    (initialValue: NavigationTab[], currentValue) => {
      const isPolicyFound = currentValue.checkPolicy(permissions);
      if (isPolicyFound) initialValue.push(currentValue);

      return initialValue;
    },
    [],
  );

  return { memberDetailsNavigationLinks };
}
