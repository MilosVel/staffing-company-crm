import {
  initialSidebarLinks,
  type AppLinkItem,
} from '@/app/config/navigation-links';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { groupBy } from '@/utils/common';

export function useSidebar() {
  const { sidebar_policies } = usePermissionsData();

  const filteredRoutes = initialSidebarLinks.reduce(
    (initialValue: AppLinkItem[], currentValue) => {
      const isPolicyFound = currentValue.checkPolicy(sidebar_policies);
      if (isPolicyFound) initialValue.push(currentValue);

      return initialValue;
    },
    [],
  );

  const sidebarAppLinks = groupBy(filteredRoutes, 'group');

  return { sidebarAppLinks };
}
