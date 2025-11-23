import { useLocation, useParams } from 'react-router';

import { NavigationTabs } from '@/components/ui/navigation-tabs/navigation-tabs';
import { useMemberDetailsNavigationLinks } from '@/features/members/hooks';
import { getBasePath } from '@/utils/path';

export function MemberDetailsNavigation() {
  const { memberDetailsNavigationLinks } = useMemberDetailsNavigationLinks();

  const { pathname } = useLocation();
  const { memberId } = useParams();

  const basePath = getBasePath(pathname);
  const detailsPath = `${basePath}details/${memberId}`;

  return (
    <NavigationTabs
      tabs={memberDetailsNavigationLinks}
      getTabPath={(tab) => `../${detailsPath}/${tab.link}`}
    />
  );
}
