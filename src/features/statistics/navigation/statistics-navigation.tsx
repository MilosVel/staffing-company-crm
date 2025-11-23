import { useLocation } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';

const RATES_TABS = [
  {
    name: 'Daily fulfillment statistic',
    link: 'daily',
  },
  {
    name: 'Weekly fulfillment statistic',
    link: 'weekly',
  },
];

export function StatisticsNavigation() {
  const { pathname } = useLocation();
  const parentPath = pathname.substring(0, pathname.lastIndexOf('/'));

  return (
    <NavigationTabs
      tabs={RATES_TABS}
      getTabPath={(tab) => `../${parentPath}/${tab.link}`}
    />
  );
}
