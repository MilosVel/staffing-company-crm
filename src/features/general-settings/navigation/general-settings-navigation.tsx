import { useLocation } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';
import { useGeneralSettingsNavigationLinks } from '@/features/general-settings/hooks/use-general-settings-navigation-links';

export function GeneralSettingsNavigation() {
  const { generalSettingsNavigationLinks } =
    useGeneralSettingsNavigationLinks();
  const { pathname } = useLocation();
  const parentPath = pathname.substring(0, pathname.lastIndexOf('/'));

  return (
    <NavigationTabs
      tabs={generalSettingsNavigationLinks}
      getTabPath={(tab) => `../${parentPath}/${tab.link}`}
      className="rounded-sm"
    />
  );
}
