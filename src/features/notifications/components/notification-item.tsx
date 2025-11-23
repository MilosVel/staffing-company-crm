import { Check } from 'lucide-react';

import type { IShiftPendingRequestWithOutlet } from '@/api/crm/dto/client-dto';
import { getNotificationMessage } from '@/features/notifications/utils/get-notification-message';
import { getNotificationTitle } from '@/features/notifications/utils/get-notification-title';

type NotificationItemProps = {
  notification: IShiftPendingRequestWithOutlet;
  onClick: VoidFunction;
};

export function NotificationItem({
  notification,
  onClick,
}: NotificationItemProps) {
  return (
    <div
      role="button"
      className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors cursor-pointer disabled:cursor-not-allowed"
      onClick={onClick}
    >
      <div className="flex-1">
        <p className="font-lexend text-primary">
          {getNotificationTitle(notification.type)}
        </p>
        <p className="text-sm text-muted-foreground">
          {getNotificationMessage(notification)}
        </p>
      </div>
      <div className="group size-5 rounded-full border border-muted-foreground/20 hover:border-primary hover:bg-primary/10 flex items-center justify-center">
        <Check className="size-3 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
    </div>
  );
}
