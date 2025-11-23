import { Menu, Settings } from 'lucide-react';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ProfilePopover } from '@/components/menu/profile-popover';
import { SettingsDrawer } from '@/components/menu/settings-drawer';
import { MobileSidebar } from '@/components/menu/sidebar-menu/mobile-sidebar';
import { Button } from '@/components/ui/button';
import { NotificationsPopover } from '@/features/notifications/components/notifications-popover';
import { useScroll } from '@/hooks';
import { usePermissionsData } from '@/store';
import { cn } from '@/utils/theme';

export function MainHeader() {
  const { isScrolled } = useScroll();
  const { permissions } = usePermissionsData();

  const shouldManageShiftRequests =
    permissions?.client?.client_request?.read &&
    permissions?.shift?.cancel_shift?.write &&
    permissions?.shift?.delete_shift?.delete;

  return (
    <div
      className={cn(
        'w-full py-3 bg-background/80 backdrop-blur-sm sticky-header transition-shadow duration-200',
        {
          'shadow-xs': isScrolled,
        },
      )}
    >
      <div className="flex items-center justify-between px-5">
        <div>
          <MobileSidebar
            triggerButton={
              <Button
                variant="ghost"
                size="icon"
                className="h-auto w-auto p-0 xl:hidden"
              >
                <Menu className="mt-1 size-6" />
              </Button>
            }
          />
        </div>
        <div className="flex items-center gap-x-5">
          <WithContentPolicyGuard isPolicyValid={shouldManageShiftRequests}>
            <NotificationsPopover />
          </WithContentPolicyGuard>

          <SettingsDrawer
            title="Settings"
            description="Change app settings"
            triggerButton={
              <Button
                variant="ghost"
                size="icon"
                className="relative size-[34px] shadow backdrop-blur-md md:size-10 dark:bg-sidebar-background/15"
              >
                <Settings className="size-5" strokeWidth={1.5} />
              </Button>
            }
          />
          <ProfilePopover />
        </div>
      </div>
    </div>
  );
}
