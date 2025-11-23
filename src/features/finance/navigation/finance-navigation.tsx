import { useLocation } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';

const INVOICE_TABS = [
  {
    name: 'Accounting',
    link: 'accounting',
  },
];

export function FinanceNavigation() {
  const { pathname } = useLocation();
  const parentPath = pathname.substring(0, pathname.lastIndexOf('/'));

  return (
    <NavigationTabs
      tabs={INVOICE_TABS}
      getTabPath={(tab) => `../${parentPath}/${tab.link}`}
    />
  );
}
