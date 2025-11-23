import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { SidebarLinks } from '@/components/menu/sidebar-menu/sidebar-links';
import { AppLogo } from '@/components/theme/app-logo';
import { AppLink } from '@/components/ui/link';

type SidebarMenuProps = {
  handleToggleSidebar?: VoidFunction;
};

export function Sidebar({ handleToggleSidebar }: SidebarMenuProps) {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => () => {
    handleToggleSidebar?.();
    navigate(path);
  };

  return (
    <>
      <div className="sticky top-0 z-40 px-6 pb-5 pt-5 2xl:px-8 2xl:pt-6">
        <AppLink to={appRoutes.main.welcome} onClick={handleToggleSidebar}>
          <AppLogo />
        </AppLink>
      </div>

      <div className="h-[calc(100%-80px)] overflow-y-auto">
        <SidebarLinks onSidebarItemClick={handleNavigate} />
      </div>
    </>
  );
}
