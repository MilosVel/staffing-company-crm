import { useLocation } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';

const RATES_TABS = [
  {
    name: 'Outlet Position rates',
    link: 'current-charges',
  },
  {
    name: 'Special charges / rates history',
    link: 'charges-history',
  },
];

export function RatesNavigation() {
  const { pathname } = useLocation();
  const parentPath = pathname.substring(0, pathname.lastIndexOf('/'));

  return (
    <NavigationTabs
      tabs={RATES_TABS}
      getTabPath={(tab) => `../${parentPath}/${tab.link}`}
    />
  );
}
