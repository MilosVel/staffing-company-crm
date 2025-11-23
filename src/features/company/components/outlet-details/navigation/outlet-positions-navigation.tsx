import { useLocation } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';

const OUTLET_POSITION_TABS = [
  {
    link: 'outlet-assigned-positions',
    name: 'Outlet Assigned Positions',
  },
  {
    link: 'available-positions',
    name: 'Available Positions',
  },
];

export function OutletPositionNavigation() {
  const { pathname } = useLocation();
  const parentPath = pathname.substring(0, pathname.lastIndexOf('/'));

  return (
    <NavigationTabs
      tabs={OUTLET_POSITION_TABS}
      getTabPath={(tab) => `../${parentPath}/${tab.link}`}
    />
  );
}
