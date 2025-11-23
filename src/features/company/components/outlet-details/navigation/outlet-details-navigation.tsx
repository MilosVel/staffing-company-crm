import { useLocation, useParams } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';
import { useOutletDetailsNavigationLinks } from '@/features/company/hooks';
import { getBasePath } from '@/utils/path';

export function OutletDetailsNavigation() {
  const { outletDetailsNavigationLinks } = useOutletDetailsNavigationLinks();

  const { pathname } = useLocation();
  const { outletId } = useParams();

  const basePath = getBasePath(pathname);
  const detailsPath = `${basePath}details/${outletId}`;

  return (
    <NavigationTabs
      tabs={outletDetailsNavigationLinks}
      getTabPath={(tab) => `../${detailsPath}/${tab.link}`}
    />
  );
}
