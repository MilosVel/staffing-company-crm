import { outletDetailsNavigationTabs } from '@/features/company/components/outlet-details/config';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { NavigationTab } from '@/types';

export function useOutletDetailsNavigationLinks() {
  const { permissions } = usePermissionsData();

  const outletDetailsNavigationLinks = outletDetailsNavigationTabs.reduce(
    (initialValue: NavigationTab[], currentValue) => {
      const isPolicyFound = currentValue.checkPolicy(permissions);
      if (isPolicyFound) initialValue.push(currentValue);

      return initialValue;
    },
    [],
  );

  return { outletDetailsNavigationLinks };
}
