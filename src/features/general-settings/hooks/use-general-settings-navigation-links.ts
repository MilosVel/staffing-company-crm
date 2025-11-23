import { generalSettingsNavigationTabs } from '@/features/general-settings/navigation/navigation-tabs';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { NavigationTab } from '@/types';

export function useGeneralSettingsNavigationLinks() {
  const { permissions } = usePermissionsData();

  const generalSettingsNavigationLinks = generalSettingsNavigationTabs.reduce(
    (initialValue: NavigationTab[], currentValue) => {
      const isPolicyFound = currentValue.checkPolicy(permissions);
      if (isPolicyFound) initialValue.push(currentValue);

      return initialValue;
    },
    [],
  );

  return { generalSettingsNavigationLinks };
}
